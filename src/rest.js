import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- مطعم إيمي
// The restaurant: tables in white cloths with candles, a service counter with a pass, a bar with
// stools, a chalkboard of the day's dishes, plants, and warm pendants over every table.

const W = 24;
const D = 20;
const H = 5.6;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...extra });
}

export function buildRest(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2e2418);
  scene.fog = new THREE.Fog(0x2e2418, 30, 54);

  scene.add(new THREE.AmbientLight(0xfff2dc, 1.0));
  scene.add(new THREE.HemisphereLight(0xffeed2, 0x6a5a44, 0.6));
  const warm = new THREE.DirectionalLight(0xffdcac, 0.55);
  warm.position.set(-8, 9, 8);
  scene.add(warm);

  const wood = m(0x7a5638);
  const darkWood = m(0x50361f);
  const cloth = m(0xf0e8d4);
  const brass = m(0xb08a3a, { metalness: 0.6, roughness: 0.4 });
  const dark = m(0x2e2a26);
  const tile = m(0xb8a888);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  // ---- floor: big warm tiles with a runner of boards down the middle
  box(0, -0.1, 0, W, 0.2, D, tile);
  // grout lines both ways so the floor reads as stone, not a void
  const grout = m(0x9c8c6c);
  for (let i = 0; i <= 8; i++) box(-W / 2 + i * 3.0, 0.006, 0, 0.06, 0.012, D, grout);
  for (let j = 0; j <= 7; j++) box(0, 0.006, -D / 2 + j * 3.0, W, 0.012, 0.06, grout);
  // a red rug down the middle, from the door to the counter
  box(0, 0.012, 2.6, 2.6, 0.02, 8.4, m(0x8a4038));
  box(0, 0.014, 2.6, 2.2, 0.02, 8.0, m(0x9a5040));

  // ---- walls
  box(0, H / 2, -D / 2, W, H, 0.4, m(0xa87a5a));
  box(-W / 2, H / 2, 0, 0.4, H, D, m(0xb08a68));
  box(W / 2, H / 2, 0, 0.4, H, D, m(0xb08a68));
  const doorW = 3.4;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.4, m(0xb08a68));
  });
  box(0, H - 0.5, D / 2, doorW, 1.0, 0.4, m(0xb08a68));
  box(0, H, 0, W, 0.3, D, m(0x9a8064));
  // ceiling downlights over the aisle
  [[-5, -5], [0, -5], [5, -5], [-5, 3], [0, 3], [5, 3]].forEach(([x, z]) => {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 14), m(0xf4ead2, { emissive: 0xffe6bc, emissiveIntensity: 0.7 }));
    d.position.set(x, H - 0.18, z);
    scene.add(d);
  });
  // wainscot round the room
  [0, Math.PI].forEach(() => {});
  box(-W / 2 + 0.22, 0.6, 0, 0.06, 1.2, D, darkWood);
  box(W / 2 - 0.22, 0.6, 0, 0.06, 1.2, D, darkWood);

  // ---- the service counter along the back wall, with a pass and a shelf of plates
  box(-3.0, 0.55, -D / 2 + 1.4, 10.0, 1.1, 1.2, darkWood);
  box(-3.0, 1.16, -D / 2 + 1.4, 10.3, 0.1, 1.4, m(0xd8cbb0));
  // the pass: a lit shelf under a heat lamp
  box(-3.0, 1.9, -D / 2 + 0.7, 5.0, 0.1, 0.8, m(0x9aa0a6, { metalness: 0.5 }));
  [-4.6, -3.0, -1.4].forEach((x) => {
    box(x, 2.1, -D / 2 + 0.7, 0.5, 0.06, 0.06, brass);
    const lamp2 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd8a0 }));
    lamp2.position.set(x, 2.0, -D / 2 + 0.7);
    scene.add(lamp2);
  });
  // plates and bowls on the pass
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.05, 12), cloth);
    p.position.set(-4.8 + i * 1.2, 1.98, -D / 2 + 0.7);
    scene.add(p);
  }
  // the shelf of plates and glasses behind
  for (let s = 0; s < 3; s++) {
    box(-3.0, 2.4 + s * 0.55, -D / 2 + 0.35, 5.2, 0.08, 0.5, wood);
    for (let i = 0; i < 10; i++) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.06, 10), cloth);
      p.position.set(-5.2 + i * 0.48, 2.48 + s * 0.55, -D / 2 + 0.35);
      scene.add(p);
    }
  }
  // the chalkboard of the day
  box(4.2, 3.0, -D / 2 + 0.25, 3.4, 2.0, 0.12, darkWood);
  box(4.2, 3.0, -D / 2 + 0.33, 3.0, 1.7, 0.06, new THREE.MeshBasicMaterial({ color: 0x1c2824 }));
  for (let i = 0; i < 5; i++) {
    box(4.2, 3.55 - i * 0.3, -D / 2 + 0.38, 2.0, 0.07, 0.02, new THREE.MeshBasicMaterial({ color: 0xe8e2cc }));
  }

  // ---- the bar down the right wall, with stools
  box(W / 2 - 1.5, 0.6, 0.5, 1.3, 1.2, 8.0, darkWood);
  box(W / 2 - 1.5, 1.24, 0.5, 1.6, 0.1, 8.2, m(0xc8b79a));
  box(W / 2 - 0.5, 1.6, 0.5, 0.1, 0.6, 8.0, wood);
  for (let i = 0; i < 6; i++) {
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.09, 12), m(0x8a3a3a));
    st.position.set(W / 2 - 2.6, 0.7, -2.6 + i * 1.2);
    scene.add(st);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.7, 8), dark);
    post.position.set(W / 2 - 2.6, 0.35, -2.6 + i * 1.2);
    scene.add(post);
  }
  // bottles on the back bar
  for (let i = 0; i < 9; i++) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.34, 8), m([0x3a6a3a, 0x7a4a2a, 0x9a9a4a][i % 3]));
    b.position.set(W / 2 - 0.75, 1.42, -2.8 + i * 0.7);
    scene.add(b);
  }

  // ---- tables in cloths, with candles and chairs
  const chair = (x, z, rot) => {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.07, 0.44), darkWood);
    seat.position.y = 0.45;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.1, 0.06), darkWood);
    back.position.set(0, 0.88, -0.2);
    g.add(back);
    for (let i = 0; i < 3; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.05), darkWood);
      sp.position.set(-0.16 + i * 0.16, 0.66, -0.2);
      g.add(sp);
    }
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.45, 6), dark);
      leg.position.set(i < 2 ? -0.17 : 0.17, 0.22, i % 2 ? -0.17 : 0.17);
      g.add(leg);
    }
    g.position.set(x, 0, z);
    g.rotation.y = rot;
    scene.add(g);
  };
  const table = (x, z, seats = 2) => {
    // the cloth falls over the table top
    box(x, 0.72, z, 1.3, 0.06, 1.3, cloth);
    box(x, 0.58, z, 1.0, 0.24, 1.0, m(0xe2d6bc));
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.46, 8), dark);
    leg.position.set(x, 0.23, z);
    scene.add(leg);
    [[-0.34, -0.34], [0.34, -0.34], [-0.34, 0.34], [0.34, 0.34]].forEach(([dx, dz]) => {
      const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.46, 6), dark);
      fl.position.set(x + dx, 0.23, z + dz);
      scene.add(fl);
    });
    // a candle and two settings
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.18, 8), cloth);
    candle.position.set(x, 0.84, z);
    scene.add(candle);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd08a }));
    flame.position.set(x, 0.95, z);
    scene.add(flame);
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.13, 0.03, 12), m(0xe8e4d8));
    pl.position.set(x - 0.36, 0.77, z + 0.2);
    scene.add(pl);
    const pl2 = pl.clone();
    pl2.position.set(x + 0.36, 0.77, z - 0.2);
    scene.add(pl2);
    if (seats >= 2) {
      chair(x, z + 0.85, Math.PI);
      chair(x, z - 0.85, 0);
    }
    if (seats >= 4) {
      chair(x - 0.85, z, Math.PI / 2);
      chair(x + 0.85, z, -Math.PI / 2);
    }
  };
  table(-7.6, -4.2, 4);
  table(-7.6, 0.4, 2);
  table(-7.6, 5.4, 2);
  table(-4.4, -6.4, 2);
  table(-4.4, -1.2, 4);
  table(-4.4, 3.6, 2);
  table(-1.6, -6.2, 2);
  table(-1.6, -1.4, 4);
  table(1.0, 6.2, 2);
  table(-2.5, 2.4, 2);
  table(2.5, 2.4, 2);
  table(-4.4, 7.2, 2);
  table(4.0, 7.4, 2);
  table(4.4, -5.0, 2);
  table(4.4, 1.0, 4);
  table(4.4, 6.0, 2);

  // a jug of flowers on the table by the door
  const jug = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.34, 10), m(0xdfd8c8));
  jug.position.set(1.0, 0.92, 6.2);
  scene.add(jug);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 4), m(0x4a7a4a));
    stem.position.set(1.0 + Math.sin(a) * 0.05, 1.2, 6.2 + Math.cos(a) * 0.05);
    stem.rotation.z = Math.sin(a) * 0.3;
    scene.add(stem);
    const bud = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), m(0xc85a5a));
    bud.position.set(1.0 + Math.sin(a) * 0.1, 1.36, 6.2 + Math.cos(a) * 0.1);
    scene.add(bud);
  }

  // ---- pendants over the tables, each with its own warm light
  const pend = (x, z, y = H - 1.5, lit = true) => {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.4, 4), dark);
    cord.position.set(x, H - 0.7, z);
    scene.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.26, 14, 1, true), brass);
    shade.position.set(x, y, z);
    shade.material.side = THREE.DoubleSide;
    scene.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff0c8 }));
    bulb.position.set(x, y - 0.1, z);
    scene.add(bulb);
    if (lit) {
      const l = new THREE.PointLight(0xffdca8, 0.5, 9, 1.6);
      l.position.set(x, y - 0.2, z);
      scene.add(l);
    }
  };
  [[-7.6, -4.2], [-7.6, 0.4], [-7.6, 5.4], [-4.4, -6.4], [-4.4, -1.2], [-4.4, 3.6], [-1.6, -6.2], [-1.6, -1.4], [1.0, 6.2], [-2.5, 2.4], [2.5, 2.4], [-4.4, 7.2], [4.0, 7.4], [4.4, -5.0], [4.4, 1.0], [4.4, 6.0]].forEach(([x, z], i) => pend(x, z, H - 1.5, i % 2 === 0));
  const fill = new THREE.PointLight(0xffe8c4, 0.55, 24, 1.4);
  fill.position.set(0, 3.6, 3.0);
  scene.add(fill);
  const fill2 = new THREE.PointLight(0xffe8c4, 0.5, 22, 1.4);
  fill2.position.set(0, 3.6, -6.0);
  scene.add(fill2);
  const passLight = new THREE.PointLight(0xffd8a8, 0.6, 12, 1.3);
  passLight.position.set(-3.0, 2.6, -D / 2 + 1.6);
  scene.add(passLight);

  // ---- wall sconces on the long walls
  [[-W / 2 + 0.3, -1.5, 1], [-W / 2 + 0.3, 7.4, 1], [W / 2 - 0.3, 3.0, -1]].forEach(([x, z, s2]) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.06), brass);
    arm.position.set(x + s2 * 0.14, 3.0, z);
    scene.add(arm);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.22, 10, 1, true), brass);
    shade.material.side = THREE.DoubleSide;
    shade.position.set(x + s2 * 0.3, 3.08, z);
    scene.add(shade);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe8bc }));
    glow.position.set(x + s2 * 0.3, 2.98, z);
    scene.add(glow);
  });

  // ---- pictures on the side walls so the long walls are not bare
  const frame = (x, z, rot, w, h) => {
    box(x, 2.9, z, w + 0.16, h + 0.16, 0.08, brass).rotation.y = rot;
    const canvas = box(x + Math.sin(rot) * 0.06, 2.9, z + Math.cos(rot) * 0.06, w, h, 0.04, m(0x6a4a3a));
    canvas.rotation.y = rot;
    const inner = box(x + Math.sin(rot) * 0.09, 2.9, z + Math.cos(rot) * 0.09, w * 0.8, h * 0.8, 0.02, m(0x2e3a34));
    inner.rotation.y = rot;
  };
  frame(-W / 2 + 0.3, -5.0, Math.PI / 2, 2.2, 1.5);
  frame(-W / 2 + 0.3, 4.6, Math.PI / 2, 2.2, 1.5);
  frame(W / 2 - 0.3, 5.6, -Math.PI / 2, 2.0, 1.4);

  // ---- plants by the door, and a host stand
  const plant = (x, z, s = 1) => {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.26 * s, 0.2 * s, 0.44 * s, 12), m(0x8a5a3a));
    pot.position.set(x, 0.22 * s, z);
    scene.add(pot);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.18 * s, 0.8 * s, 6), m(0x3a6a3a));
      leaf.position.set(x + Math.sin(a) * 0.16 * s, 0.8 * s, z + Math.cos(a) * 0.16 * s);
      leaf.rotation.z = Math.sin(a) * 0.45;
      leaf.rotation.x = Math.cos(a) * 0.45;
      scene.add(leaf);
    }
  };
  plant(-W / 2 + 1.4, D / 2 - 1.6, 1.1);
  plant(W / 2 - 1.6, D / 2 - 1.8, 1.0);
  box(-4.6, 0.55, 7.6, 1.2, 1.1, 0.7, darkWood);
  box(-4.6, 1.14, 7.6, 1.3, 0.08, 0.8, m(0xd8cbb0));
  box(-4.6, 1.6, 7.6, 0.5, 0.6, 0.06, cloth);

  addVestibule(scene, { D, doorW, H: 5.2, floorColor: 0x8a6a44 });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -D / 2 + 2.9);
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
    hotspot: { x: 0, z: -D / 2 + 2.9, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
