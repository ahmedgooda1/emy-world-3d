import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------- مدينة الملاهي
// The amusement park: a big wheel turning straight down the middle, a carousel to one side,
// a little train running a loop round the lawn, and lights on everything.

const W = 18;
const D = 22;
const H = 9;

// shared materials: the wheel alone is hundreds of parts, and one material each is one draw
// call each
const PARK_MATS = new Map();
function m(color, extra = {}) {
  const key = color + JSON.stringify(extra);
  let out = PARK_MATS.get(key);
  if (!out) {
    out = new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.1, ...extra });
    PARK_MATS.set(key, out);
  }
  return out;
}
function glow(color, intensity = 1) {
  const key = 'glow' + color + intensity;
  let out = PARK_MATS.get(key);
  if (!out) {
    out = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: intensity,
      roughness: 0.6,
    });
    PARK_MATS.set(key, out);
  }
  return out;
}

export function buildPark(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2e2246);
  scene.fog = new THREE.Fog(0x2e2246, 44, 86);

  scene.add(new THREE.AmbientLight(0xe0d0ff, 1.25));
  scene.add(new THREE.HemisphereLight(0x9a8ad0, 0x4a4050, 0.95));
  const moon = new THREE.DirectionalLight(0xbfd0ff, 0.5);
  moon.position.set(-10, 16, 8);
  scene.add(moon);

  const lawn = m(0x4c6a46);
  const path = m(0xd2bf94);
  const metal = m(0xb0b4bc, { metalness: 0.5, roughness: 0.4 });
  const red = m(0xd04a4a);
  const cream = m(0xf0e4c8);
  const wood = m(0x8a6440);
  const dark = m(0x3a3440);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };
  const cyl = (x, y, z, rt, rb, h, mat, seg = 12) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };
  const ball = (x, y, z, r, mat, sy = 1) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mat);
    mesh.position.set(x, y, z);
    mesh.scale.y = sy;
    scene.add(mesh);
    return mesh;
  };

  // ---- ground: lawn, a wide path from the gate, a circular apron under the wheel
  box(0, -0.1, 0, W, 0.2, D, lawn);
  box(0, 0.01, 1.0, 4.6, 0.02, D - 2.0, path);
  const apron = new THREE.Mesh(new THREE.CircleGeometry(6.4, 40), path);
  apron.rotation.x = -Math.PI / 2;
  apron.position.set(0, 0.02, -6.0);
  scene.add(apron);

  // ---- the big wheel, straight down the middle
  const wheel = new THREE.Group();
  const R = 4.2;
  [-0.55, 0.55].forEach((z) => {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.1, 8, 44), cream);
    rim.position.z = z;
    wheel.add(rim);
    const inner = new THREE.Mesh(new THREE.TorusGeometry(R * 0.45, 0.07, 8, 30), red);
    inner.position.z = z;
    wheel.add(inner);
  });
  const spokes = 12;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    [-0.55, 0.55].forEach((z) => {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, R, 6), metal);
      sp.position.set(Math.cos(a) * R / 2, Math.sin(a) * R / 2, z);
      sp.rotation.z = a + Math.PI / 2;
      wheel.add(sp);
    });
    // cross ties between the two rims
    const tie = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.1, 6), metal);
    tie.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
    tie.rotation.x = Math.PI / 2;
    wheel.add(tie);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.5, 14), metal);
  hub.rotation.x = Math.PI / 2;
  wheel.add(hub);
  // the gondolas hang from the rim and stay upright: each is added to the wheel, then
  // counter-rotated every frame
  const cars = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const car = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.6, 0.8), i % 2 ? red : cream);
    seat.position.y = -0.3;
    car.add(seat);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 0.9), i % 2 ? cream : red);
    roof.position.y = 0.1;
    car.add(roof);
    [-1, 1].forEach((s) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.8), metal);
      side.position.set(s * 0.42, -0.1, 0);
      car.add(side);
    });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), glow(0xffd88a, 1.4));
    lamp.position.y = 0.2;
    car.add(lamp);
    car.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
    car.userData.angle = a;
    wheel.add(car);
    cars.push(car);
  }
  wheel.position.set(0, R + 0.95, -7.6);
  scene.add(wheel);
  // the A-frame legs and the boarding deck
  [-1, 1].forEach((s) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, R + 1.6, 8), metal);
    leg.position.set(s * 1.9, (R + 1.6) / 2, -7.6);
    leg.rotation.z = s * 0.26;
    scene.add(leg);
  });
  box(0, 0.55, -7.6, 4.6, 1.1, 2.2, wood);
  box(0, 1.14, -7.6, 4.8, 0.1, 2.4, cream);
  [-1.6, 1.6].forEach((x) => box(x, 1.5, -7.6, 0.12, 0.7, 2.2, metal));

  // ---- the carousel, off to the left
  const carousel = new THREE.Group();
  const cbase = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.7, 0.35, 26), cream);
  cbase.position.y = 0.18;
  carousel.add(cbase);
  const cpole = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 3.2, 12), metal);
  cpole.position.y = 1.9;
  carousel.add(cpole);
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(2.9, 1.3, 26), red);
  canopy.position.y = 3.6;
  carousel.add(canopy);
  // the scalloped skirt hangs below the roof edge; it used to poke up through the cone
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.05), i % 2 ? cream : red);
    stripe.position.set(Math.cos(a) * 2.88, 2.92, Math.sin(a) * 2.88);
    stripe.rotation.y = -a + Math.PI / 2;
    carousel.add(stripe);
  }
  const horses = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.3;
    const h = new THREE.Group();
    // a carved horse, built out of boxes so it reads as a horse and not a blob
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.34, 0.3), cream);
    body.position.y = 0.06;
    h.add(body);
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.4, 0.28), cream);
    chest.position.set(0.4, 0.1, 0);
    h.add(chest);
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.22), cream);
    neck.position.set(0.46, 0.32, 0);
    neck.rotation.z = -0.5;
    h.add(neck);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.2), cream);
    head.position.set(0.64, 0.46, 0);
    head.rotation.z = -0.3;
    h.add(head);
    const mane = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.3, 0.1), m(0x8a5a2a));
    mane.position.set(0.42, 0.44, 0);
    mane.rotation.z = -0.5;
    h.add(mane);
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.1, 0.34), m(0xc0453f));
    saddle.position.set(-0.04, 0.26, 0);
    h.add(saddle);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.1), m(0x8a5a2a));
    tail.position.set(-0.46, 0.14, 0);
    tail.rotation.z = 0.6;
    h.add(tail);
    [[-0.32, -0.1], [-0.32, 0.1], [0.3, -0.1], [0.3, 0.1]].forEach(([x, z]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.42, 0.09), cream);
      leg.position.set(x, -0.18, z);
      leg.rotation.z = x > 0 ? 0.45 : -0.35;
      h.add(leg);
    });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.7, 6), metal);
    pole.position.y = 0.55;
    h.add(pole);
    h.scale.setScalar(0.95);
    h.position.set(Math.cos(a) * 1.7, 1.15, Math.sin(a) * 1.7);
    h.rotation.y = -a + Math.PI;
    carousel.add(h);
    horses.push({ g: h, phase: i * 1.6 });
  }
  carousel.position.set(-5.6, 0, 1.6);
  scene.add(carousel);

  // ---- the little train: a rail loop with a locomotive and two carriages that run on it
  const trackR = 3.4;
  const track = new THREE.Mesh(new THREE.TorusGeometry(trackR, 0.06, 6, 60), metal);
  track.rotation.x = -Math.PI / 2;
  track.position.set(5.6, 0.06, 1.0);
  scene.add(track);
  const sleepers = 26;
  for (let i = 0; i < sleepers; i++) {
    const a = (i / sleepers) * Math.PI * 2;
    box(5.6 + Math.cos(a) * trackR, 0.05, 1.0 + Math.sin(a) * trackR, 0.5, 0.08, 0.16, wood).rotation.y = -a;
  }
  const train = new THREE.Group();
  const loco = new THREE.Group();
  const lb = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 1.1), red);
  lb.position.y = 0.42;
  loco.add(lb);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.45, 0.5), m(0x2e3a5a));
  cab.position.set(0, 0.86, -0.2);
  loco.add(cab);
  const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.42, 10), dark);
  stack.position.set(0, 0.82, 0.42);
  loco.add(stack);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), glow(0xffe6a0, 1.5));
  lamp.position.set(0, 0.62, 0.6);
  loco.add(lamp);
  [[-0.3, -0.35], [-0.3, 0.35], [0.3, -0.35], [0.3, 0.35]].forEach(([x, z]) => {
    const wheelM = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 10), dark);
    wheelM.rotation.z = Math.PI / 2;
    wheelM.position.set(x, 0.16, z);
    loco.add(wheelM);
  });
  train.add(loco);
  const carriages = [];
  for (let i = 0; i < 2; i++) {
    const car = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.4, 0.9), i % 2 ? m(0x3a7a5a) : m(0x3a5a8a));
    body.position.y = 0.4;
    car.add(body);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.08, 0.96), cream);
    roof.position.y = 0.64;
    car.add(roof);
    [[-0.28, -0.3], [-0.28, 0.3], [0.28, -0.3], [0.28, 0.3]].forEach(([x, z]) => {
      const w2 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.09, 10), dark);
      w2.rotation.z = Math.PI / 2;
      w2.position.set(x, 0.13, z);
      car.add(w2);
    });
    car.position.z = -(i + 1) * 1.35;
    train.add(car);
    carriages.push(car);
  }
  scene.add(train);

  // ---- lamp posts round the lawn, each with a warm globe
  const lampAt = (x, z) => {
    cyl(x, 1.9, z, 0.07, 0.09, 3.8, dark, 8);
    ball(x, 3.9, z, 0.22, glow(0xffdca0, 1.5));
    const light = new THREE.PointLight(0xffd8a0, 0.9, 15, 1.3);
    light.position.set(x, 3.9, z);
    scene.add(light);
  };
  lampAt(-3.4, 5.0);
  lampAt(3.4, 5.0);
  lampAt(-7.6, -1.6);
  lampAt(7.6, -1.6);
  lampAt(-3.2, -9.6);
  lampAt(3.2, -9.6);

  // ---- a ticket kiosk by the gate, a popcorn stand, benches
  box(-5.0, 0.6, 7.6, 1.9, 1.2, 1.4, m(0xd8c8a8));
  box(-5.0, 1.26, 7.6, 2.2, 0.12, 1.7, wood);
  for (let i = 0; i < 5; i++) {
    box(-5.9 + i * 0.45, 2.1, 7.6, 0.44, 0.1, 1.9, i % 2 ? cream : red);
  }
  [-1, 1].forEach((s) => cyl(-5.0 + s * 0.85, 1.7, 7.6, 0.05, 0.05, 1.0, metal, 6));
  box(-5.0, 1.05, 7.0, 1.0, 0.06, 0.4, m(0x2e2a34));
  box(4.6, 0.55, 7.2, 1.4, 1.1, 1.1, red);
  box(4.6, 1.14, 7.2, 1.6, 0.1, 1.3, cream);
  box(4.6, 1.5, 7.2, 1.5, 0.6, 1.2, m(0xf0f0e8));
  for (let i = 0; i < 4; i++) {
    box(4.2 + i * 0.3, 1.72, 6.55, 0.2, 0.2, 0.02, m(0xe8c060));
  }
  const bench = (x, z, ry) => {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.45), wood);
    seat.position.y = 0.48;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.42, 0.08), wood);
    back.position.set(0, 0.76, -0.2);
    g.add(back);
    [-0.65, 0.65].forEach((dx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.4), dark);
      leg.position.set(dx, 0.24, 0);
      g.add(leg);
    });
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
  };
  bench(-3.0, -1.0, -Math.PI / 2);
  bench(3.0, -1.0, Math.PI / 2);
  bench(-6.0, 4.6, 0.3);
  bench(6.2, 4.6, -0.3);

  // ---- balloons tied to a post, and a few trees behind everything
  const balloonColors = [0xd04a4a, 0x4a7ad0, 0xf0c040, 0xd04a9a, 0x4ac0a0];
  cyl(-2.6, 0.6, 8.2, 0.05, 0.05, 1.2, wood, 6);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const b = ball(-2.6 + Math.cos(a) * 0.55, 2.1 + Math.sin(i) * 0.35, 8.2 + Math.sin(a) * 0.55, 0.26, m(balloonColors[i % 5]), 1.2);
    b.material.emissive = new THREE.Color(balloonColors[i % 5]);
    b.material.emissiveIntensity = 0.15;
  }
  const treeAt = (x, z, s) => {
    cyl(x, 1.7 * s, z, 0.16 * s, 0.22 * s, 3.4 * s, m(0x5a4632), 8);
    [[0, 0, 0, 1.8], [-1.0, 0.3, 0.4, 1.2], [1.0, 0.25, -0.3, 1.3]].forEach(([dx, dy, dz, r]) => {
      const c = new THREE.Mesh(new THREE.SphereGeometry(r * s, 12, 8), m(0x35502e));
      c.position.set(x + dx * s, 3.5 * s + dy * s, z + dz * s);
      c.scale.y = 0.8;
      scene.add(c);
    });
  };
  treeAt(-8.0, -6.0, 1.0);
  treeAt(8.0, -6.0, 0.95);
  treeAt(-8.2, 2.0, 0.85);
  treeAt(8.2, 2.2, 0.9);
  treeAt(-6.4, -10.0, 0.9);
  treeAt(6.4, -10.0, 0.85);
  // a tree line across the back so the wheel is not standing against bare sky
  for (let i = 0; i < 10; i++) {
    const c = new THREE.Mesh(new THREE.SphereGeometry(1.3 + (i % 3) * 0.2, 10, 8), m(0x2e4a2c));
    c.position.set(-8.2 + i * 1.8, 3.0 + (i % 2) * 0.4, -10.8);
    c.scale.y = 0.9;
    scene.add(c);
  }

  // ---- the entrance: the standard vestibule, with open sky over the gate
  const doorW = 3.0;
  addVestibule(scene, { D, doorW, H: 3.4, floorColor: 0xc0ae86, cap: false });
  const gz = D / 2 - 0.2;
  // a lit gateway: two piers, an arch of bulbs and a sign
  [-1.9, 1.9].forEach((x) => {
    box(x, 2.1, gz, 0.4, 4.2, 0.4, cream);
    box(x, 4.24, gz, 0.5, 0.16, 0.5, red);
  });
  const gateArch = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.09, 8, 26, Math.PI), glow(0xffd88a, 1.1));
  gateArch.position.set(0, 4.2, gz);
  scene.add(gateArch);
  box(0, 5.0, gz, 2.9, 0.8, 0.16, m(0x2e2a3a));
  box(0, 5.0, gz - 0.1, 2.4, 0.18, 0.03, glow(0xffd88a, 1.2));
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI;
    ball(Math.cos(a) * 1.9, 4.2 + Math.sin(a) * 1.9, gz + 0.08, 0.08, glow(0xffe0a0, 1.6));
  }
  // shrubs hide the vestibule's side walls
  [-2.7, 2.7].forEach((x) => {
    ball(x, 0.85, gz, 0.85, m(0x35502e), 1.1);
    ball(x + 0.1, 1.75, gz, 0.6, m(0x3e5a34), 1.1);
    ball(x - 0.1, 2.45, gz, 0.42, m(0x35502e), 1.1);
  });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -2.0);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.0, 1.25, 26),
    new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.4, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.05;
  hotspot.add(ring);
  // the ring read as a pale stain on the floor, not as light: keep the hotspot for gameplay,
  // never draw it
  hotspot.visible = false;
  scene.add(hotspot);

  let t = 0;
  let trainT = 0;
  const update = (dt) => {
    t += dt;
    wheel.rotation.z = -t * 0.12;
    // keep every gondola upright as the wheel turns
    cars.forEach((c) => {
      c.rotation.z = -wheel.rotation.z;
    });
    carousel.rotation.y = t * 0.28;
    horses.forEach((h) => {
      h.g.position.y = 1.05 + Math.sin(t * 2.2 + h.phase) * 0.16;
    });
    trainT += dt * 0.34;
    const tr = trackR - 0.05;
    train.position.set(5.6 + Math.cos(trainT) * tr, 0.06, 1.0 + Math.sin(trainT) * tr);
    train.rotation.y = -trainT + Math.PI / 2;
    ring.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05);
  };

  return {
    scene,
    bounds: { minX: -W / 2 + 1.2, maxX: W / 2 - 1.2, minZ: -D / 2 + 1.8, maxZ: D / 2 - 1.2 },
    camDist: 10,
    hotspot: { x: 0, z: -2.0, r: 1.8 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
