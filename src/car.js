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

  // the shape, front to back: bumper, bonnet, raked screen, greenhouse with a narrower roof,
  // rear window, boot, and the lamps set into the faces rather than floating over them
  const bodyMat = mat(color);
  const darkMat = mat(0x24202a, { roughness: 0.85 });
  const glassMat = mat(0x9fc4d8, { roughness: 0.12, metalness: 0.5, transparent: true, opacity: 0.5 });

  const sill = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.34, 3.66), bodyMat);
  sill.position.y = 0.72;
  root.add(sill);

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.26, 3.40), darkMat);
  chassis.position.y = 0.44;
  root.add(chassis);

  const bonnet = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.14, 1.06), bodyMat);
  bonnet.position.set(0, 0.95, 1.16);
  root.add(bonnet);

  const boot = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.14, 0.74), bodyMat);
  boot.position.set(0, 0.95, -1.42);
  root.add(boot);

  // the greenhouse: roof narrower than the body, and the glass raked in from the beltline
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.10, 1.30), bodyMat);
  roof.position.set(0, 1.56, -0.08);
  root.add(roof);

  const screen = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.66, 0.05), glassMat);
  screen.position.set(0, 1.28, 0.60);
  screen.rotation.x = -0.52;
  root.add(screen);

  const rearScreen = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.58, 0.05), glassMat);
  rearScreen.position.set(0, 1.29, -0.74);
  rearScreen.rotation.x = 0.46;
  root.add(rearScreen);

  [-1, 1].forEach((sx) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 1.16), glassMat);
    side.position.set(sx * 0.655, 1.26, -0.07);
    root.add(side);
    // the A and C pillars that hold the roof up, so the glass does not look pasted on
    const aPillar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.62, 0.08), bodyMat);
    aPillar.position.set(sx * 0.66, 1.26, 0.55);
    aPillar.rotation.x = -0.50;
    root.add(aPillar);
    const cPillar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.58, 0.10), bodyMat);
    cPillar.position.set(sx * 0.64, 1.27, -0.72);
    cPillar.rotation.x = 0.44;
    root.add(cPillar);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.08), darkMat);
    mirror.position.set(sx * 0.80, 1.12, 0.62);
    root.add(mirror);
  });

  // the cabin is looked straight through the windscreen, so it cannot be an empty box
  const trimMat = mat(0x2e2530, { roughness: 0.75 });
  [-0.42, 0.42].forEach((sx) => {
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.46), trimMat);
    cushion.position.set(sx, 0.50, 0.16);
    root.add(cushion);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.52, 0.10), trimMat);
    back.position.set(sx, 0.74, -0.10);
    back.rotation.x = 0.16;
    root.add(back);
  });
  const dash = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.18, 0.34), trimMat);
  dash.position.set(0, 1.02, 0.60);
  root.add(dash);
  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.025, 8, 16), mat(0x14121a, { roughness: 0.6 }));
  wheelRim.position.set(0.42, 1.08, 0.44);
  wheelRim.rotation.x = -1.05;
  root.add(wheelRim);

  // lamps sit on the faces of the body, not in the air in front of them
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfff0c0 });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 });
  [-0.52, 0.52].forEach((hx) => {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.16, 0.05), headMat);
    lamp.position.set(hx, 0.86, 1.845);
    root.add(lamp);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.05), tailMat);
    tail.position.set(hx, 0.88, -1.845);
    root.add(tail);
  });
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.12, 0.04), darkMat);
  grille.position.set(0, 0.80, 1.845);
  root.add(grille);
  [-1, 1].forEach((sz) => {
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.16, 0.12), darkMat);
    bumper.position.set(0, 0.60, sz * 1.82);
    root.add(bumper);
  });

  // wheels hang off pivots so the front pair can actually turn with the steering
  const wheelGeo = new THREE.CylinderGeometry(0.37, 0.37, 0.26, 14);
  const wheelMat = mat(0x191820, { roughness: 0.9 });
  const rimMat = mat(0xb9c0cc, { metalness: 0.55, roughness: 0.35 });
  const wheels = [];
  const frontPivots = [];
  [[0.92, 1.18, true], [-0.92, 1.18, true], [0.92, -1.18, false], [-0.92, -1.18, false]].forEach(([wx, wz, front]) => {
    const pivot = new THREE.Group();
    pivot.position.set(wx, 0.37, wz);
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.z = Math.PI / 2;
    pivot.add(w);
    // a lighter rim on the outer face, so the wheel is not a black drum
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.04, 12), rimMat);
    rim.rotation.z = Math.PI / 2;
    rim.position.x = Math.sign(wx) * 0.14;
    pivot.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 8), mat(0x8d939e, { metalness: 0.6, roughness: 0.35 }));
    hub.rotation.z = Math.PI / 2;
    hub.position.x = Math.sign(wx) * 0.155;
    pivot.add(hub);
    // a dark wheel well on the body side, a little larger than the tyre, so the wheel sits in an
    // arch instead of hanging off a flat red panel
    const well = new THREE.Mesh(new THREE.CircleGeometry(0.50, 18), mat(0x171219, { roughness: 0.95 }));
    well.position.set(Math.sign(wx) * 0.795, 0.37, wz);
    well.rotation.y = Math.sign(wx) * Math.PI / 2;
    root.add(well);
    root.add(pivot);
    wheels.push(w);
    if (front) frontPivots.push(pivot);
  });

  root.position.set(x, 0, z);
  root.rotation.y = heading;
  scene.add(root);

  const state = { speed: 0, heading, x, z, fuel: 100, engine: false, steerAngle: 0 };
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
    wheels.forEach((w) => {
      w.rotation.x += spin;
    });
    state.steerAngle += ((steer * 0.5) - state.steerAngle) * Math.min(1, dt * 10);
    frontPivots.forEach((p) => {
      p.rotation.y = state.steerAngle;
    });

    if (hasFuel && Math.abs(state.speed) > 0.05) state.fuel = Math.max(0, state.fuel - Math.abs(state.speed) * dt * 0.22);
    return state;
  }

  // where a passenger sits, in the car's own space
  const seat = new THREE.Vector3(-0.42, 0.18, 0.16);

  return { root, state, update, seat };
}
