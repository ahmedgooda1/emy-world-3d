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

  // shop bays: the side walls are pillars and lintels, and each gap is a recessed shop with a
  // glass front, a sign band, a lit ceiling strip, shelving and goods inside.
  const signColors = [0x8a3b34, 0x2f5a6a, 0x6a5a2f, 0x3f6a4a, 0x5a3f6a];
  const slotZ = [];
  for (let z = -D / 2 + 3.6; z <= D / 2 - 3.6; z += 4.4) slotZ.push(z);
  const openW = 3.6;
  const depth = 2.2;
  const levels = [
    { y0: 0.15, y1: 3.35, top: UPPER },
    { y0: UPPER + 0.15, y1: UPPER + 2.95, top: H },
  ];
  const band = (x, y, z, w, h, d, mat = wallMat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  [-1, 1].forEach((side) => {
    const xw = side * (W / 2 + 0.2);
    levels.forEach((lv, li) => {
      // the wall pieces between and around the openings, at this level
      let prev = -D / 2;
      slotZ.forEach((zc) => {
        const zStart = zc - openW / 2;
        if (zStart > prev) {
          band(xw, (lv.y0 + lv.top) / 2, (prev + zStart) / 2, 0.4, lv.top - lv.y0, zStart - prev);
        }
        // lintel over the opening
        band(xw, (lv.y1 + lv.top) / 2, zc, 0.4, lv.top - lv.y1, openW);
        prev = zc + openW / 2;
      });
      if (prev < D / 2) band(xw, (lv.y0 + lv.top) / 2, (prev + D / 2) / 2, 0.4, lv.top - lv.y0, D / 2 - prev);
      if (li === 0) band(xw, 0.075, 0, 0.4, 0.15, D);
    });
    // the shop behind each opening
    slotZ.forEach((zc, i) => {
      levels.forEach((lv) => {
        const xin = side * (W / 2 - 0.2);
        const xback = side * (W / 2 - depth);
        // back wall, side walls, floor, ceiling of the alcove
        band(xback, lv.y0 + 1.6, zc, 0.12, 3.2, openW, m(0xd8cfbc));
        [-1, 1].forEach((s) => {
          band(side * (W / 2 - depth / 2), lv.y0 + 1.6, zc + s * (openW / 2), depth, 3.2, 0.12, m(0xcfc5b2));
        });
        band(side * (W / 2 - depth / 2), lv.y0 - 0.06, zc, depth, 0.12, openW, m(0xb9ae99));
        band(side * (W / 2 - depth / 2), lv.y0 + 3.2, zc, depth, 0.1, openW, m(0xd8cfbc));
        // a lit ceiling strip inside, so the shop glows instead of reading as a void
        const strip = new THREE.Mesh(new THREE.BoxGeometry(depth - 0.3, 0.08, 0.5), new THREE.MeshBasicMaterial({ color: 0xfff0cc }));
        strip.position.set(side * (W / 2 - depth / 2), lv.y0 + 3.1, zc);
        scene.add(strip);
        // shelving with goods on it
        [1.0, 1.9].forEach((sy) => {
          band(xback - side * 0.35, lv.y0 + sy, zc, 0.6, 0.07, openW - 0.6, m(0x8a7f6d));
        });
        for (let k = -1; k <= 1; k++) {
          const g1 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.38, 0.45), m([0xb2564a, 0x4a6a8a, 0xb09a5a][k + 1]));
          g1.position.set(xback - side * 0.35, lv.y0 + 1.26, zc + k * 1.1);
          scene.add(g1);
          const g2 = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.3, 0.4), m([0x6a8a5a, 0x8a5a7a, 0xa07a4a][k + 1]));
          g2.position.set(xback - side * 0.35, lv.y0 + 0.62, zc + k * 1.1);
          scene.add(g2);
        }
        // the glass front across the opening, with mullions
        const glassPane = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.0, openW - 0.2), glass);
        glassPane.position.set(xin - side * 0.04, lv.y0 + 1.55, zc);
        scene.add(glassPane);
        [-0.9, 0.9].forEach((o) => {
          const mull = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.0, 0.09), metal);
          mull.position.set(xin - side * 0.05, lv.y0 + 1.55, zc + o);
          scene.add(mull);
        });
        const door = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.3, 0.9), m(0x2f3438));
        door.position.set(xin - side * 0.05, lv.y0 + 1.15, zc + 1.0);
        scene.add(door);
        // the sign band above the opening, facing the concourse
        const sign = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, openW - 0.4), m(signColors[(i + (lv.y0 > 1 ? 2 : 0)) % signColors.length]));
        sign.position.set(xin - side * 0.08, lv.y1 + 0.42, zc);
        scene.add(sign);
        const trim = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, openW), metal);
        trim.position.set(xin - side * 0.06, lv.y1 + 0.06, zc);
        scene.add(trim);
      });
    });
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
  [[-5.2, -6], [5.2, 6], [-5.2, 5], [5.2, -5], [-4.4, 8.8], [4.4, 8.8]].forEach(([px, z]) => {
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

  // the far end of the concourse: a two-storey feature wall with the centre's name lit on it and
  // a stepped fountain at its foot, so the view down the middle from the door has somewhere to go
  const featureZ = -D / 2 + 0.7;
  const stone = m(0xcbbfa6);
  const fw = new THREE.Mesh(new THREE.BoxGeometry(11.4, 8.6, 0.5), stone);
  fw.position.set(0, 4.3, featureZ);
  scene.add(fw);
  [-5.9, 5.9].forEach((x) => {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.75, 8.6, 0.95), m(0xbfb198));
    pil.position.set(x, 4.3, featureZ + 0.2);
    scene.add(pil);
  });
  const nc = document.createElement('canvas');
  nc.width = 512;
  nc.height = 128;
  const ng = nc.getContext('2d');
  ng.fillStyle = '#2f4f5a';
  ng.fillRect(0, 0, 512, 128);
  ng.fillStyle = '#f3e6c8';
  ng.font = 'bold 62px sans-serif';
  ng.textAlign = 'center';
  ng.textBaseline = 'middle';
  ng.fillText('إيمي مول', 256, 68);
  const nameTex = new THREE.CanvasTexture(nc);
  nameTex.colorSpace = THREE.SRGBColorSpace;
  const namePanel = new THREE.Mesh(
    new THREE.PlaneGeometry(7.6, 1.9),
    new THREE.MeshBasicMaterial({ map: nameTex })
  );
  namePanel.position.set(0, 6.5, featureZ + 0.27);
  scene.add(namePanel);
  const fwLight = new THREE.PointLight(0xffe7bc, 1.0, 20, 1.4);
  fwLight.position.set(0, 5.4, featureZ + 3.4);
  scene.add(fwLight);
  // the fountain: three stone tiers with water in them
  [[2.5, 0.55, 0.45], [1.7, 0.95, 0.38], [0.95, 1.35, 0.3]].forEach(([r, y, h]) => {
    const tier = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.94, h, 18), stone);
    tier.position.set(0, y, -D / 2 + 3.6);
    scene.add(tier);
    const water = new THREE.Mesh(
      new THREE.CircleGeometry(r - 0.16, 18),
      new THREE.MeshStandardMaterial({ color: 0x7fb4bd, roughness: 0.15, metalness: 0.35 })
    );
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, y + h / 2 + 0.01, -D / 2 + 3.6);
    scene.add(water);
  });
  // no hanging banners: at play distance they read as slabs floating in the air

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

  // The escalator and the galleries were decoration only: nothing registered them as a
  // surface, so the player walked under the escalator at floor level and the upper floor
  // could not be reached at all. These rectangles are the fix - no meshes, no draw calls.
  // The deck boxes are centred at y UPPER with a 0.3 thickness, so their top is UPPER + 0.15.
  const DECK_Y = UPPER + 0.15;
  const walkables = [
    // the escalator: 2 m wide, from the foot at z -1.6 up to the gallery at z 5.6
    { minX: -W / 2 + 4.6, maxX: -W / 2 + 6.6, minZ: -1.6, maxZ: 5.6, h: 0.2, ramp: { axis: 'z', y0: 0.2, y1: DECK_Y } },
    // the two galleries either side of the atrium
    { minX: -W / 2, maxX: -W / 2 + 6.2, minZ: -D / 2 + 1, maxZ: D / 2 - 1, h: DECK_Y },
    { minX: W / 2 - 6.2, maxX: W / 2, minZ: -D / 2 + 1, maxZ: D / 2 - 1, h: DECK_Y },
  ];

  return {
    scene,
    bounds,
    camDist: 11,
    hotspot: { x: 0, z: -D / 2 + 7.0, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    walkables,
    update,
  };
}
