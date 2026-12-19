import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- كافيه إيمي
// A corner cafe: a wooden counter with the espresso machine and a pastry case, a chalkboard menu
// over it, a banquette down one wall, round tables and bentwood chairs, pendant lamps, plants and
// a bookshelf. Warm, small, and lit for the evening.

const W = 20;
const D = 18;
const H = 5.2;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...extra });
}

export function buildCafe(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2a2018);
  scene.fog = new THREE.Fog(0x2a2018, 26, 46);

  scene.add(new THREE.AmbientLight(0xfff0d8, 1.0));
  scene.add(new THREE.HemisphereLight(0xffe8c8, 0x6a5a44, 0.6));
  const warm = new THREE.DirectionalLight(0xffdca8, 0.5);
  warm.position.set(-6, 8, 6);
  scene.add(warm);

  const wood = m(0x8a6242);
  const darkWood = m(0x5c3f2a);
  const cream = m(0xe8dcc4);
  const brick = m(0x9a6a52);
  const dark = m(0x2e2a26);
  const brass = m(0xb08a3a, { metalness: 0.6, roughness: 0.4 });

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  // ---- floor: boards, and the walls in warm plaster
  box(0, -0.1, 0, W, 0.2, D, m(0x7a5a3e));
  for (let i = 0; i < 12; i++) {
    box(-W / 2 + 0.9 + i * 1.62, 0.005, 0, 1.5, 0.01, D, m(i % 2 ? 0x84613f : 0x7a5a3e));
  }
  box(0, H / 2, -D / 2, W, H, 0.4, brick);
  box(-W / 2, H / 2, 0, 0.4, H, D, m(0xa8795c));
  box(W / 2, H / 2, 0, 0.4, H, D, m(0xa8795c));
  const doorW = 3.2;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.4, m(0xa8795c));
  });
  box(0, H - 0.45, D / 2, doorW, 0.9, 0.4, m(0xa8795c));
  box(0, H, 0, W, 0.3, D, m(0x8a6a4c));
  // a ceiling rose of downlights, so the room is warm all over and not just under the pendants
  for (let i = 0; i < 6; i++) {
    const l = new THREE.Mesh(new THREE.CircleGeometry(0.22, 12), new THREE.MeshBasicMaterial({ color: 0xffeccc }));
    l.rotation.x = Math.PI / 2;
    l.position.set(-7 + (i % 3) * 6.5, H - 0.16, i < 3 ? -2.4 : 3.2);
    scene.add(l);
  }

  // ---- the counter along the back wall
  box(-2.0, 0.55, -D / 2 + 1.2, 8.6, 1.1, 1.1, darkWood);
  box(-2.0, 1.16, -D / 2 + 1.2, 8.9, 0.1, 1.3, m(0xc8b79a));
  // the counter front panel with a slat pattern
  for (let i = 0; i < 9; i++) {
    box(-6.0 + i * 0.95, 0.55, -D / 2 + 1.76, 0.8, 0.9, 0.06, m(0x6a4a30));
  }
  // the espresso machine
  box(-4.6, 1.55, -D / 2 + 1.1, 1.5, 0.8, 0.8, m(0x9aa0a6, { metalness: 0.6, roughness: 0.35 }));
  box(-4.6, 1.98, -D / 2 + 1.1, 1.3, 0.12, 0.7, brass);
  [-0.4, 0.4].forEach((dx) => {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.16, 10), dark);
    port.position.set(-4.6 + dx, 1.35, -D / 2 + 1.45);
    scene.add(port);
  });
  // the pastry case with cakes on the counter
  box(-1.2, 1.6, -D / 2 + 1.15, 2.4, 0.85, 0.85, new THREE.MeshStandardMaterial({ color: 0xdfe8ea, transparent: true, opacity: 0.35, roughness: 0.1 }));
  box(-1.2, 1.2, -D / 2 + 1.15, 2.4, 0.1, 0.85, cream);
  for (let i = 0; i < 4; i++) {
    const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 10), m([0xd8a86a, 0xb04a3a, 0xe8d8b8, 0x8a5a3a][i]));
    cake.position.set(-2.1 + i * 0.6, 1.3, -D / 2 + 1.15);
    scene.add(cake);
  }
  // cups on the counter, and the grinder
  for (let i = 0; i < 5; i++) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.12, 8), cream);
    cup.position.set(0.2 + i * 0.22, 1.27, -D / 2 + 1.0);
    scene.add(cup);
  }
  box(1.6, 1.55, -D / 2 + 1.1, 0.4, 0.8, 0.4, dark);
  box(1.6, 2.0, -D / 2 + 1.1, 0.3, 0.2, 0.3, brass);

  // ---- the chalkboard menu above the counter
  box(-2.0, 3.2, -D / 2 + 0.22, 4.6, 1.9, 0.12, darkWood);
  box(-2.0, 3.2, -D / 2 + 0.3, 4.2, 1.6, 0.06, new THREE.MeshBasicMaterial({ color: 0x1e2a26 }));
  for (let i = 0; i < 5; i++) {
    box(-3.6, 3.75 - i * 0.28, -D / 2 + 0.35, 2.4, 0.07, 0.02, new THREE.MeshBasicMaterial({ color: 0xe8e2cc }));
    box(-0.6, 3.75 - i * 0.28, -D / 2 + 0.35, 0.5, 0.07, 0.02, new THREE.MeshBasicMaterial({ color: 0xd8b84a }));
  }
  box(-2.0, 4.25, -D / 2 + 0.35, 1.8, 0.14, 0.02, new THREE.MeshBasicMaterial({ color: 0xe8e2cc }));

  // ---- the banquette down the right wall
  box(W / 2 - 0.9, 0.42, -1.0, 0.9, 0.6, 9.0, m(0x8a3a3a));
  box(W / 2 - 0.35, 0.9, -1.0, 0.2, 1.0, 9.0, m(0x7a3232));
  for (let i = 0; i < 5; i++) {
    box(W / 2 - 0.9, 0.75, -4.6 + i * 1.8, 0.7, 0.24, 0.7, m(0xc89a6a));
  }
  // small tables in front of the banquette
  [-3.6, -0.6, 2.4].forEach((z) => {
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 16), wood);
    top.position.set(W / 2 - 2.4, 0.72, z);
    scene.add(top);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.7, 8), dark);
    post.position.set(W / 2 - 2.4, 0.36, z);
    scene.add(post);
  });

  // ---- round tables with bentwood chairs across the room
  const chair = (x, z, rot) => {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.08, 12), wood);
    seat.position.y = 0.45;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.42, 0.06), wood);
    back.position.set(0, 0.72, -0.24);
    g.add(back);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.45, 6), dark);
      leg.position.set(Math.sin(a) * 0.2, 0.22, Math.cos(a) * 0.2);
      g.add(leg);
    }
    g.position.set(x, 0, z);
    g.rotation.y = rot;
    scene.add(g);
    return g;
  };
  const table = (x, z) => {
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.08, 18), m(0xd8c8a8));
    top.position.set(x, 0.74, z);
    scene.add(top);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.72, 8), dark);
    post.position.set(x, 0.37, z);
    scene.add(post);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.05, 12), dark);
    base.position.set(x, 0.03, z);
    scene.add(base);
    // a cup and a little vase on the table
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.1, 8), cream);
    cup.position.set(x + 0.2, 0.83, z + 0.1);
    scene.add(cup);
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.2, 8), brass);
    vase.position.set(x - 0.15, 0.88, z - 0.1);
    scene.add(vase);
  };
  table(-5.6, 1.2);
  chair(-6.4, 0.2, 0.4);
  chair(-4.8, 2.2, Math.PI + 0.3);
  table(-2.2, 3.6);
  chair(-2.9, 2.7, 0.2);
  chair(-1.4, 4.6, Math.PI);
  table(1.6, 1.4);
  chair(0.8, 0.5, 0.6);
  chair(2.4, 2.4, Math.PI - 0.4);
  table(-6.4, 5.8);
  chair(-6.2, 6.9, Math.PI);
  chair(-5.2, 5.0, 0.9);

  // the front half near the door: two more tables, a rug and a floor lamp
  box(1.6, 0.01, 6.2, 7.4, 0.02, 4.4, m(0x7a3a3a));
  table(3.4, 5.6);
  chair(2.4, 5.0, 0.5);
  chair(4.3, 6.4, Math.PI - 0.3);
  table(-1.4, 6.6);
  chair(-1.0, 7.6, Math.PI);
  chair(-2.4, 6.2, 0.8);
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 1.7, 8), brass);
  stand.position.set(5.8, 0.85, 7.6);
  scene.add(stand);
  const lshade = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.3, 12, 1, true), brass);
  lshade.position.set(5.8, 1.85, 7.6);
  lshade.material.side = THREE.DoubleSide;
  scene.add(lshade);
  const llamp = new THREE.PointLight(0xffdca8, 0.5, 9, 1.6);
  llamp.position.set(5.8, 1.8, 7.6);
  scene.add(llamp);

  // ---- pendant lamps over the tables
  [-5.6, -2.2, 1.6, 5.0].forEach((x, i) => {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.6, 4), dark);
    cord.position.set(x, H - 0.8, i % 2 ? 3.4 : 1.2);
    scene.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.34, 14, 1, true), brass);
    shade.position.set(x, H - 1.6, i % 2 ? 3.4 : 1.2);
    shade.material.side = THREE.DoubleSide;
    scene.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0c8 }));
    bulb.position.set(x, H - 1.72, i % 2 ? 3.4 : 1.2);
    scene.add(bulb);
    const l = new THREE.PointLight(0xffdca8, 0.6, 9, 1.6);
    l.position.set(x, H - 1.8, i % 2 ? 3.4 : 1.2);
    scene.add(l);
  });
  const fill = new THREE.PointLight(0xffe8c0, 0.7, 22, 1.4);
  fill.position.set(0, 3.0, 4.0);
  scene.add(fill);
  const fill2 = new THREE.PointLight(0xffe0b8, 0.6, 20, 1.4);
  fill2.position.set(-3, 3.4, -3.0);
  scene.add(fill2);
  const fill3 = new THREE.PointLight(0xffe0b8, 0.5, 18, 1.4);
  fill3.position.set(7, 2.8, 2.0);
  scene.add(fill3);

  // ---- a bookshelf on the left wall, and plants
  box(-W / 2 + 0.45, 1.5, 1.0, 0.5, 3.0, 3.4, darkWood);
  for (let s = 0; s < 4; s++) {
    box(-W / 2 + 0.45, 0.5 + s * 0.72, 1.0, 0.6, 0.08, 3.2, wood);
    for (let i = 0; i < 9; i++) {
      box(-W / 2 + 0.5, 0.62 + s * 0.72, -0.4 + i * 0.32, 0.28, 0.42, 0.07, m([0x8a3a3a, 0x3a5a7a, 0x4a7a4a, 0xb09a4a, 0x7a4a6a][i % 5]));
    }
  }
  const plant = (x, z, s = 1) => {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * s, 0.18 * s, 0.4 * s, 12), m(0xa86a4a));
    pot.position.set(x, 0.2 * s, z);
    scene.add(pot);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.16 * s, 0.7 * s, 6), m(0x3a6a3a));
      leaf.position.set(x + Math.sin(a) * 0.14 * s, 0.7 * s, z + Math.cos(a) * 0.14 * s);
      leaf.rotation.z = Math.sin(a) * 0.5;
      leaf.rotation.x = Math.cos(a) * 0.5;
      scene.add(leaf);
    }
  };
  plant(-W / 2 + 1.2, 6.6, 1.1);
  plant(W / 2 - 1.4, -7.2, 1.0);
  plant(-8.4, -7.4, 0.9);

  // ---- a window on the left wall, warm street light beyond
  box(-W / 2 + 0.28, 2.4, 6.4, 0.12, 1.8, 3.2, new THREE.MeshBasicMaterial({ color: 0x2a3a4a }));
  box(-W / 2 + 0.22, 2.4, 6.4, 0.1, 0.1, 3.3, cream);
  box(-W / 2 + 0.22, 2.4, 6.4, 0.1, 1.9, 0.08, cream);

  addVestibule(scene, { D, doorW, H: 5.0, floorColor: 0x7a5a3e });

  const hotspot = new THREE.Group();
  hotspot.position.set(-1.2, 0, -D / 2 + 2.8);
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
    camDist: 10,
    hotspot: { x: -1.2, z: -D / 2 + 2.8, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
