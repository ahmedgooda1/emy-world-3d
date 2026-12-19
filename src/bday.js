import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// -------------------------------------------------------- عيد ميلاد إيمي
// Emy's birthday: a long table with a cake and candles, wrapped presents, balloons on the
// ceiling, paper garlands, and a few warm lamps.

const W = 13;
const D = 13;
const H = 4.2;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...extra });
}

export function buildBday(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2a2030);
  scene.fog = new THREE.Fog(0x2a2030, 26, 46);

  scene.add(new THREE.AmbientLight(0xffeef4, 1.0));
  scene.add(new THREE.HemisphereLight(0xffe8f0, 0x4a3a44, 0.6));
  const key = new THREE.DirectionalLight(0xffe0c0, 0.5);
  key.position.set(6, 9, 7);
  scene.add(key);

  const wallMat = m(0xe6d6d0);
  const floorMat = m(0x8a6a54);
  const wood = m(0x9a7a52);
  const darkWood = m(0x5a4028);
  const white = m(0xf2ece2);
  const cloth = m(0xf4eae8);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  // ---- shell
  box(0, -0.1, 0, W, 0.2, D, floorMat);
  for (let i = 0; i < 10; i++) box(-W / 2 + 0.65 + i * 1.3, 0.005, 0, 0.02, 0.01, D, m(0x7a5a44));
  box(0, H / 2, -D / 2, W, H, 0.3, wallMat);
  box(-W / 2, H / 2, 0, 0.3, H, D, wallMat);
  box(W / 2, H / 2, 0, 0.3, H, D, wallMat);
  const doorW = 3.0;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.3, wallMat);
  });
  box(0, H - 0.4, D / 2, doorW, 0.8, 0.3, wallMat);
  box(0, H, 0, W, 0.2, D, m(0xf0e8ea));
  box(-W / 2 + 0.2, 0.06, 0, 0.05, 0.12, D, white);
  box(0, 0.06, -D / 2 + 0.2, W, 0.12, 0.05, white);

  // ---- the long party table across the room, with a white cloth
  const tz = -2.4;
  box(0, 0.72, tz, 7.0, 0.08, 1.6, cloth);
  box(0, 0.5, tz, 6.8, 0.44, 1.44, m(0xdcd0cc));
  [[-3.2, -0.6], [3.2, -0.6], [-3.2, 0.6], [3.2, 0.6]].forEach(([dx, dz]) => {
    box(dx, 0.36, tz + dz, 0.09, 0.72, 0.09, darkWood);
  });

  // a coloured runner down the table so the cloth is not one white slab
  box(0, 0.765, tz, 6.8, 0.012, 0.62, m(0xc06a7a));
  box(0, 0.766, tz, 6.6, 0.012, 0.5, m(0xd88a94));

  // ---- the cake in the middle: two tiers, frosting, candles with flames
  const ck = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.56, 0.3, 24), m(0xf0d8c8));
  ck.position.set(0, 0.92, tz);
  scene.add(ck);
  const ck2 = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.26, 24), m(0xf6e2d8));
  ck2.position.set(0, 1.2, tz);
  scene.add(ck2);
  // frosting drips
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const drip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), m(0xfdf0ea));
    drip.position.set(Math.sin(a) * 0.52, 0.84, tz + Math.cos(a) * 0.52);
    scene.add(drip);
  }
  // candles
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const cx = Math.sin(a) * 0.22;
    const cz = tz + Math.cos(a) * 0.22;
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.26, 8), m([0xe8a0a8, 0xa8c8e8, 0xf0e0a0][i % 3]));
    candle.position.set(cx, 1.46, cz);
    scene.add(candle);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffdca0 }));
    flame.position.set(cx, 1.62, cz);
    scene.add(flame);
  }
  const cakeLight = new THREE.PointLight(0xffd0a0, 0.55, 6, 1.4);
  cakeLight.position.set(0, 1.7, tz);
  scene.add(cakeLight);

  // ---- plates, cups and a jug along the table
  for (let i = 0; i < 6; i++) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.03, 14), m(0xf8f4ec));
    p.position.set(-2.9 + i * 1.15, 0.78, tz + 0.5);
    scene.add(p);
    const p2 = p.clone();
    p2.position.set(-2.9 + i * 1.15, 0.78, tz - 0.5);
    scene.add(p2);
  }
  const jug = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.34, 12), m(0xd8e0e8));
  jug.position.set(1.9, 0.93, tz - 0.4);
  scene.add(jug);

  // ---- chairs down both sides of the table
  const chair = (x, z, rot) => {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.46), wood);
    seat.position.y = 0.45;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.05), wood);
    back.position.set(0, 0.73, -0.2);
    g.add(back);
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.45, 6), darkWood);
      leg.position.set(i < 2 ? -0.18 : 0.18, 0.22, i % 2 ? -0.18 : 0.18);
      g.add(leg);
    }
    g.position.set(x, 0, z);
    g.rotation.y = rot;
    scene.add(g);
  };
  for (let i = 0; i < 4; i++) {
    chair(-2.6 + i * 1.7, tz + 1.15, Math.PI);
    chair(-2.6 + i * 1.7, tz - 1.15, 0);
  }

  // ---- presents stacked at the end of the table
  const present = (x, y, z, w, h, d, color, ribbon) => {
    box(x, y, z, w, h, d, m(color));
    box(x, y, z, w + 0.02, 0.06, 0.12, m(ribbon));
    box(x, y, z, 0.12, 0.06, d + 0.02, m(ribbon));
  };
  present(-4.6, 0.2, -0.4, 0.7, 0.4, 0.6, 0xc85a6a, 0xf0e0a0);
  present(-4.5, 0.62, -0.4, 0.5, 0.3, 0.45, 0x6a8ac8, 0xf2ece2);
  present(-3.5, 0.18, 0.2, 0.55, 0.36, 0.5, 0xd8b060, 0xc85a6a);
  present(4.6, 0.22, -0.2, 0.65, 0.44, 0.55, 0x7ac0a0, 0xf0e0a0);

  // ---- balloons on the ceiling
  const balloon = (x, y, z, color, s = 1) => {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.3 * s, 14, 12), m(color, { roughness: 0.4 }));
    b.position.set(x, y, z);
    scene.add(b);
    const knot = new THREE.Mesh(new THREE.ConeGeometry(0.05 * s, 0.1 * s, 6), m(color));
    knot.position.set(x, y - 0.32 * s, z);
    knot.rotation.x = Math.PI;
    scene.add(knot);
    const string = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.1, 4), m(0xd8d0c8));
    string.position.set(x, y - 0.9 * s, z);
    scene.add(string);
  };
  balloon(-4.4, 3.4, -4.2, 0xd85a6a, 1.1);
  balloon(-2.6, 3.6, -4.6, 0xf0c850, 1.0);
  balloon(-0.6, 3.3, -4.4, 0x6a9ad8, 1.15);
  balloon(1.4, 3.6, -4.6, 0xd87ab0, 1.0);
  balloon(3.4, 3.35, -4.2, 0x7ac0a0, 1.1);
  balloon(-5.0, 3.5, 1.4, 0xf0c850, 1.0);
  balloon(5.0, 3.4, 1.2, 0xd85a6a, 1.05);

  // ---- paper garlands across the ceiling
  const garland = (z, y) => {
    for (let i = 0; i < 26; i++) {
      const t = i / 25;
      const x = -W / 2 + 0.6 + t * (W - 1.2);
      const sag = Math.sin(t * Math.PI) * 0.5;
      const tri = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.26, 3), m([0xd85a6a, 0xf0c850, 0x6a9ad8, 0x7ac0a0][i % 4]));
      tri.position.set(x, y - sag, z);
      tri.rotation.x = Math.PI;
      scene.add(tri);
    }
  };
  garland(-4.6, H - 0.3);
  garland(0.6, H - 0.35);

  // ---- a sideboard against the left wall with a fruit bowl and a drinks tray
  box(-W / 2 + 0.9, 0.45, 3.0, 1.0, 0.9, 2.2, darkWood);
  box(-W / 2 + 0.9, 0.92, 3.0, 1.1, 0.06, 2.3, wood);
  const fb = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.18, 0.16, 14), m(0xd8c8a8));
  fb.position.set(-W / 2 + 0.9, 1.02, 3.0);
  scene.add(fb);
  [[-0.1, 0.05], [0.1, -0.05], [0.02, 0.12]].forEach(([dx, dz], i) => {
    const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), m([0xd85a4a, 0xe0b040, 0x8ac060][i]));
    fruit.position.set(-W / 2 + 0.9 + dx, 1.14, 3.0 + dz);
    scene.add(fruit);
  });

  // ---- the table of drinks at the right wall
  box(W / 2 - 1.0, 0.5, 2.6, 1.0, 1.0, 2.0, darkWood);
  box(W / 2 - 1.0, 1.03, 2.6, 1.1, 0.06, 2.1, wood);
  for (let i = 0; i < 5; i++) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.16, 10), m(0xd8e0e8));
    cup.position.set(W / 2 - 1.2 + (i % 2) * 0.4, 1.14, 1.9 + Math.floor(i / 2) * 0.5);
    scene.add(cup);
  }

  // ---- lamps: two pendants over the table, plus fill
  [[-2.2, tz], [2.2, tz]].forEach(([x, z]) => {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.6, 4), m(0x3a2a2a));
    cord.position.set(x, H - 0.8, z);
    scene.add(cord);
    const shade = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), m(0xf4e6d0, { emissive: 0xffe0b0, emissiveIntensity: 0.35 }));
    shade.position.set(x, H - 1.45, z);
    scene.add(shade);
    const l = new THREE.PointLight(0xffe0b8, 0.55, 10, 1.4);
    l.position.set(x, H - 1.7, z);
    scene.add(l);
  });
  const fill = new THREE.PointLight(0xffe8d8, 0.5, 22, 1.4);
  fill.position.set(0, 3.2, 3.4);
  scene.add(fill);

  addVestibule(scene, { D, doorW, H: 4.0, floorColor: 0x8a6a54 });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, tz + 2.6);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.1, 1.4, 26),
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
  const flames = [];
  scene.traverse((o) => {
    if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === 0xffdca0) flames.push(o);
  });
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05);
    flames.forEach((f, i) => {
      f.scale.setScalar(1 + Math.sin(t * 7 + i) * 0.12);
    });
  };

  return {
    scene,
    bounds: { minX: -W / 2 + 0.8, maxX: W / 2 - 0.8, minZ: -D / 2 + 0.8, maxZ: D / 2 - 0.8 },
    camDist: 8.5,
    hotspot: { x: 0, z: tz + 2.6, r: 1.8 },
    door: { x: 0, z: D / 2 - 1.4, r: 1.6 },
    update,
  };
}
