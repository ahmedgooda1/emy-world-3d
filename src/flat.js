import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ------------------------------------------------------------- شقة أحمد
// Ahmed's flat: a living room with a sofa and a low table, a kitchenette along one wall,
// a window over the street, and a shelf kept for the things he picks up around the world.

const W = 14;
const D = 15;
const H = 3.8;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...extra });
}

export function buildFlat(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2a2220);
  scene.fog = new THREE.Fog(0x2a2220, 26, 46);

  scene.add(new THREE.AmbientLight(0xfff0dc, 1.0));
  scene.add(new THREE.HemisphereLight(0xffeedd, 0x5a4a3c, 0.6));
  const sun = new THREE.DirectionalLight(0xffe0b0, 0.5);
  sun.position.set(7, 9, 6);
  scene.add(sun);
  const lampLight = new THREE.PointLight(0xffdca8, 0.55, 14, 1.3);
  lampLight.position.set(-2.0, 2.4, -D / 2 + 3.0);
  scene.add(lampLight);

  const wall = m(0xe0d6c6);
  const floorMat = m(0x9c7a58);
  const wood = m(0x8a6440);
  const darkWood = m(0x543c26);
  const white = m(0xf0ece2);
  const fabric = m(0x6a7a8a);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  // ---- shell
  box(0, -0.1, 0, W, 0.2, D, floorMat);
  for (let i = 0; i < 11; i++) box(-W / 2 + 0.7 + i * 1.3, 0.005, 0, 0.02, 0.01, D, m(0x8a6440));
  box(0, H / 2, -D / 2, W, H, 0.3, wall);
  box(-W / 2, H / 2, 0, 0.3, H, D, wall);
  box(W / 2, H / 2, 0, 0.3, H, D, wall);
  const doorW = 3.0;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.3, wall);
  });
  box(0, H - 0.4, D / 2, doorW, 0.8, 0.3, wall);
  box(0, H, 0, W, 0.2, D, m(0xefe8dc));
  // skirting
  box(-W / 2 + 0.2, 0.06, 0, 0.05, 0.12, D, white);
  box(0, 0.06, -D / 2 + 0.2, W, 0.12, 0.05, white);

  // ---- the window over the street, back wall left
  const wx = -3.6;
  box(wx, 2.05, -D / 2 + 0.17, 2.8, 1.7, 0.1, m(0x33455c, { emissive: 0x3c5a7a, emissiveIntensity: 0.55 }));
  box(wx, 2.05, -D / 2 + 0.23, 0.07, 1.7, 0.05, white);
  box(wx, 2.05, -D / 2 + 0.23, 2.8, 0.07, 0.05, white);
  box(wx, 1.12, -D / 2 + 0.26, 3.0, 0.1, 0.2, white);
  // curtains
  box(wx - 1.65, 1.9, -D / 2 + 0.34, 0.5, 2.2, 0.12, m(0xc8b49a));
  box(wx + 1.65, 1.9, -D / 2 + 0.34, 0.5, 2.2, 0.12, m(0xc8b49a));

  // ---- the sofa against the left wall, facing the room
  const sx = -3.6;
  const sz = -D / 2 + 1.4;
  box(sx, 0.22, sz, 3.6, 0.44, 1.6, darkWood);
  box(sx, 0.52, sz, 3.4, 0.3, 1.5, fabric);
  box(sx, 0.85, sz - 0.6, 3.4, 0.5, 0.35, fabric); // back
  box(sx - 1.75, 0.72, sz, 0.3, 0.4, 1.5, fabric); // arms
  box(sx + 1.75, 0.72, sz, 0.3, 0.4, 1.5, fabric);
  // cushions
  box(sx - 1.0, 0.78, sz - 0.3, 0.5, 0.34, 0.3, m(0xc08a5a));
  box(sx + 0.9, 0.78, sz - 0.3, 0.5, 0.34, 0.3, m(0x8a5a6a));

  // ---- low table in front of the sofa
  box(-3.4, 0.4, -D / 2 + 3.9, 2.2, 0.08, 1.1, wood);
  [[-0.85, -0.85], [1.25, -0.85], [-0.85, 0.05], [1.25, 0.05]].forEach(([dx, dz]) => {
    box(-3.4 + dx * 0.85, 0.2, -D / 2 + 3.9 + dz, 0.07, 0.4, 0.07, darkWood);
  });
  // a bowl and a book on the table
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.1, 14), m(0xd8c8a8));
  bowl.position.set(-3.8, 0.49, -D / 2 + 3.9);
  scene.add(bowl);
  box(-2.9, 0.45, -D / 2 + 3.8, 0.32, 0.04, 0.24, m(0x8a3a3a));

  // ---- the rug under the table
  box(-3.4, 0.012, -D / 2 + 4.2, 3.6, 0.02, 2.8, m(0x7a6a58));
  box(-3.4, 0.014, -D / 2 + 4.2, 3.2, 0.02, 2.4, m(0x8a7a66));

  // ---- the TV on its low unit, against the right wall
  const tx = W / 2 - 1.0;
  box(tx, 0.32, -2.4, 0.6, 0.64, 2.4, darkWood);
  box(tx - 0.35, 1.5, -2.4, 0.08, 1.0, 1.7, m(0x1a1a1e));
  box(tx - 0.4, 1.5, -2.4, 0.02, 0.9, 1.6, m(0x2a3a4a, { emissive: 0x2a3a5a, emissiveIntensity: 0.4 }));
  // a speaker and a plant on the unit
  box(tx, 0.75, -1.2, 0.3, 0.22, 0.3, m(0x2a2a2e));
  const tp = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.24, 10), m(0xb07050));
  tp.position.set(tx, 0.76, -3.4);
  scene.add(tp);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.36, 5), m(0x4a7a4a));
    leaf.position.set(tx + Math.sin(a) * 0.08, 0.98, -3.4 + Math.cos(a) * 0.08);
    leaf.rotation.z = Math.sin(a) * 0.5;
    scene.add(leaf);
  }

  // ---- the kitchenette along the back wall right: counter, sink, hob, upper cupboards, fridge
  const kx = 3.4;
  box(kx, 0.44, -D / 2 + 1.1, 5.2, 0.88, 1.1, m(0xdcd4c4));
  box(kx, 0.9, -D / 2 + 1.1, 5.3, 0.08, 1.2, m(0x9a9a94));
  // cupboard doors and handles
  for (let i = 0; i < 5; i++) {
    box(kx - 2.0 + i * 1.0, 0.44, -D / 2 + 1.68, 0.94, 0.78, 0.04, m(0xc8c0b0));
    box(kx - 2.0 + i * 1.0, 0.7, -D / 2 + 1.72, 0.3, 0.03, 0.03, m(0x8a8a86));
  }
  // the sink
  box(kx - 1.2, 0.86, -D / 2 + 1.1, 0.7, 0.12, 0.5, m(0xb8b8b4, { metalness: 0.4, roughness: 0.4 }));
  const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.3, 8), m(0xb0b0ac, { metalness: 0.5 }));
  tap.position.set(kx - 1.2, 1.05, -D / 2 + 0.92);
  scene.add(tap);
  // the hob with two rings
  box(kx + 1.0, 0.87, -D / 2 + 1.1, 0.8, 0.04, 0.6, m(0x2a2a2e));
  [-0.2, 0.2].forEach((dx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.02, 6, 16), m(0x4a4a4e));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(kx + 1.0 + dx, 0.9, -D / 2 + 1.1);
    scene.add(ring);
  });
  // upper cupboards
  box(kx, 2.4, -D / 2 + 0.7, 5.2, 0.9, 0.6, m(0xe8e0d0));
  for (let i = 0; i < 5; i++) box(kx - 2.0 + i * 1.0, 2.4, -D / 2 + 1.02, 0.94, 0.82, 0.03, m(0xd8d0c0));
  // the fridge at the end of the run
  box(kx + 2.7, 0.9, -D / 2 + 1.1, 1.0, 1.8, 1.0, m(0xe4e4e0));
  box(kx + 2.7, 1.3, -D / 2 + 1.62, 0.9, 0.03, 0.04, m(0xa0a09c));
  box(kx + 2.7, 0.7, -D / 2 + 1.62, 0.9, 0.03, 0.04, m(0xa0a09c));

  // ---- a dining nook: small round table and two chairs, by the window
  const dtx = -3.4;
  const dtz = 4.4;
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.06, 20), wood);
  top.position.set(dtx, 0.74, dtz);
  scene.add(top);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.74, 10), darkWood);
  post.position.set(dtx, 0.37, dtz);
  scene.add(post);
  const chairAt = (x, z, rot) => {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.06, 0.44), wood);
    seat.position.y = 0.45;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.5, 0.05), wood);
    back.position.set(0, 0.72, -0.2);
    g.add(back);
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.45, 6), darkWood);
      leg.position.set(i < 2 ? -0.17 : 0.17, 0.22, i % 2 ? -0.17 : 0.17);
      g.add(leg);
    }
    g.position.set(x, 0, z);
    g.rotation.y = rot;
    scene.add(g);
  };
  chairAt(dtx, dtz + 0.95, Math.PI);
  chairAt(dtx, dtz - 0.95, 0);
  // a mug and a plate on the table
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.1, 10), m(0xf0ece0));
  mug.position.set(dtx + 0.2, 0.82, dtz + 0.1);
  scene.add(mug);
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.02, 12), m(0xf4f0e6));
  plate.position.set(dtx - 0.2, 0.78, dtz - 0.15);
  scene.add(plate);

  // ---- the shelf for what he collects, on the right wall
  const shx = W / 2 - 0.35;
  for (let s = 0; s < 3; s++) {
    box(shx, 1.6 + s * 0.5, 2.6, 0.35, 0.05, 2.6, wood);
  }
  // a few collectibles: a shell, a small pyramid, a blue bottle, a snow globe
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), m(0xe8d8c0));
  shell.scale.set(1, 0.6, 1);
  shell.position.set(shx, 1.7, 2.0);
  scene.add(shell);
  const pyr = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.16, 4), m(0xd8c070));
  pyr.position.set(shx, 1.72, 2.6);
  scene.add(pyr);
  const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.26, 10), m(0x3a6a9a));
  bottle.position.set(shx, 2.24, 3.2);
  scene.add(bottle);
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), m(0xdfe8f0, { emissive: 0x30405a, emissiveIntensity: 0.4 }));
  globe.position.set(shx, 2.2, 2.1);
  scene.add(globe);

  // ---- a floor lamp by the sofa
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.05, 12), m(0x2a2a2e));
  base.position.set(-1.2, 0.03, -D / 2 + 2.2);
  scene.add(base);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.7, 8), m(0x2a2a2e));
  pole.position.set(-1.2, 0.9, -D / 2 + 2.2);
  scene.add(pole);
  const lshade = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.34, 14, 1, true), m(0xf0e2c4));
  lshade.material.side = THREE.DoubleSide;
  lshade.position.set(-1.2, 1.85, -D / 2 + 2.2);
  scene.add(lshade);
  const lampGlow = new THREE.PointLight(0xffe0b0, 0.6, 10, 1.4);
  lampGlow.position.set(-1.2, 1.7, -D / 2 + 2.2);
  scene.add(lampGlow);

  // ---- a plant in the corner and a couple of boxes still waiting to be unpacked
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.24, 0.5, 12), m(0xa06a48));
  pot.position.set(W / 2 - 1.2, 0.25, -D / 2 + 1.2);
  scene.add(pot);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.9, 6), m(0x3a6a3a));
    leaf.position.set(W / 2 - 1.2 + Math.sin(a) * 0.18, 0.95, -D / 2 + 1.2 + Math.cos(a) * 0.18);
    leaf.rotation.z = Math.sin(a) * 0.45;
    leaf.rotation.x = Math.cos(a) * 0.45;
    scene.add(leaf);
  }
  box(-W / 2 + 1.2, 0.3, 4.4, 0.8, 0.6, 0.7, m(0xb08a5a));
  box(-W / 2 + 1.1, 0.8, 4.5, 0.6, 0.4, 0.5, m(0xa07a4a));

  // ---- the entry: a doormat, a console with a bowl, and a plant
  box(0, 0.008, D / 2 - 1.6, 1.6, 0.016, 0.9, m(0x6a5a48));
  box(1.9, 0.42, D / 2 - 1.2, 1.2, 0.06, 0.45, wood);
  box(1.9, 0.2, D / 2 - 1.2, 1.1, 0.42, 0.4, darkWood);
  const cbowl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.1, 0.12, 12), m(0xc8a878));
  cbowl.position.set(1.9, 0.5, D / 2 - 1.2);
  scene.add(cbowl);
  const epot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.44, 12), m(0xa06a48));
  epot.position.set(-2.4, 0.22, D / 2 - 1.3);
  scene.add(epot);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.8, 6), m(0x3a6a3a));
    leaf.position.set(-2.4 + Math.sin(a) * 0.16, 0.8, D / 2 - 1.3 + Math.cos(a) * 0.16);
    leaf.rotation.z = Math.sin(a) * 0.45;
    leaf.rotation.x = Math.cos(a) * 0.45;
    scene.add(leaf);
  }

  // ---- two pictures so the walls are not blank
  const pic = (x, y, z, rot, w, h, color) => {
    box(x, y, z, w + 0.1, h + 0.1, 0.05, m(0x8a6a44)).rotation.y = rot;
    const inner = box(x + Math.sin(rot) * 0.05, y, z + Math.cos(rot) * 0.05, w, h, 0.03, m(0xe0d8c4));
    inner.rotation.y = rot;
    const blob = new THREE.Mesh(new THREE.CircleGeometry(Math.min(w, h) * 0.22, 14), m(color));
    blob.position.set(x + Math.sin(rot) * 0.07, y + h * 0.12, z + Math.cos(rot) * 0.07);
    blob.rotation.y = rot;
    scene.add(blob);
  };
  pic(W / 2 - 0.18, 2.3, 3.4, -Math.PI / 2, 1.0, 0.8, 0x8a5a4a);
  pic(-W / 2 + 0.18, 2.3, 2.0, Math.PI / 2, 0.9, 0.7, 0x4a6a8a);

  // a runner from the door to the sofa, so the entry half of the floor is not bare
  box(-0.4, 0.012, 4.6, 1.5, 0.02, 3.2, m(0x6a5a48));
  box(-0.4, 0.014, 4.6, 1.2, 0.02, 2.8, m(0x7a6a54));

  addVestibule(scene, { D, doorW, H: 3.6, floorColor: 0x9c7a58 });

  const hotspot = new THREE.Group();
  hotspot.position.set(0.2, 0, -D / 2 + 2.6);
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
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05);
  };

  return {
    scene,
    bounds: { minX: -W / 2 + 0.8, maxX: W / 2 - 0.8, minZ: -D / 2 + 0.8, maxZ: D / 2 - 0.8 },
    camDist: 9,
    hotspot: { x: 0.2, z: -D / 2 + 2.6, r: 1.9 },
    door: { x: 0, z: D / 2 - 1.4, r: 1.6 },
    update,
  };
}
