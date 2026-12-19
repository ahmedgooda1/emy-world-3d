import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- أشرفكو للدهانات
// The paint warehouse: steel shelves stacked with tins of every colour, a mixing bench with the
// shaker, a colour-fan wall, a counter by the door, stacked tins on the floor and paint splashes
// on the concrete.

const W = 22;
const D = 20;
const H = 6.6;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...extra });
}

const PAINT = [0xc0392b, 0xe0a32a, 0x2a7a5a, 0x2a5a9a, 0xd07a2a, 0x8a3a7a, 0xe8e2d4, 0x3a3f46];

export function buildAshrafco(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xcdd2d4);
  scene.fog = new THREE.Fog(0xcdd2d4, 40, 70);

  scene.add(new THREE.AmbientLight(0xffffff, 0.95));
  scene.add(new THREE.HemisphereLight(0xeef4f8, 0x9a9488, 0.8));
  const sun = new THREE.DirectionalLight(0xfff2d8, 0.7);
  sun.position.set(-8, 12, 8);
  scene.add(sun);

  const concrete = m(0x9c9a94);
  const wall = m(0xd8d4c8);
  const steel = m(0x8f959c, { metalness: 0.5, roughness: 0.45 });
  const dark = m(0x3a3f46);
  const wood = m(0x8a6a44);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  box(0, -0.1, 0, W, 0.2, D, concrete);
  // paint splashes on the concrete
  let seed = 11;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let i = 0; i < 26; i++) {
    const s = new THREE.Mesh(
      new THREE.CircleGeometry(0.18 + rnd() * 0.4, 10),
      new THREE.MeshBasicMaterial({ color: PAINT[i % PAINT.length] })
    );
    s.rotation.x = -Math.PI / 2;
    s.position.set(-W / 2 + 1.5 + rnd() * (W - 3), 0.02, -D / 2 + 1.5 + rnd() * (D - 3));
    scene.add(s);
  }

  // walls and ceiling
  box(0, H / 2, -D / 2, W, H, 0.4, wall);
  box(-W / 2, H / 2, 0, 0.4, H, D, wall);
  box(W / 2, H / 2, 0, 0.4, H, D, wall);
  const doorW = 3.4;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.4, wall);
  });
  box(0, H - 0.5, D / 2, doorW, 1.0, 0.4, wall);
  box(0, H, 0, W, 0.3, D, m(0xe4e0d4));
  // strip lights down the ceiling
  [-6, 0, 6].forEach((x) => {
    box(x, H - 0.3, 0, 0.3, 0.12, D - 4, new THREE.MeshBasicMaterial({ color: 0xf4f0dc }));
  });
  const roomLight = new THREE.PointLight(0xfff4e2, 0.5, 26, 1.6);
  roomLight.position.set(0, 4.6, 2);
  scene.add(roomLight);

  // ---- steel shelves along the back wall, stacked with tins
  const tin = (x, y, z, r, h, color, rot = 0) => {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 12), m(color, { metalness: 0.35, roughness: 0.5 }));
    t.position.set(x, y, z);
    t.rotation.y = rot;
    scene.add(t);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.02, r + 0.02, 0.05, 12), steel);
    lid.position.set(x, y + h / 2, z);
    scene.add(lid);
    return t;
  };
  for (let bay = 0; bay < 5; bay++) {
    const bx = -8.4 + bay * 4.2;
    // uprights and shelves
    [-1.6, 1.6].forEach((dz) => box(bx + dz * 0.9, 1.6, -D / 2 + 1.4, 0.12, 3.2, 0.12, steel));
    for (let s = 0; s < 4; s++) {
      const sy = 0.5 + s * 0.95;
      box(bx, sy, -D / 2 + 1.4, 3.4, 0.1, 1.2, steel);
      // tins on this shelf
      for (let i = 0; i < 5; i++) {
        const txx = bx - 1.35 + i * 0.68;
        const col = PAINT[(bay * 3 + s + i) % PAINT.length];
        tin(txx, sy + 0.25, -D / 2 + 1.2, 0.2, 0.4, col);
        if (i % 2 === 0) tin(txx, sy + 0.62, -D / 2 + 1.6, 0.18, 0.3, PAINT[(bay + i + 2) % PAINT.length]);
      }
    }
    // a shelf-edge label strip
    box(bx, 0.46, -D / 2 + 2.0, 3.2, 0.14, 0.04, new THREE.MeshBasicMaterial({ color: 0xf0ece0 }));
  }

  // ---- the colour fan wall on the left: cards of every shade
  for (let c = 0; c < 7; c++) {
    for (let r2 = 0; r2 < 4; r2++) {
      box(-W / 2 + 0.35, 1.2 + r2 * 0.62, -6.5 + c * 0.62, 0.06, 0.5, 0.5, m(PAINT[(c + r2 * 2) % PAINT.length]));
    }
  }
  box(-W / 2 + 0.3, 2.6, -4.6, 0.1, 0.12, 5.6, wood);

  // ---- the mixing bench with the shaker, against the right wall
  box(W / 2 - 2.2, 0.5, -2.5, 3.0, 0.1, 1.4, wood);
  [-1, 1].forEach((s) => box(W / 2 - 2.2 + s * 1.2, 0.25, -2.5, 0.1, 0.5, 1.2, steel));
  const shaker = box(W / 2 - 2.6, 1.25, -2.5, 0.9, 1.4, 0.9, m(0x2a5a9a, { metalness: 0.4 }));
  box(W / 2 - 2.6, 2.05, -2.5, 1.0, 0.2, 1.0, dark);
  box(W / 2 - 2.6, 1.85, -2.5, 0.5, 0.3, 0.1, new THREE.MeshBasicMaterial({ color: 0xe8e2d0 }));
  tin(W / 2 - 1.3, 0.72, -2.2, 0.22, 0.34, 0xd07a2a);
  tin(W / 2 - 1.0, 0.72, -2.8, 0.2, 0.3, 0x2a7a5a);
  // a scale on the bench
  box(W / 2 - 3.4, 0.62, -2.5, 0.6, 0.14, 0.5, steel);
  box(W / 2 - 3.4, 0.78, -2.9, 0.4, 0.18, 0.1, dark);

  // ---- the counter by the door, with a till and a fan deck
  box(-6.4, 0.55, 4.6, 4.4, 1.1, 1.0, m(0xb8a98c));
  box(-6.4, 1.16, 4.6, 4.6, 0.1, 1.2, wood);
  box(-4.6, 1.45, 4.6, 0.7, 0.5, 0.6, dark);
  box(-4.6, 1.75, 4.35, 0.5, 0.3, 0.06, new THREE.MeshBasicMaterial({ color: 0x8ad0a0 }));
  for (let i = 0; i < 6; i++) {
    box(-7.8 + i * 0.32, 1.3, 4.6, 0.26, 0.16, 0.3, m(PAINT[i]));
  }
  // a stack of tins on the floor beside the counter
  [[-9.2, 0.22, 6.2], [-8.7, 0.22, 6.2], [-9.2, 0.22, 6.7], [-8.7, 0.66, 6.45], [-9.2, 0.66, 6.2]].forEach(([x, y, z], i) => {
    tin(x, y, z, 0.24, 0.42, PAINT[i % PAINT.length]);
  });

  // ---- a roller trolley and a ladder
  box(5.2, 0.45, 3.4, 1.2, 0.1, 0.7, steel);
  [-0.5, 0.5].forEach((s) => box(5.2 + s, 0.22, 3.4, 0.1, 0.45, 0.6, steel));
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.42, 12), m(0xe8e2d4));
  bucket.position.set(5.2, 0.72, 3.4);
  scene.add(bucket);
  const ladder = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.2, 0.12), wood);
  ladder.position.set(8.2, 2.1, -D / 2 + 2.2);
  ladder.rotation.z = 0.1;
  scene.add(ladder);
  for (let i = 0; i < 7; i++) {
    box(8.2, 0.6 + i * 0.55, -D / 2 + 2.16, 0.7, 0.07, 0.1, wood);
  }

  // ---- a delivery pallet with boxes, so the middle is not empty
  box(1.5, 0.1, -2.0, 2.2, 0.16, 1.8, wood);
  box(1.0, 0.55, -2.3, 0.9, 0.75, 0.9, m(0xb08a5a));
  box(2.1, 0.45, -1.7, 0.8, 0.6, 0.8, m(0xa07a4a));
  box(1.2, 1.15, -2.3, 0.7, 0.5, 0.7, m(0xb89460));

  // ---- the right wall by the door: a colour-chart board, a brush bin and a roller rack
  box(W / 2 - 0.3, 2.6, 4.6, 0.12, 2.4, 3.4, m(0xf0ece0));
  for (let c = 0; c < 4; c++) {
    for (let r3 = 0; r3 < 5; r3++) {
      box(W / 2 - 0.38, 1.8 + r3 * 0.42, 3.3 + c * 0.8, 0.05, 0.34, 0.66, m(PAINT[(c * 2 + r3) % PAINT.length]));
    }
  }
  box(W / 2 - 1.1, 0.55, 3.2, 1.4, 0.1, 0.9, wood);
  [-0.5, 0.5].forEach((s2) => box(W / 2 - 1.1 + s2, 0.27, 3.2, 0.1, 0.55, 0.8, steel));
  const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.3, 0.7, 12), m(0x4a5a66));
  bin.position.set(W / 2 - 1.1, 0.95, 2.4);
  scene.add(bin);
  for (let i = 0; i < 7; i++) {
    const br = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), wood);
    br.position.set(W / 2 - 1.3 + i * 0.09, 1.5, 2.4 + (i % 3) * 0.06);
    br.rotation.z = 0.12 * (i % 2 ? 1 : -1);
    scene.add(br);
  }
  // a rack of rollers on the wall
  box(W / 2 - 0.32, 1.3, 6.4, 0.1, 0.1, 2.0, steel);
  for (let i = 0; i < 5; i++) {
    const rl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.34, 8), m(0xe8e2d4));
    rl.position.set(W / 2 - 0.42, 1.0, 5.6 + i * 0.4);
    scene.add(rl);
  }

  // ---- the front wall left of the door: a long shelf of tins and a stack of buckets
  box(-7.0, 1.7, D / 2 - 0.35, 6.0, 0.12, 0.7, steel);
  box(-7.0, 2.5, D / 2 - 0.35, 6.0, 0.12, 0.7, steel);
  for (let i = 0; i < 9; i++) {
    tin(-9.7 + i * 0.68, 1.96, D / 2 - 0.35, 0.2, 0.4, PAINT[i % PAINT.length]);
    if (i < 8) tin(-9.7 + i * 0.68, 2.76, D / 2 - 0.35, 0.18, 0.34, PAINT[(i + 3) % PAINT.length]);
  }
  [-9.6, -9.6, -8.8].forEach((x, i) => {
    const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.26, 0.44, 12), m(i === 2 ? 0x2a5a9a : 0xe8e2d4));
    bk.position.set(x, 0.24 + (i === 2 ? 0.44 : 0), D / 2 - 1.4);
    scene.add(bk);
  });

  addVestibule(scene, { D, doorW, H: 6.0 });

  const hotspot = new THREE.Group();
  hotspot.position.set(3.4, 0, 1.4);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 1.85, 28),
    new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  hotspot.add(ring);
  // the ring read as a pale stain on the floor, not as light: keep the hotspot for gameplay,
  // never draw it
  hotspot.visible = false;
  scene.add(hotspot);

  const bounds = { minX: -W / 2 + 0.9, maxX: W / 2 - 0.9, minZ: -D / 2 + 0.9, maxZ: D / 2 - 0.9 };
  let t = 0;
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 2.4) * 0.05);
  };

  return {
    scene,
    bounds,
    camDist: 11,
    hotspot: { x: 3.4, z: 1.4, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
