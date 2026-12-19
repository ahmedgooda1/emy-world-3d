import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- محطة مصر
// A train shed: a long platform under an arched roof on columns, a train standing at the
// platform (locomotive and two coaches), the departure board and the clock hanging over the
// platform, ticket windows in the back wall and benches facing the track.

const W = 30;
const D = 26;
const H = 11;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...extra });
}

export function buildTrain(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xc8d4dc);
  scene.fog = new THREE.Fog(0xc8d4dc, 70, 130);

  scene.add(new THREE.AmbientLight(0xffffff, 0.95));
  scene.add(new THREE.HemisphereLight(0xe6f0f8, 0x9a9488, 0.85));
  const sun = new THREE.DirectionalLight(0xfff2d8, 0.7);
  sun.position.set(-10, 16, 10);
  scene.add(sun);

  const stone = m(0xa9a49a);
  const pale = m(0xe2ddd0);
  const white = m(0xecebe6);
  const dark = m(0x33363b);
  const red = m(0xa8342e);
  const steel = m(0x8f959c, { metalness: 0.5, roughness: 0.45 });

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  // ---- the platform floor, the track bed and the edge
  box(0, -0.1, 0, W, 0.2, D, stone);
  // the track bed sits a little below the platform, with ballast between the rails
  box(0, -0.16, -9.6, W, 0.2, 6.4, m(0x6b6862));
  for (let i = 0; i < 34; i++) {
    box(-W / 2 + 0.6 + i * 0.88, 0.02, -9.6, 0.3, 0.14, 6.2, m(0x5d5348));
  }
  [-10.9, -8.3].forEach((z) => {
    box(0, 0.14, z, W, 0.14, 0.16, steel);
  });
  // the platform edge, and the yellow safety line along it
  box(0, 0.12, -6.3, W, 0.24, 0.6, pale);
  box(0, 0.03, -6.85, W, 0.02, 0.24, new THREE.MeshBasicMaterial({ color: 0xd8b84a }));
  for (let i = 0; i < 8; i++) {
    box(-12 + i * 3.4, 0.03, -5.2, 1.4, 0.02, 0.14, new THREE.MeshBasicMaterial({ color: 0xd8b84a }));
  }

  // ---- walls: back wall with the ticket windows, side walls, front wall with the door
  box(0, H / 2, -D / 2, W, H, 0.5, pale);
  box(-W / 2, H / 2, 0, 0.5, H, D, pale);
  box(W / 2, H / 2, 0, 0.5, H, D, pale);
  const doorW = 3.6;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.5, pale);
  });
  box(0, H - 0.7, D / 2, doorW, 1.4, 0.5, pale);
  box(0, H, 0, W, 0.3, D, m(0xd8d2c6));

  // ---- the arched roof: ribs across the shed, a skylight strip down the middle, lamps below
  for (let i = 0; i < 7; i++) {
    const z = -11 + i * 3.8;
    // the rib arches across the shed (x), one at each bay down the platform (z)
    const rib = new THREE.Mesh(new THREE.TorusGeometry(9.4, 0.14, 6, 18, Math.PI), steel);
    rib.position.set(0, H - 6.4, z);
    rib.rotation.z = 0;
    rib.scale.set(1, 0.52, 1);
    scene.add(rib);
    // a tie rod across the bottom of each rib
    box(0, H - 5.6, z, 0.1, 0.1, 0.1, steel);
  }
  // the roof deck: two sloping planes meeting at the ridge
  [-1, 1].forEach((s) => {
    const plane = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, 9.4), m(0xc4bfb4));
    plane.position.set(0, H - 2.6, s * 4.4);
    plane.rotation.x = s * 0.3;
    scene.add(plane);
  });
  // the skylight strip along the ridge
  box(0, H - 2.2, 0, W - 2, 0.1, 1.5, new THREE.MeshBasicMaterial({ color: 0xe8f2f8 }));
  // columns down the platform carrying the roof
  // no column on the door axis: a post in the doorway reads as a bar across the exit
  [-12, -6, 6, 12].forEach((x) => {
    [-3.0, 6.6].forEach((z) => {
      box(x, H / 2 - 1.6, z, 0.42, H - 3.2, 0.42, m(0xb8b2a4));
      box(x, H - 3.3, z, 1.1, 0.3, 1.1, m(0x9a9488));
    });
  });
  // hanging lamps under the roof
  [-9, -3, 3, 9].forEach((x) => {
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.4, 12), m(0x9aa0a6));
    shade.position.set(x, 6.6, 1.6);
    scene.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0cf }));
    bulb.position.set(x, 6.36, 1.6);
    scene.add(bulb);
  });
  const lampLight = new THREE.PointLight(0xfff0d2, 0.5, 26, 1.6);
  lampLight.position.set(0, 6.2, 1.6);
  scene.add(lampLight);

  // ---- the train: a locomotive at the right end, two coaches to the left
  const trainZ = -9.5;
  const buildCoach = (cx, len) => {
    // body, roof curve, skirt
    box(cx, 2.6, trainZ, len, 2.4, 2.9, m(0x3f6b52));
    box(cx, 3.9, trainZ, len - 0.2, 0.42, 2.5, m(0xd8d6cc));
    box(cx, 1.35, trainZ, len, 0.3, 2.7, dark);
    // the cream band along the windows, then the windows themselves
    box(cx, 3.05, trainZ + 1.48, len - 0.5, 1.0, 0.06, m(0xe8e4d4));
    const n = Math.floor((len - 1.2) / 0.95);
    for (let i = 0; i < n; i++) {
      const wx = cx - (len - 1.4) / 2 + i * ((len - 1.4) / Math.max(1, n - 1));
      box(wx, 3.08, trainZ + 1.52, 0.62, 0.72, 0.05, m(0x2a3a44));
    }
    // the doors at both ends, and the corridor connection
    [-1, 1].forEach((s) => {
      box(cx + (s * (len - 0.9)) / 2, 2.5, trainZ + 1.5, 0.8, 2.0, 0.06, m(0x2f5142));
      box(cx + (s * (len - 0.9)) / 2, 3.0, trainZ + 1.54, 0.5, 0.6, 0.04, m(0x2a3a44));
    });
    // bogies and wheels
    [-1, 1].forEach((s) => {
      const bx = cx + s * (len / 2 - 2.2);
      box(bx, 0.95, trainZ, 1.9, 0.5, 2.2, dark);
      [-0.7, 0.7].forEach((dz) => {
        [-0.75, 0.75].forEach((dx) => {
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.18, 12), m(0x2b2e32));
          wheel.rotation.x = Math.PI / 2;
          wheel.rotation.z = Math.PI / 2;
          wheel.position.set(bx + dx, 0.44, trainZ + dz);
          scene.add(wheel);
        });
      });
    });
    // a lit strip inside each coach, so the train does not read as a painted slab
    const glow = new THREE.PointLight(0xffe9b8, 0.25, 10, 1.8);
    glow.position.set(cx, 3.1, trainZ + 1.0);
    scene.add(glow);
  };
  buildCoach(-4.6, 11.4);
  buildCoach(-13.4, 6.4);

  // the locomotive
  const lx = 8.6;
  box(lx, 2.5, trainZ, 9.4, 2.3, 2.9, m(0x9a2f2a));
  box(lx, 3.85, trainZ, 8.8, 0.4, 2.5, m(0xd8d6cc));
  box(lx, 1.3, trainZ, 9.4, 0.3, 2.7, dark);
  // the cab at the front, with a big windscreen
  box(lx + 3.4, 3.1, trainZ, 2.4, 2.8, 2.9, m(0x9a2f2a));
  box(lx + 4.55, 3.5, trainZ, 0.1, 1.2, 2.2, m(0x1e2a33));
  [-1, 1].forEach((s) => {
    box(lx + 3.4, 3.5, trainZ + s * 1.48, 1.6, 1.0, 0.06, m(0x1e2a33));
  });
  // the nose and the headlights
  box(lx + 5.0, 1.9, trainZ, 1.0, 1.1, 2.6, m(0x8a2a26));
  [-0.9, 0.9].forEach((dz) => {
    const hl = new THREE.Mesh(new THREE.CircleGeometry(0.2, 12), new THREE.MeshBasicMaterial({ color: 0xfff6d8 }));
    hl.rotation.y = Math.PI / 2;
    hl.position.set(lx + 5.52, 1.95, trainZ + dz);
    scene.add(hl);
  });
  // a white stripe and the number plate along the loco
  box(lx, 2.05, trainZ + 1.48, 8.6, 0.3, 0.05, m(0xe8e4d4));
  box(lx - 1.0, 3.0, trainZ + 1.52, 1.5, 0.7, 0.05, m(0xe8e4d4));
  // buffers and the coupling at the near end
  box(lx - 4.9, 1.7, trainZ, 0.5, 0.7, 1.6, dark);
  // pantograph on the roof
  box(lx - 1.6, 4.5, trainZ, 0.1, 0.8, 0.1, steel);
  box(lx - 1.6, 5.0, trainZ, 1.6, 0.1, 0.1, steel);

  // ---- the departure board hanging over the platform
  box(-3.6, 5.0, -1.6, 5.6, 2.0, 0.24, dark);
  const boardFace = new THREE.Mesh(
    new THREE.PlaneGeometry(5.3, 1.75),
    new THREE.MeshBasicMaterial({ color: 0x101a22 })
  );
  boardFace.position.set(-3.6, 5.0, -1.46);
  scene.add(boardFace);
  for (let i = 0; i < 4; i++) {
    box(-5.8, 5.55 - i * 0.36, -1.45, 3.0, 0.12, 0.03, new THREE.MeshBasicMaterial({ color: 0xd8b84a }));
    box(-1.9, 5.55 - i * 0.36, -1.45, 1.1, 0.12, 0.03, new THREE.MeshBasicMaterial({ color: 0x5ac8a0 }));
  }
  box(-3.6, 6.35, -1.6, 5.9, 0.2, 0.34, steel);
  [-1, 1].forEach((s) => box(-3.6 + s * 2.6, 6.6, -1.6, 0.1, 0.6, 0.1, steel));

  // ---- the clock over the platform
  const clockBody = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.24, 24), dark);
  clockBody.rotation.x = Math.PI / 2;
  clockBody.position.set(6.5, 6.4, -2.2);
  scene.add(clockBody);
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.72, 24), new THREE.MeshBasicMaterial({ color: 0xf4f2ea }));
  face.position.set(6.5, 6.4, -2.07);
  scene.add(face);
  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((a) => {
    box(6.5 + Math.sin(a) * 0.55, 6.4 + Math.cos(a) * 0.55, -2.05, 0.06, 0.16, 0.03, dark);
  });
  const hand1 = box(6.5, 6.4 + 0.22, -2.04, 0.05, 0.44, 0.03, dark);
  hand1.rotation.z = 0.4;
  const hand2 = box(6.5, 6.4 + 0.3, -2.03, 0.04, 0.6, 0.03, dark);
  hand2.rotation.z = -1.1;

  // ---- ticket windows in the back wall
  [-9, -4.5, 0, 4.5, 9].forEach((x) => {
    box(x, 1.5, -D / 2 + 0.6, 3.0, 1.0, 0.7, m(0x8f8a80));
    box(x, 2.15, -D / 2 + 0.62, 3.2, 0.3, 0.8, pale);
    // the grille over the opening
    for (let i = 0; i < 7; i++) {
      box(x - 1.2 + i * 0.4, 2.5, -D / 2 + 0.72, 0.05, 0.9, 0.05, m(0x9aa0a6));
    }
    box(x, 3.5, -D / 2 + 0.45, 2.4, 0.9, 0.1, m(0x2a4a6a));
    box(x, 3.5, -D / 2 + 0.5, 1.4, 0.2, 0.04, new THREE.MeshBasicMaterial({ color: 0xd8d2c0 }));
  });

  // ---- benches facing the track, and a luggage trolley
  [-8, -2, 4, 10].forEach((x) => {
    box(x, 0.45, 1.0, 2.6, 0.16, 0.8, m(0x8a6a4a));
    box(x, 0.72, 0.62, 2.6, 0.5, 0.12, m(0x8a6a4a));
    [-1.1, 1.1].forEach((s) => box(x + s, 0.22, 1.0, 0.12, 0.44, 0.7, dark));
  });
  const trolley = box(-11, 0.9, 4.2, 1.6, 0.2, 0.9, m(0x9aa0a6));
  trolley.position.y = 0.85;
  box(-11, 1.35, 3.8, 0.08, 0.9, 0.08, m(0x9aa0a6));
  [-0.6, 0.6].forEach((s) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 10), dark);
    w.rotation.z = Math.PI / 2;
    w.position.set(-11 + s, 0.55, 4.2);
    scene.add(w);
  });
  // a stack of suitcases beside it
  box(-9.4, 0.35, 4.4, 0.7, 0.7, 0.5, m(0x9a4a3a));
  box(-9.4, 0.85, 4.4, 0.6, 0.4, 0.45, m(0x3a5a7a));

  // ---- a kiosk with a counter and a canopy, so the far side is not empty
  box(-12.5, 1.1, 8.0, 3.4, 2.2, 2.0, m(0xc8c0ae));
  box(-12.5, 2.35, 8.0, 3.8, 0.3, 2.4, red);
  box(-12.5, 1.55, 7.0, 3.0, 0.2, 0.5, m(0x8a8478));
  for (let i = 0; i < 6; i++) {
    box(-13.7 + i * 0.5, 1.95, 6.95, 0.24, 0.3, 0.2, m([0xb04a3a, 0x3a6ab0, 0x4a9a5a][i % 3]));
  }
  box(-12.5, 3.0, 8.0, 2.0, 0.6, 0.1, new THREE.MeshBasicMaterial({ color: 0xe8e2d0 }));

  addVestibule(scene, { D, doorW, H: 6.5 });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -4.4);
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

  const bounds = { minX: -W / 2 + 1.0, maxX: W / 2 - 1.0, minZ: -D / 2 + 1.0, maxZ: D / 2 - 1.0 };
  let t = 0;
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 2.4) * 0.05);
  };

  return {
    scene,
    bounds,
    camDist: 14,
    hotspot: { x: 0, z: -4.4, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
