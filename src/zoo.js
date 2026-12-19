import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------- حديقة الحيوانات
// The zoo: a sandy path between enclosures, the elephant straight down the middle, the lion
// on its rock to one side, the giraffe tall enough to see over its rail, and a feeding stand.

const W = 16;
const D = 20;
const H = 8;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.03, ...extra });
}

export function buildZoo(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x8fbede);
  scene.fog = new THREE.Fog(0x8fbede, 40, 78);

  scene.add(new THREE.AmbientLight(0xfff4e0, 1.0));
  scene.add(new THREE.HemisphereLight(0xbfe0ff, 0x6a7a44, 0.75));
  const sun = new THREE.DirectionalLight(0xfff0cc, 0.85);
  sun.position.set(-8, 14, 6);
  scene.add(sun);

  const grass = m(0x6f8a4e);
  const sand = m(0xd8c9a0);
  const stone = m(0xa89a80);
  const rail = m(0x8a6440);
  const leaf = m(0x4a7a44);
  const dark = m(0x4a4a44);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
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
  const cyl = (x, y, z, rt, rb, h, mat, seg = 10) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  // ---- ground: grass, a wide sand path down the middle, sand in the paddocks
  box(0, -0.1, 0, W, 0.2, D, grass);
  box(0, 0.01, 1.5, 4.4, 0.02, D - 3.0, sand);
  box(0, 0.015, -5.6, 11.0, 0.02, 3.2, sand);
  box(-4.6, 0.018, -2.0, 5.6, 0.02, 5.0, sand);
  box(4.4, 0.018, -3.2, 5.2, 0.02, 4.6, sand);

  // ---- low kerb walls and rails round each paddock, so it reads as an enclosure
  const fenced = (x0, x1, z0, z1, gapSide) => {
    const postH = 1.15;
    const seg = (ax, az, bx, bz) => {
      const len = Math.hypot(bx - ax, bz - az);
      const n = Math.max(2, Math.round(len / 2.0));
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        cyl(ax + (bx - ax) * t, postH / 2, az + (bz - az) * t, 0.055, 0.065, postH, rail, 6);
      }
      for (let r = 0; r < 2; r++) {
        const y = 0.55 + r * 0.42;
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, len, 5), rail);
        bar.position.set((ax + bx) / 2, y, (az + bz) / 2);
        bar.rotation.z = Math.PI / 2;
        bar.rotation.y = -Math.atan2(bz - az, bx - ax);
        scene.add(bar);
      }
    };
    if (gapSide !== 'south') seg(x0, z0, x1, z0);
    if (gapSide !== 'north') seg(x0, z1, x1, z1);
    if (gapSide !== 'west') seg(x0, z0, x0, z1);
    if (gapSide !== 'east') seg(x1, z0, x1, z1);
    // a kerb at the foot of the rail
    box((x0 + x1) / 2, 0.12, z0, x1 - x0, 0.24, 0.2, stone);
  };
  fenced(-7.4, -1.8, -4.6, 0.6, 'east'); // lion paddock, open on the path side
  fenced(1.8, 7.2, -5.6, -0.8, 'west'); // giraffe paddock
  fenced(-5.4, 5.4, -9.4, -7.0, 'north'); // elephant yard across the end

  // ---- the lion: on a rock shelf in its paddock
  const rockAt = (x, z, s) => {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), stone);
    r.position.set(x, s * 0.5, z);
    r.rotation.set(Math.random(), Math.random(), Math.random());
    scene.add(r);
  };
  rockAt(-3.4, -2.4, 1.5);
  rockAt(-4.6, -0.6, 1.1);
  rockAt(-2.4, -3.9, 1.0);
  rockAt(-6.2, -3.6, 1.3);
  const lionMat = m(0xd2a860);
  const maneMat = m(0x8a5a2a);
  const lion = new THREE.Group();
  // a longer body and longer legs, and the head carried clear of the mane, so it reads as a
  // lion rather than a toy: still a stylised one, not a real animal
  const lbody = new THREE.Mesh(new THREE.SphereGeometry(0.62, 14, 10), lionMat);
  lbody.scale.set(1.5, 0.88, 0.8);
  lbody.position.set(-0.1, 0.95, 0);
  lion.add(lbody);
  const lchest = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), lionMat);
  lchest.position.set(0.52, 0.98, 0);
  lion.add(lchest);
  const lmane = new THREE.Mesh(new THREE.SphereGeometry(0.44, 14, 12), maneMat);
  lmane.position.set(0.66, 1.08, 0);
  lmane.scale.set(0.95, 1.1, 1.05);
  lion.add(lmane);
  const lhead = new THREE.Mesh(new THREE.SphereGeometry(0.31, 12, 10), lionMat);
  lhead.position.set(0.95, 1.1, 0);
  lion.add(lhead);
  const lmuzzle = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), m(0xf0dcb0));
  lmuzzle.scale.set(1.2, 0.85, 0.9);
  lmuzzle.position.set(1.2, 1.02, 0);
  lion.add(lmuzzle);
  const lnose = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), m(0x4a3020));
  lnose.position.set(1.34, 1.08, 0);
  lion.add(lnose);
  const lmouth = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, 0.16), m(0x6a4a30));
  lmouth.position.set(1.3, 0.94, 0);
  lion.add(lmouth);
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), maneMat);
    ear.position.set(0.85, 1.22, s * 0.22);
    lion.add(ear);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), dark);
    eye.position.set(1.1, 1.06, s * 0.13);
    lion.add(eye);
  });
  [[-0.62, -0.3], [-0.62, 0.3], [0.55, -0.3], [0.55, 0.3]].forEach(([x, z]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.78, 8), lionMat);
    leg.position.set(x, 0.39, z);
    lion.add(leg);
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), m(0xe0c078));
    paw.scale.set(1.15, 0.7, 1);
    paw.position.set(x + 0.03, 0.05, z);
    lion.add(paw);
  });
  const ltail = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.03, 0.9, 6), lionMat);
  ltail.position.set(-0.95, 1.12, 0.1);
  ltail.rotation.z = 0.9;
  lion.add(ltail);
  lion.position.set(-2.2, 0.0, -1.5);
  lion.rotation.y = 0.35;
  scene.add(lion);

  // ---- the elephant: straight ahead at the end of the path, where the door looks
  const grey = m(0x9a9aa2);
  const greyDark = m(0x82828a);
  const elephant = new THREE.Group();
  const ebody = new THREE.Mesh(new THREE.SphereGeometry(1.15, 16, 12), grey);
  ebody.scale.set(1.0, 1.05, 1.35);
  ebody.position.set(0, 1.9, 0);
  elephant.add(ebody);
  const ehead = new THREE.Mesh(new THREE.SphereGeometry(0.72, 14, 12), grey);
  ehead.position.set(0, 2.35, 1.25);
  elephant.add(ehead);
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 10), greyDark);
    ear.position.set(s * 0.6, 2.4, 1.15);
    ear.scale.set(0.35, 1.0, 0.85);
    elephant.add(ear);
    const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.7, 8), m(0xf0e8d0));
    tusk.position.set(s * 0.26, 2.0, 1.75);
    tusk.rotation.x = 2.6;
    elephant.add(tusk);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), dark);
    eye.position.set(s * 0.26, 2.62, 1.85);
    elephant.add(eye);
  });
  // the trunk, in three parts so it curls forward and down
  const trunk1 = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.16, 0.8, 10), grey);
  trunk1.position.set(0, 1.95, 1.72);
  trunk1.rotation.x = 0.35;
  elephant.add(trunk1);
  const trunk2 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.8, 10), grey);
  trunk2.position.set(0, 1.35, 1.95);
  trunk2.rotation.x = -0.12;
  elephant.add(trunk2);
  const trunk3 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.7, 10), grey);
  trunk3.position.set(0, 0.8, 2.02);
  trunk3.rotation.x = -0.5;
  elephant.add(trunk3);
  [[-0.62, -0.85], [-0.62, 0.85], [0.62, -0.85], [0.62, 0.85]].forEach(([x, z]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 1.0, 10), grey);
    leg.position.set(x, 0.5, z);
    elephant.add(leg);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.16, 10), greyDark);
    foot.position.set(x, 0.08, z);
    elephant.add(foot);
  });
  const etail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.03, 0.9, 6), greyDark);
  etail.position.set(0, 1.7, -1.5);
  etail.rotation.x = -0.35;
  elephant.add(etail);
  elephant.position.set(0, 0, -8.2);
  elephant.rotation.y = Math.PI * 0.06;
  scene.add(elephant);

  // ---- the giraffe: tall enough that the rail does not hide it
  const giraffe = new THREE.Group();
  const coat = m(0xd8b070);
  const spot = m(0x8a5a2a);
  const gbody = new THREE.Mesh(new THREE.SphereGeometry(0.85, 14, 10), coat);
  gbody.scale.set(0.8, 1.0, 1.3);
  gbody.position.set(0, 2.6, 0);
  giraffe.add(gbody);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 2.2, 10), coat);
  neck.position.set(0, 4.1, 0.7);
  neck.rotation.x = -0.22;
  giraffe.add(neck);
  const ghead = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), coat);
  ghead.scale.set(0.85, 0.9, 1.35);
  ghead.position.set(0, 5.2, 1.0);
  giraffe.add(ghead);
  [-1, 1].forEach((s) => {
    const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.28, 6), spot);
    horn.position.set(s * 0.14, 5.5, 0.95);
    giraffe.add(horn);
    const hornTip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), m(0x4a3a2a));
    hornTip.position.set(s * 0.14, 5.66, 0.95);
    giraffe.add(hornTip);
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), coat);
    ear.position.set(s * 0.3, 5.28, 0.9);
    ear.scale.set(1, 1, 0.5);
    giraffe.add(ear);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), dark);
    eye.position.set(s * 0.2, 5.24, 1.24);
    giraffe.add(eye);
  });
  // the patches sit on the body's own ellipsoid and on the neck's axis, so none of them float
  const patch = (x, y, z, r = 0.13) => {
    const q = new THREE.Mesh(new THREE.SphereGeometry(r, 7, 6), spot);
    q.position.set(x, y, z);
    q.scale.set(1, 1, 0.55);
    giraffe.add(q);
  };
  for (let i = 0; i < 20; i++) {
    const th = Math.random() * Math.PI * 2;
    const ph = 0.55 + Math.random() * 2.0;
    const sx = 0.68 * Math.sin(ph) * Math.cos(th);
    const sz = 1.1 * Math.sin(ph) * Math.sin(th);
    const sy = 0.85 * Math.cos(ph);
    patch(sx * 0.95, 2.6 + sy * 0.95, sz * 0.95, 0.12 + Math.random() * 0.05);
  }
  // the neck runs from (0,3.03,0.46) to (0,5.17,0.94); patches ride its surface
  for (let i = 0; i < 7; i++) {
    const t = 0.15 + (i / 6) * 0.7;
    const y = 3.03 + (5.17 - 3.03) * t;
    const z = 0.46 + (0.94 - 0.46) * t;
    const a = i * 2.1;
    patch(Math.cos(a) * 0.26, y, z + Math.sin(a) * 0.26, 0.1);
  }
  [[-0.38, -0.7], [-0.38, 0.7], [0.38, -0.7], [0.38, 0.7]].forEach(([x, z]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 1.9, 8), coat);
    leg.position.set(x, 0.95, z);
    giraffe.add(leg);
    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.14, 8), m(0x4a3a2a));
    hoof.position.set(x, 0.07, z);
    giraffe.add(hoof);
  });
  const gtail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.02, 0.9, 6), coat);
  gtail.position.set(0, 2.3, -1.15);
  gtail.rotation.x = 0.4;
  giraffe.add(gtail);
  giraffe.position.set(2.9, 0, -5.0);
  giraffe.rotation.y = -0.5;
  scene.add(giraffe);

  // ---- a feeding stand by the giraffe rail: hay rack, trough, a keeper's post
  const hayMat = m(0xd8c060);
  box(3.0, 0.45, -0.2, 1.5, 0.9, 0.7, rail);
  box(3.0, 0.95, -0.2, 1.6, 0.14, 0.8, m(0xb08a5a));
  for (let i = 0; i < 8; i++) {
    const straw = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.55, 5), hayMat);
    straw.position.set(2.4 + Math.random() * 1.2, 1.15, -0.5 + Math.random() * 0.6);
    straw.rotation.z = (Math.random() - 0.5) * 0.9;
    straw.rotation.x = (Math.random() - 0.5) * 0.9;
    scene.add(straw);
  }
  // the feeding board: a framed sign on two posts, so it does not read as a card in the air
  [1.55, 2.45].forEach((x) => cyl(x, 1.25, -0.3, 0.06, 0.06, 2.5, rail, 6));
  box(2.0, 2.15, -0.3, 1.15, 0.72, 0.1, rail);
  box(2.0, 2.15, -0.24, 0.98, 0.55, 0.05, m(0xe8e0c8));
  box(2.0, 2.2, -0.21, 0.72, 0.1, 0.02, m(0x6a8a44));
  box(2.0, 2.02, -0.21, 0.5, 0.06, 0.02, m(0x6a8a44));

  // ---- trees: an acacia canopy over the elephant yard, a few palms along the path
  const acacia = (x, z, s) => {
    cyl(x, 1.6 * s, z, 0.16 * s, 0.24 * s, 3.2 * s, m(0x6a5038), 8);
    [[0, 0, 0, 2.0], [-1.0, 0.4, 0.5, 1.3], [1.0, 0.3, -0.4, 1.4], [0.3, 0.6, -1.0, 1.1]].forEach(([dx, dy, dz, r]) => {
      const c = new THREE.Mesh(new THREE.SphereGeometry(r * s, 12, 8), leaf);
      c.position.set(x + dx * s, 3.4 * s + dy * s, z + dz * s);
      c.scale.y = 0.55;
      scene.add(c);
    });
  };
  acacia(-3.6, -8.0, 1.1);
  // a tree line across the back so the elephant is not standing against bare sky
  for (let i = 0; i < 9; i++) {
    const x = -7.4 + i * 1.85;
    const c = new THREE.Mesh(new THREE.SphereGeometry(1.25 + (i % 3) * 0.2, 12, 8), m(0x46703c));
    c.position.set(x, 3.1 + (i % 2) * 0.4, -9.8);
    c.scale.y = 0.85;
    scene.add(c);
    cyl(x, 1.4, -9.8, 0.12, 0.16, 2.8, m(0x5a4a34), 6);
  }
  acacia(4.6, -8.2, 0.9);
  acacia(-6.4, -6.6, 0.8);
  const palm = (x, z, s) => {
    const trunk = cyl(x, 2.2 * s, z, 0.13 * s, 0.2 * s, 4.4 * s, m(0x8a7050), 8);
    trunk.rotation.z = (Math.random() - 0.5) * 0.08;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.28 * s, 2.1 * s, 4), m(0x4a8a48));
      frond.position.set(x + Math.cos(a) * 0.8 * s, 4.3 * s, z + Math.sin(a) * 0.8 * s);
      frond.rotation.z = Math.cos(a) * 0.9;
      frond.rotation.x = -Math.sin(a) * 0.9;
      frond.scale.set(1, 1, 0.35);
      scene.add(frond);
    }
  };
  palm(-7.0, 5.6, 1.0);
  palm(7.0, 5.2, 0.9);
  palm(-7.2, -6.0, 0.85);
  palm(7.0, -7.4, 0.95);

  // ---- benches along the path, and a kiosk by the gate
  const bench = (x, z, ry) => {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.45), rail);
    seat.position.y = 0.48;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.4, 0.08), rail);
    back.position.set(0, 0.75, -0.2);
    g.add(back);
    [-0.6, 0.6].forEach((dx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.4), m(0x5a4a34));
      leg.position.set(dx, 0.24, 0);
      g.add(leg);
    });
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
  };
  bench(-3.2, 2.4, 0.15);
  bench(3.2, 3.6, -0.15);
  bench(-3.4, -5.0, Math.PI / 2);
  bench(3.4, 1.0, -Math.PI / 2);

  // the kiosk: a striped awning and an ice-cream counter
  box(6.0, 0.55, 4.4, 2.0, 1.1, 1.4, m(0xe8dcc0));
  box(6.0, 1.15, 4.4, 2.2, 0.12, 1.6, m(0xb08a5a));
  for (let i = 0; i < 5; i++) {
    box(5.1 + i * 0.45, 2.35, 4.4, 0.44, 0.1, 1.8, i % 2 ? m(0xf0f0e8) : m(0xd85a6a));
  }
  [-1, 1].forEach((s) => cyl(6.0 + s * 0.9, 1.75, 4.4, 0.05, 0.05, 1.2, rail, 6));
  ball(5.5, 1.45, 4.4, 0.2, m(0xf0e0c0));
  ball(6.3, 1.45, 4.4, 0.2, m(0xe8b0c0));

  // ---- the entrance: the standard vestibule, with the sky left open above the gate
  const doorW = 3.0;
  addVestibule(scene, { D, doorW, H: 3.2, floorColor: 0xd8c9a0, cap: false });
  const gz = D / 2 - 0.2;
  // a timber gate frame with a sign board over it, so the way in reads as a gate
  [-1.85, 1.85].forEach((x) => {
    box(x, 1.9, gz, 0.22, 3.8, 0.22, rail);
  });
  box(0, 3.95, gz, 4.1, 0.3, 0.3, rail);
  box(0, 4.45, gz, 2.6, 0.7, 0.14, m(0xe8e0c8));
  box(0, 4.45, gz - 0.09, 2.1, 0.16, 0.03, m(0x6a8a44));
  // shrubs either side hide the vestibule's side walls, which otherwise read as tan stubs
  [-2.65, 2.65].forEach((x) => {
    ball(x, 0.85, gz, 0.85, m(0x4a7a44), 1.1);
    ball(x + 0.1, 1.75, gz, 0.6, m(0x568648), 1.1);
    ball(x - 0.1, 2.45, gz, 0.42, m(0x4a7a44), 1.1);
  });

  // ---- grass tufts and bushes so the lawn is not a flat sheet
  for (let i = 0; i < 70; i++) {
    const x = -W / 2 + 0.7 + Math.random() * (W - 1.4);
    const z = -D / 2 + 0.7 + Math.random() * (D - 1.4);
    if (Math.abs(x) < 2.6 && z > -6.5) continue;
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 4), m(0x7a9a58));
    tuft.position.set(x, 0.14, z);
    scene.add(tuft);
  }
  [[-6.6, 2.0], [6.4, 2.6], [-6.8, 7.2], [6.6, 7.6], [-2.6, -9.0], [2.8, -9.2]].forEach(([x, z]) => {
    ball(x, 0.5, z, 0.55, m(0x5a8a4a), 0.8);
    ball(x + 0.4, 0.38, z + 0.3, 0.35, m(0x4a7a44), 0.8);
  });

  const hotspot = new THREE.Group();
  hotspot.position.set(3.0, 0, 0.6);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.0, 1.25, 26),
    new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.4, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.05;
  hotspot.add(ring);
  // the ring read as a pale stain on the floor, not as light: keep the hotspot for gameplay,
  // never draw it
  hotspot.visible = false;
  scene.add(hotspot);

  let t = 0;
  const update = (dt) => {
    t += dt;
    // the elephant sways its trunk, the giraffe turns its head, the lion flicks its tail
    trunk2.rotation.z = Math.sin(t * 0.9) * 0.16;
    trunk3.rotation.z = Math.sin(t * 0.9 + 0.6) * 0.22;
    ghead.rotation.y = Math.sin(t * 0.35) * 0.35;
    ltail.rotation.z = 0.9 + Math.sin(t * 1.4) * 0.12;
    ring.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05);
  };

  return {
    scene,
    bounds: { minX: -W / 2 + 1.0, maxX: W / 2 - 1.0, minZ: -D / 2 + 1.6, maxZ: D / 2 - 1.2 },
    camDist: 9,
    hotspot: { x: 3.0, z: 0.9, r: 1.8 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
