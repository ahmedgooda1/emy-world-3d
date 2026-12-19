import * as THREE from 'three';

// ---------------------------------------------------------------- the car
// An arcade car, not a simulation: throttle, steering that only bites once it is moving, drag, and
// a hard stop against the world's colliders. It knows nothing about the street plan, so it keeps
// working if the map is rebuilt around it.

const MAX_FWD = 13;
const MAX_REV = 4.5;
const ACCEL = 9;
const BRAKE = 16;
const DRAG = 2.2;
const TURN = 1.7;

function mat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.15, ...extra });
}

export function createCar({ scene, x = 0, z = 0, heading = 0, color = 0xbf3b34 }) {
  const root = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.6, 3.7), mat(color));
  body.position.y = 0.66;
  root.add(body);
  const lower = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.22, 3.5), mat(0x24202a, { roughness: 0.8 }));
  lower.position.y = 0.36;
  root.add(lower);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.56, 1.7), mat(0x2b1b3a, { roughness: 0.3, metalness: 0.4 }));
  cabin.position.set(0, 1.2, -0.15);
  root.add(cabin);
  const glassMat = mat(0x9fc4d8, { roughness: 0.15, metalness: 0.6, transparent: true, opacity: 0.55 });
  const screen = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.42, 0.06), glassMat);
  screen.position.set(0, 1.2, 0.72);
  root.add(screen);

  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 12);
  const wheelMat = mat(0x191820, { roughness: 0.9 });
  const wheels = [];
  [[0.84, 1.18], [-0.84, 1.18], [0.84, -1.18], [-0.84, -1.18]].forEach(([wx, wz]) => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(wx, 0.34, wz);
    root.add(w);
    wheels.push(w);
  });

  const headMat = new THREE.MeshBasicMaterial({ color: 0xfff0c0 });
  [-0.58, 0.58].forEach((hx) => {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.06), headMat);
    lamp.position.set(hx, 0.72, 1.86);
    root.add(lamp);
  });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0x8a1a1a });
  [-0.6, 0.6].forEach((hx) => {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.06), tailMat);
    lamp.position.set(hx, 0.74, -1.86);
    root.add(lamp);
  });

  root.position.set(x, 0, z);
  root.rotation.y = heading;
  scene.add(root);

  const state = { speed: 0, heading, x, z, fuel: 100, engine: false };

  // a box around the car, so it cannot be driven through a wall
  function blocked(nx, nz, colliders) {
    const hw = 1.0;
    const hd = 1.9;
    const cos = Math.cos(state.heading);
    const sin = Math.sin(state.heading);
    for (const c of colliders) {
      const cx = (c.minX + c.maxX) / 2;
      const cz = (c.minZ + c.maxZ) / 2;
      const ex = (c.maxX - c.minX) / 2 + hw;
      const ez = (c.maxZ - c.minZ) / 2 + hd;
      const dx = Math.abs(nx - cx);
      const dz = Math.abs(nz - cz);
      // a cheap rotated box test: the car is wider than it is long when it turns
      const spanX = Math.abs(cos) * hw + Math.abs(sin) * hd;
      const spanZ = Math.abs(sin) * hw + Math.abs(cos) * hd;
      if (dx < ex + spanX - hw && dz < ez + spanZ - hd) return true;
    }
    return false;
  }

  function update(dt, input, world) {
    const throttle = input.throttle || 0;
    const steer = input.steer || 0;
    const hasFuel = state.fuel > 0;
    if (hasFuel && throttle > 0) state.speed += ACCEL * throttle * dt;
    else if (hasFuel && throttle < 0) {
      state.speed += (state.speed > 0 ? -BRAKE : ACCEL * 0.6) * throttle * dt * (state.speed > 0 ? 1 : -1) * -1;
      if (state.speed > 0) state.speed += throttle * BRAKE * dt;
    }
    if (!throttle) {
      const drop = DRAG * dt;
      if (Math.abs(state.speed) <= drop) state.speed = 0;
      else state.speed -= Math.sign(state.speed) * drop;
    }
    state.speed = Math.max(-MAX_REV, Math.min(MAX_FWD, state.speed));

    // steering only bites when the car is actually rolling, and reverses in reverse
    if (Math.abs(state.speed) > 0.2) {
      const grip = Math.min(1, Math.abs(state.speed) / 6);
      state.heading -= steer * TURN * grip * dt * Math.sign(state.speed);
    }

    const fx = Math.sin(state.heading);
    const fz = Math.cos(state.heading);
    const nx = state.x + fx * state.speed * dt;
    const nz = state.z + fz * state.speed * dt;
    if (blocked(nx, nz, world.colliders)) {
      state.speed *= -0.25;
    } else {
      state.x = nx;
      state.z = nz;
    }
    const gy = world.heightAt ? world.heightAt(state.x, state.z) : 0;
    root.position.set(state.x, gy, state.z);
    root.rotation.y = state.heading;

    // wheels roll, and the front pair leans into the turn
    const spin = state.speed * dt * 3.2;
    wheels.forEach((w, i) => {
      w.rotation.x += spin;
      if (i < 2) w.rotation.y = steer * 0.4;
    });

    if (hasFuel && Math.abs(state.speed) > 0.05) state.fuel = Math.max(0, state.fuel - Math.abs(state.speed) * dt * 0.22);
    return state;
  }

  return { root, state, update };
}
