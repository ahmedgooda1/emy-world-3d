import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ------------------------------------------------------------ المدينة الجامعية
// The dorm room: a single bed made up, a desk under the window with a lamp and books,
// a wardrobe, a shelf of books, posters, a rug, a kettle and a pair of slippers.

const W = 11;
const D = 12;
const H = 3.4;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...extra });
}

export function buildDorm(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1c2430);
  scene.fog = new THREE.Fog(0x1c2430, 22, 40);

  scene.add(new THREE.AmbientLight(0xcfd8e8, 0.95));
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x4a4038, 0.55));
  const moon = new THREE.DirectionalLight(0xa8c4ff, 0.4);
  moon.position.set(6, 8, -6);
  scene.add(moon);
  const room = new THREE.PointLight(0xffd9a0, 0.55, 16, 1.3);
  room.position.set(0, 2.6, 0.5);
  scene.add(room);

  const wallPaint = m(0xd8cfc0);
  const floorMat = m(0x9a6f4a);
  const wood = m(0x8a6440);
  const darkWood = m(0x5a4028);
  const white = m(0xece7dc);
  const linen = m(0xe8e2d4);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  // ---- shell
  box(0, -0.1, 0, W, 0.2, D, floorMat);
  // floorboards
  for (let i = 0; i < 9; i++) box(-W / 2 + 0.6 + i * 1.2, 0.005, 0, 0.02, 0.01, D, m(0x7a5538));
  box(0, H / 2, -D / 2, W, H, 0.3, wallPaint);
  box(-W / 2, H / 2, 0, 0.3, H, D, wallPaint);
  box(W / 2, H / 2, 0, 0.3, H, D, wallPaint);
  const doorW = 2.6;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.3, wallPaint);
  });
  box(0, H - 0.35, D / 2, doorW, 0.7, 0.3, wallPaint);
  box(0, H, 0, W, 0.2, D, m(0xe4dcd0));
  // skirting
  box(-W / 2 + 0.2, 0.06, 0, 0.05, 0.12, D, white);
  box(0, 0.06, -D / 2 + 0.2, W, 0.12, 0.05, white);

  // ---- the bed stands against the back wall, foot toward the door, so it is in view on entry
  const bx = 1.7;
  const bz = -3.9;
  box(bx, 0.22, bz, 1.5, 0.44, 3.0, darkWood);
  box(bx, 0.5, bz, 1.42, 0.22, 2.9, linen);
  box(bx, 0.62, bz + 0.7, 1.44, 0.1, 1.5, m(0x4a6a8a)); // blanket
  box(bx, 0.63, bz - 1.15, 1.0, 0.18, 0.45, m(0xf2eee4)); // pillow
  box(bx, 0.95, bz - 1.48, 1.5, 0.5, 0.08, darkWood); // headboard
  // a book and a phone left on the blanket
  box(bx + 0.35, 0.69, bz + 0.9, 0.24, 0.04, 0.18, m(0xc0a050));
  box(bx - 0.3, 0.67, bz + 0.3, 0.1, 0.02, 0.2, m(0x2a2a2e));

  // ---- the desk under the window, with a lamp, books and a notebook
  const dz = -D / 2 + 0.9;
  const dx = -2.4;
  box(dx, 0.72, dz, 2.2, 0.07, 0.85, wood);
  [dx - 1.0, dx + 1.0].forEach((x) => box(x, 0.36, dz, 0.08, 0.72, 0.75, darkWood));
  box(dx, 0.36, dz + 0.36, 2.1, 0.6, 0.05, m(0x9a7550));
  // the window over the desk: a night sky beyond, cool, so the room reads as evening
  box(dx, 1.95, -D / 2 + 0.18, 1.9, 1.5, 0.1, m(0x2a3648, { emissive: 0x2a3c58, emissiveIntensity: 0.6 }));
  box(dx, 1.95, -D / 2 + 0.24, 0.06, 1.5, 0.04, white);
  box(dx, 1.95, -D / 2 + 0.24, 1.9, 0.06, 0.04, white);
  box(dx, 1.16, -D / 2 + 0.26, 2.1, 0.08, 0.18, white); // sill
  // desk lamp
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.04, 10), m(0x2a2a2e));
  lampBase.position.set(dx + 1.0, 0.78, dz);
  scene.add(lampBase);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 6), m(0x2a2a2e));
  arm.position.set(dx + 1.0, 1.0, dz);
  scene.add(arm);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.18, 12, 1, true), m(0x2a6a5a));
  shade.material.side = THREE.DoubleSide;
  shade.position.set(dx + 1.0, 1.24, dz + 0.04);
  shade.rotation.x = 0.5;
  scene.add(shade);
  const lampLight = new THREE.PointLight(0xffdca8, 0.7, 7, 1.4);
  lampLight.position.set(dx + 1.0, 1.1, dz + 0.2);
  scene.add(lampLight);
  // books stacked and a mug on the desk
  for (let i = 0; i < 4; i++) {
    box(dx - 0.7 + i * 0.03, 0.78 + i * 0.05, dz + 0.05, 0.3, 0.045, 0.22, m([0x8a3a3a, 0x3a5a8a, 0xc0a050, 0x4a7a4a][i]));
  }
  box(dx + 0.2, 0.78, dz + 0.1, 0.28, 0.02, 0.34, m(0xf0ece0)); // notebook
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.12, 10), m(0xd8d0c0));
  mug.position.set(dx - 0.95, 0.82, dz - 0.1);
  scene.add(mug);

  // ---- chair at the desk
  const chair = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.07, 0.5), wood);
  seat.position.y = 0.46;
  chair.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 0.06), wood);
  back.position.set(0, 0.75, -0.22);
  chair.add(back);
  for (let i = 0; i < 4; i++) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.46, 6), darkWood);
    leg.position.set(i < 2 ? -0.2 : 0.2, 0.23, i % 2 ? -0.2 : 0.2);
    chair.add(leg);
  }
  chair.position.set(dx, 0, dz + 1.0);
  scene.add(chair);

  // ---- wardrobe on the right wall
  box(W / 2 - 0.9, 1.0, -2.0, 1.2, 2.0, 2.2, darkWood);
  box(W / 2 - 1.52, 1.0, -2.0, 0.04, 1.9, 2.0, m(0x6a4a30));
  box(W / 2 - 1.56, 1.0, -2.0, 0.03, 1.8, 0.03, m(0xc8b070)); // handle strip
  // a suitcase on top
  box(W / 2 - 0.9, 2.15, -2.6, 0.8, 0.24, 0.5, m(0x6a5a4a));

  // ---- shelf of books above the bed
  box(dx, 2.5, -D / 2 + 0.45, 1.6, 0.06, 0.34, wood);
  for (let i = 0; i < 12; i++) {
    box(dx - 0.7 + i * 0.12, 2.64, -D / 2 + 0.45, 0.07, 0.24 + (i % 3) * 0.03, 0.26, m([0x8a3a3a, 0x3a5a8a, 0xc0a050, 0x4a7a4a, 0x7a4a7a][i % 5]));
  }

  // ---- a shelf over the bed with a clock, a plant and a photo
  box(bx, 1.75, -D / 2 + 0.35, 1.3, 0.06, 0.3, wood);
  const clock = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 14), m(0xf0ece0));
  clock.rotation.x = Math.PI / 2;
  clock.position.set(bx - 0.4, 1.92, -D / 2 + 0.35);
  scene.add(clock);
  const cpot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.14, 10), m(0xb06a4a));
  cpot.position.set(bx + 0.45, 1.86, -D / 2 + 0.35);
  scene.add(cpot);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.26, 5), m(0x3a7a3a));
    leaf.position.set(bx + 0.45 + Math.sin(a) * 0.06, 2.0, -D / 2 + 0.35 + Math.cos(a) * 0.06);
    leaf.rotation.z = Math.sin(a) * 0.5;
    scene.add(leaf);
  }

  // ---- posters on the walls
  const poster = (x, z, rot, w, h, color) => {
    const p = box(x, 2.0, z, w, h, 0.03, m(color));
    p.rotation.y = rot;
    const p2 = box(x + Math.sin(rot) * 0.02, 2.0, z + Math.cos(rot) * 0.02, w * 0.84, h * 0.84, 0.02, m(0xd8d2c2));
    p2.rotation.y = rot;
    // a simple sun-and-hills motif so the poster is artwork, not a black panel
    const sun = new THREE.Mesh(new THREE.CircleGeometry(Math.min(w, h) * 0.16, 16), m(color));
    sun.position.set(x + Math.sin(rot) * 0.04, 2.22, z + Math.cos(rot) * 0.04);
    sun.rotation.y = rot;
    scene.add(sun);
    const hill = box(x + Math.sin(rot) * 0.04, 1.72, z + Math.cos(rot) * 0.04, w * 0.8, h * 0.3, 0.01, m(0x6a8a6a));
    hill.rotation.y = rot;
  };
  poster(W / 2 - 0.18, 1.6, -Math.PI / 2, 0.9, 1.3, 0xd8c070);
  // two on the back wall, one over the bed and one beside the window
  poster(2.6, -D / 2 + 0.18, 0, 0.9, 1.2, 0xc07070);
  poster(-4.4, -D / 2 + 0.18, 0, 0.8, 1.1, 0x80b0c0);
  poster(0.2, -D / 2 + 0.18, 0, 0.7, 0.9, 0xd8c070);

  // ---- a ceiling dome so the ceiling reads as a lit surface, not a grey slab
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), m(0xf4ead2, { emissive: 0xffe6c0, emissiveIntensity: 0.55 }));
  dome.rotation.x = Math.PI;
  dome.position.set(0, H - 0.02, 0.5);
  scene.add(dome);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 16), white);
  collar.position.set(0, H - 0.03, 0.5);
  scene.add(collar);

  // ---- rug in the middle of the floor
  box(0.6, 0.012, 1.8, 2.6, 0.02, 3.4, m(0x8a5a4a));
  box(0.6, 0.014, 1.8, 2.2, 0.02, 3.0, m(0x9a6a56));

  // ---- a small table with a kettle and a cup by the door
  box(-W / 2 + 1.2, 0.55, 3.4, 0.9, 0.07, 0.6, wood);
  [-1.6, -0.8].forEach((x) => box(x, 0.27, 3.4, 0.06, 0.55, 0.5, darkWood));
  const kettle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.22, 12), m(0xb0b0b8, { metalness: 0.5, roughness: 0.4 }));
  kettle.position.set(-W / 2 + 1.2, 0.7, 3.4);
  scene.add(kettle);
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.09, 10), white);
  cup.position.set(-W / 2 + 1.55, 0.63, 3.5);
  scene.add(cup);
  // slippers by the bed
  [[-W / 2 + 2.5, 0.4], [-W / 2 + 2.7, 0.62]].forEach(([x, z]) => {
    box(x, 0.04, z, 0.16, 0.06, 0.3, m(0x5a5a6a));
  });

  // ---- it is a shared student room, and the middle of it was bare floor: a second bed with a
  // roommate asleep in it, a second desk with someone working at it, and the small stuff that
  // makes a room read as lived in rather than staged.
  const b2x = -4.0;
  const b2z = -2.6;
  box(b2x, 0.22, b2z, 1.4, 0.44, 2.9, darkWood);
  box(b2x, 0.5, b2z, 1.32, 0.22, 2.8, linen);
  box(b2x, 0.62, b2z + 0.75, 1.34, 0.1, 1.4, m(0x7a5a3a)); // blanket
  box(b2x, 0.63, b2z - 1.1, 0.95, 0.18, 0.42, m(0xf2eee4)); // pillow
  box(b2x, 0.95, b2z - 1.42, 1.4, 0.5, 0.08, darkWood); // headboard
  // the roommate asleep: a head on the pillow and a body under the blanket
  const sleeperHead = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 9), m(0x9a6a44));
  sleeperHead.position.set(b2x + 0.08, 0.74, b2z - 0.8);
  scene.add(sleeperHead);
  const sleeperHair = new THREE.Mesh(new THREE.SphereGeometry(0.145, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2), m(0x1a1410));
  sleeperHair.position.set(b2x + 0.08, 0.76, b2z - 0.8);
  scene.add(sleeperHair);
  const sleeperBody = box(b2x + 0.04, 0.7, b2z + 0.4, 0.52, 0.16, 1.85, m(0x7a5a3a));
  // a phone face-down on the blanket and slippers kicked off by the bed
  box(b2x + 0.3, 0.69, b2z + 0.95, 0.1, 0.02, 0.2, m(0x2a2a2e));
  [[-0.55, 1.55], [-0.25, 1.62]].forEach(([ox, oz]) => box(b2x + ox, 0.04, b2z + oz, 0.16, 0.06, 0.3, m(0x5a5a6a)));

  // second desk against the right wall, with a roommate working at it
  const d2x = W / 2 - 0.55;
  const d2z = 1.0;
  box(d2x, 0.72, d2z, 0.85, 0.07, 2.0, wood);
  [d2z - 0.9, d2z + 0.9].forEach((z) => box(d2x - 0.3, 0.36, z, 0.06, 0.72, 0.06, darkWood));
  box(d2x - 0.36, 0.36, d2z, 0.05, 0.6, 1.9, m(0x9a7550));
  // laptop, papers and a mug on it
  box(d2x, 0.76, d2z - 0.3, 0.34, 0.02, 0.26, m(0x3a3a40));
  const lid = box(d2x + 0.14, 0.9, d2z - 0.3, 0.02, 0.26, 0.26, m(0x2a2a30));
  lid.rotation.z = -0.18;
  box(d2x - 0.05, 0.76, d2z + 0.45, 0.3, 0.02, 0.42, m(0xf0ece0));
  const mug2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.1, 10), m(0xd8d0c0));
  mug2.position.set(d2x + 0.1, 0.78, d2z + 0.95);
  scene.add(mug2);
  // a desk lamp clamped to the end
  const lampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 6), m(0x2a2a2e));
  lampArm.position.set(d2x + 0.2, 0.98, d2z + 0.75);
  scene.add(lampArm);
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.14, 12, 1, true), m(0x1e3a32));
  lampShade.material.side = THREE.DoubleSide;
  lampShade.position.set(d2x + 0.1, 1.16, d2z + 0.72);
  scene.add(lampShade);
  const lamp2 = new THREE.PointLight(0xffdca8, 0.35, 5, 1.5);
  lamp2.position.set(d2x - 0.5, 0.86, d2z + 0.5);
  scene.add(lamp2);
  // the chair he is sitting on, and the roommate himself
  box(d2x - 0.7, 0.46, d2z, 0.5, 0.07, 0.5, wood);
  box(d2x - 0.93, 0.75, d2z, 0.06, 0.55, 0.5, wood);
  const studier = new THREE.Group();
  const sTorso = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.44, 0.4), m(0x8a5a6a));
  sTorso.position.y = 0.68;
  studier.add(sTorso);
  const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 9), m(0x9a6a44));
  sHead.position.y = 1.0;
  studier.add(sHead);
  const sHair = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2), m(0x241a12));
  sHair.position.y = 1.02;
  studier.add(sHair);
  const sArm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.3, 0.09), m(0x9a6a44));
  sArm.position.set(0.12, 0.62, 0.16);
  studier.add(sArm);
  studier.position.set(d2x - 0.62, 0.5, d2z);
  studier.rotation.y = -Math.PI / 2;
  scene.add(studier);

  // a ceiling fan, turning, because a Cairo student room in summer has one
  const fan = new THREE.Group();
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 12), m(0xdad4c4));
  fan.add(hub);
  for (let i = 0; i < 3; i++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.02, 0.24), m(0xece7dc));
    blade.position.x = 0.75;
    blade.rotation.z = 0.06;
    const holder = new THREE.Group();
    holder.rotation.y = (i / 3) * Math.PI * 2;
    holder.add(blade);
    fan.add(holder);
  }
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), m(0xc8c2b4));
  rod.position.y = 0.28;
  fan.add(rod);
  fan.position.set(0.4, H - 0.62, 1.2);
  scene.add(fan);

  // a line of washing across the room, the way a shared room actually looks
  // the washing hangs high and to the left: the first pass ran it at head height across the
  // doorway, and a shirt 70 cm from the spawn filled the whole entry view
  const lineY = 2.78;
  box(-1.5, lineY, 2.2, W - 2.2, 0.02, 0.02, m(0xdad4c4));
  [[-4.4, 0xd8d2c2, 0.6], [-3.4, 0x8a3a3a, 0.5], [-2.4, 0x3a5a8a, 0.62], [-1.3, 0x4a7a4a, 0.45]].forEach(([x, c, h]) => {
    box(x, lineY - h / 2 - 0.02, 2.2, 0.42, h, 0.03, m(c));
  });

  // mini fridge by the door, a bin, a guitar in the corner, a rolled prayer mat
  box(-W / 2 + 0.6, 0.55, 2.7, 0.62, 1.1, 0.7, m(0xe8e4d8));
  box(-W / 2 + 0.6, 0.55, 2.36, 0.6, 1.06, 0.03, m(0xcfcab8));
  box(-W / 2 + 0.85, 0.75, 2.34, 0.05, 0.3, 0.04, m(0x8a8a90));
  box(-W / 2 + 0.6, 1.16, 2.7, 0.5, 0.14, 0.5, m(0xb0a890)); // a crate on top
  const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.42, 12), m(0x6a7a7a));
  bin.position.set(-2.9, 0.21, 4.2);
  scene.add(bin);
  const gBody = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.1, 16), m(0x8a5a2a));
  gBody.rotation.x = Math.PI / 2;
  gBody.position.set(4.7, 0.44, -5.25);
  scene.add(gBody);
  const gNeck = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.07), m(0x5a3a1a));
  gNeck.position.set(4.7, 1.02, -5.3);
  gNeck.rotation.z = 0.16;
  scene.add(gNeck);
  const mat = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.9, 12), m(0x3a6a5a));
  mat.position.set(4.85, 0.45, 4.0);
  mat.rotation.z = 0.12;
  scene.add(mat);

  // a calendar on the right wall and a board of photos over the second bed
  box(W / 2 - 0.18, 1.9, 3.3, 0.03, 0.72, 0.5, m(0xf2eee4));
  box(W / 2 - 0.2, 2.18, 3.3, 0.02, 0.14, 0.5, m(0xb04a4a));
  box(-W / 2 + 0.18, 1.95, b2z, 0.03, 0.9, 1.3, m(0xb09070));
  for (let i = 0; i < 5; i++) {
    box(-W / 2 + 0.21, 1.95 + ((i % 2) - 0.5) * 0.4, b2z - 0.45 + i * 0.22, 0.02, 0.28, 0.2, m([0xe8e2d4, 0xd8c070, 0x80b0c0, 0xc07070, 0xe8e2d4][i]));
  }

  addVestibule(scene, { D, doorW, H: 3.2, floorColor: 0x9a6f4a });

  const hotspot = new THREE.Group();
  hotspot.position.set(dx, 0, -D / 2 + 2.2);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.0, 1.3, 26),
    new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  hotspot.add(ring);
  // the ring read as a pale stain on the floor, not as light: keep the hotspot for gameplay,
  // never draw it
  hotspot.visible = false;
  scene.add(hotspot);

  let t = 0;
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05);
    fan.rotation.y += dt * 3.4;
    // the roommate asleep under the blanket breathing, and the one at the desk writing
    sleeperBody.scale.y = 1 + Math.sin(t * 1.5) * 0.12;
    sArm.rotation.x = Math.sin(t * 3.1) * 0.28;
    studier.position.y = 0.5 + Math.sin(t * 1.1) * 0.006;
  };

  return {
    scene,
    bounds: { minX: -W / 2 + 0.8, maxX: W / 2 - 0.8, minZ: -D / 2 + 0.8, maxZ: D / 2 - 0.8 },
    camDist: 7.5,
    hotspot: { x: dx, z: -D / 2 + 2.2, r: 1.7 },
    door: { x: 0, z: D / 2 - 1.2, r: 1.5 },
    update,
  };
}
