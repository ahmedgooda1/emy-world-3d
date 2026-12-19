import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- the mall
// A two-level concourse: shopfronts down both sides on both floors, a gallery railing round
// the atrium, an escalator up, planters and a bench in the middle, and a glass roof above.

const W = 20;
const D = 26;
const H = 11;
const UPPER = 4.4;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.03, ...extra });
}

let tileTex = null;
function tiles() {
  if (tileTex) return tileTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#cfc6b4';
  g.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) {
    for (let q = 0; q < 4; q++) {
      const shade = 226 + ((r * 5 + q * 9) % 3) * 8;
      g.fillStyle = `rgb(${shade},${shade - 6},${shade - 18})`;
      g.fillRect(q * 64 + 2, r * 64 + 2, 60, 60);
    }
  }
  tileTex = new THREE.CanvasTexture(c);
  tileTex.colorSpace = THREE.SRGBColorSpace;
  tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping;
  tileTex.repeat.set(6, 8);
  return tileTex;
}

export function buildMall(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x33302c);
  scene.fog = new THREE.Fog(0x33302c, 40, 70);

  scene.add(new THREE.AmbientLight(0xfff4e2, 0.95));
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8a8272, 0.6);
  scene.add(hemi);

  const floorMat = new THREE.MeshStandardMaterial({ map: tiles(), roughness: 0.7 });
  const wallMat = m(0xe6dfd0);
  const metal = m(0x8a8f96, { metalness: 0.6, roughness: 0.35 });
  const glass = new THREE.MeshStandardMaterial({
    color: 0xbcd6da,
    transparent: true,
    opacity: 0.24,
    roughness: 0.15,
    metalness: 0.2,
    depthWrite: false,
  });

  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.2, D), floorMat);
  floor.position.y = -0.1;
  scene.add(floor);

  const wall = (x, y, z, w, h, d, mat = wallMat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  wall(0, H / 2, -D / 2, W, H, 0.4);
  wall(-W / 2, H / 2, 0, 0.4, H, D);
  wall(W / 2, H / 2, 0, 0.4, H, D);
  const doorW = 3.4;
  [-1, 1].forEach((s) => {
    wall((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.4);
  });
  wall(0, H - 0.6, D / 2, doorW, 1.2, 0.4);

  // the glass roof over the atrium: the light in the whole concourse comes through it
  const roof = new THREE.Mesh(new THREE.BoxGeometry(W - 3.6, 0.1, D - 6), new THREE.MeshBasicMaterial({ color: 0xf6f0e0 }));
  roof.position.set(0, H - 0.6, -1);
  scene.add(roof);
  for (let i = -3; i <= 3; i++) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(W - 3.4, 0.14, 0.12), metal);
    rib.position.set(0, H - 0.65, i * 3.2 - 1);
    scene.add(rib);
  }
  for (let i = -1; i <= 1; i++) {
    const lamp = new THREE.PointLight(0xfff0d4, 0.9, 26, 1.4);
    lamp.position.set(0, H - 2.4, i * 7);
    scene.add(lamp);
  }

  // the upper floor: two galleries either side of the atrium, with a railing at the edge
  [-1, 1].forEach((s) => {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.3, D - 2), m(0xd8cfbc));
    deck.position.set(s * (W / 2 - 3.1), UPPER, 0);
    scene.add(deck);
    for (let z = -D / 2 + 2; z <= D / 2 - 2; z += 2.2) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.0, 0.08), metal);
      post.position.set(s * (W / 2 - 6.2), UPPER + 0.65, z);
      scene.add(post);
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, D - 2), metal);
    rail.position.set(s * (W / 2 - 6.2), UPPER + 1.15, 0);
    scene.add(rail);
    const rail2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, D - 2), metal);
    rail2.position.set(s * (W / 2 - 6.2), UPPER + 0.65, 0);
    scene.add(rail2);
  });

  // shopfronts: a sign band, a glazed front and a door gap, repeated down both floors
  const signColors = [0x8a3b34, 0x2f5a6a, 0x6a5a2f, 0x3f6a4a, 0x5a3f6a];
  const shopfront = (side, level, z) => {
    const x = side * (W / 2 - 0.2);
    const y0 = level === 0 ? 0 : UPPER + 0.15;
    const h = level === 0 ? UPPER - 0.4 : H - UPPER - 1.6;
    const front = new THREE.Mesh(new THREE.BoxGeometry(0.12, h, 4.0), glass);
    front.position.set(x - side * 0.1, y0 + h / 2, z);
    scene.add(front);
    const sign = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.7, 4.0), m(signColors[Math.abs(Math.round(z)) % signColors.length]));
    sign.position.set(x - side * 0.14, y0 + h - 0.35, z);
    scene.add(sign);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 1.0), m(0x3a3a3a));
    door.position.set(x - side * 0.12, y0 + 1.1, z + 1.1);
    scene.add(door);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 4.0), metal);
    sill.position.set(x - side * 0.15, y0 + 0.06, z);
    scene.add(sill);
    // the shop behind the glass: a dim back wall, a lit strip and a shelf
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, 4.0), new THREE.MeshBasicMaterial({ color: 0x9a8f7a }));
    back.position.set(x - side * 2.3, y0 + h / 2, z);
    scene.add(back);
    const shopFloor = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.06, 4.0), new THREE.MeshBasicMaterial({ color: 0xb4a992 }));
    shopFloor.position.set(x - side * 1.15, y0 + 0.04, z);
    scene.add(shopFloor);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 3.6), new THREE.MeshBasicMaterial({ color: 0xffe6b4 }));
    strip.position.set(x - side * 2.2, y0 + h - 0.5, z);
    scene.add(strip);
    // shelving and a counter, so the shop behind the glass has goods in it
    [1.0, 1.9].forEach((sy) => {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.07, 3.6), new THREE.MeshBasicMaterial({ color: 0x8f8471 }));
      shelf.position.set(x - side * 1.9, y0 + sy, z);
      scene.add(shelf);
    });
    for (let k = -1; k <= 1; k++) {
      const goods = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.5), new THREE.MeshBasicMaterial({ color: [0xc46a5a, 0x5a7a9a, 0xc4ac6a][k + 1] }));
      goods.position.set(x - side * 1.9, y0 + 1.27, z + k * 1.2);
      scene.add(goods);
      const goods2 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.45), new THREE.MeshBasicMaterial({ color: [0x7a9a6a, 0x9a6a8a, 0xb08a5a][k + 1] }));
      goods2.position.set(x - side * 1.9, y0 + 0.62, z + k * 1.2);
      scene.add(goods2);
    }
    const counter = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.0, 1.6), new THREE.MeshBasicMaterial({ color: 0x8a7a63 }));
    counter.position.set(x - side * 1.0, y0 + 0.5, z + 1.4);
    scene.add(counter);
  };
  [-1, 1].forEach((side) => {
    for (let z = -D / 2 + 3.6; z <= D / 2 - 3.6; z += 4.4) {
      shopfront(side, 0, z);
      shopfront(side, 1, z);
    }
  });

  // the escalator: a sloped run of steps from the ground floor up to the left gallery
  const esc = new THREE.Group();
  esc.position.set(-W / 2 + 5.6, 0, -2.0);
  const run = 8.0;
  const slope = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, run), m(0x9aa0a6, { metalness: 0.4 }));
  slope.position.set(0, UPPER / 2, run / 2);
  slope.rotation.x = -Math.atan2(UPPER, run);
  esc.add(slope);
  for (let i = 0; i < 12; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.42), metal);
    const t = i / 11;
    step.position.set(0, 0.2 + t * UPPER, 0.4 + t * (run - 0.8));
    esc.add(step);
  }
  [-1, 1].forEach((s) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, run + 0.6), metal);
    rail.position.set(s * 1.1, UPPER / 2 + 1.0, run / 2);
    rail.rotation.x = -Math.atan2(UPPER, run);
    esc.add(rail);
    const balustrade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.85, run + 0.6), m(0x3a3a3a));
    balustrade.position.set(s * 1.12, UPPER / 2 + 0.55, run / 2);
    balustrade.rotation.x = -Math.atan2(UPPER, run);
    esc.add(balustrade);
  });
  scene.add(esc);

  // planters and a bench in the middle of the ground floor
  [[-5.2, -6], [5.2, 6], [-5.2, 5], [5.2, -5]].forEach(([px, z]) => {
    const box = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.7, 0.7, 12), m(0xb0a892));
    box.position.set(px, 0.35, z);
    scene.add(box);
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.08, 12), m(0x3f3226));
    soil.position.set(px, 0.72, z);
    scene.add(soil);
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.72, 10, 8), m(0x3f6a3a));
    bush.position.set(px, 1.15, z);
    bush.scale.set(1, 0.85, 1);
    scene.add(bush);
  });
  [3.0, -3.0].forEach((z) => {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 0.6), m(0x8a6a44));
    bench.position.set(2.4, 0.45, z);
    scene.add(bench);
    [-1, 1].forEach((s) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 0.5), metal);
      leg.position.set(2.4 + s * 1.1, 0.22, z);
      scene.add(leg);
    });
  });

  addVestibule(scene, { D, doorW, H: 7 });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -D / 2 + 7.0);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 1.85, 28),
    new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  hotspot.add(ring);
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
    hotspot: { x: 0, z: -D / 2 + 7.0, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
