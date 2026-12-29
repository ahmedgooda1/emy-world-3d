import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- the petrol station
// A forecourt: a flat canopy on four columns with strip lights under it, three pump islands,
// a glazed kiosk in the corner, a car at the middle pump and a tall price sign.

const W = 22;
const D = 20;
const H = 8;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...extra });
}

export function buildStation(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xbcd2e2);
  scene.fog = new THREE.Fog(0xbcd2e2, 46, 74);

  scene.add(new THREE.AmbientLight(0xffffff, 0.95));
  scene.add(new THREE.HemisphereLight(0xdcecff, 0x9a9484, 0.85));
  const sun = new THREE.DirectionalLight(0xfff2d8, 0.75);
  sun.position.set(-9, 14, 8);
  scene.add(sun);

  const concrete = m(0x8f8b81);
  const white = m(0xe8e4da);
  const red = m(0xb03a34);
  const dark = m(0x33353a);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  box(0, -0.1, 0, W, 0.2, D, concrete);
  // painted lane lines, so the forecourt reads as a forecourt and not a grey field
  [-3.3, 3.3].forEach((x) => {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, D - 2), new THREE.MeshBasicMaterial({ color: 0xe8e2cc }));
    line.position.set(x, 0.02, 0);
    scene.add(line);
  });
  [-6.6, 0, 6.6].forEach((x) => {
    const box2 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.02, 0.16), new THREE.MeshBasicMaterial({ color: 0xd8b84a }));
    box2.position.set(x + 2.3, 0.02, -6.6);
    scene.add(box2);
  });
  // a low parapet round the forecourt, with the back wall carrying the door
  box(0, H / 2, -D / 2, W, H, 0.4, m(0xd8d2c4));
  box(-W / 2, 1.4, 0, 0.4, 2.8, D, m(0xd8d2c4));
  box(W / 2, 1.4, 0, 0.4, 2.8, D, m(0xd8d2c4));
  const doorW = 3.4;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.4, m(0xd8d2c4));
  });
  box(0, H - 0.5, D / 2, doorW, 1.0, 0.4, m(0xd8d2c4));
  // a pale sky panel overhead, so the forecourt reads as open air
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ color: 0xd8e8f4 }));
  sky.rotation.x = Math.PI / 2;
  sky.position.y = H - 0.02;
  scene.add(sky);

  // the canopy: a slab on four columns, red fascia, strip lights underneath
  const canopyY = 5.4;
  box(0, canopyY, -2.0, W - 2.4, 0.5, 12.0, m(0xd2cdc0));
  box(0, canopyY - 0.1, -2.0 + 6.0, W - 2.4, 0.7, 0.25, red);
  box(0, canopyY - 0.1, -2.0 - 6.0, W - 2.4, 0.7, 0.25, red);
  [-1, 1].forEach((s) => {
    box(s * (W / 2 - 1.6), canopyY - 0.1, -2.0, 0.25, 0.7, 12.0, red);
    [-6.5, 2.5].forEach((z) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, canopyY, 10), white);
      col.position.set(s * (W / 2 - 1.6), canopyY / 2, z);
      scene.add(col);
    });
  });
  for (let i = 0; i < 4; i++) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(W - 4, 0.1, 0.34), new THREE.MeshBasicMaterial({ color: 0xfff6e2 }));
    strip.position.set(0, canopyY - 0.3, -6.6 + i * 3.2);
    scene.add(strip);
  }
  [[-5, -3], [5, -3], [0, 4]].forEach(([x, z]) => {
    const lamp = new THREE.PointLight(0xfff0d6, 0.65, 20, 1.4);
    lamp.position.set(x, canopyY - 0.8, z);
    scene.add(lamp);
  });

  // three pump islands: a kerb, a pump with a screen and a nozzle, and a bin
  [-6.6, 0, 6.6].forEach((x, i) => {
    box(x, 0.09, -3.0, 1.4, 0.18, 6.4, m(0xc8c4ba));
    box(x, 1.05, -3.6, 0.9, 1.9, 0.75, white);
    box(x, 1.55, -3.6 + 0.4, 0.62, 0.5, 0.06, new THREE.MeshBasicMaterial({ color: 0x2a3a48 }));
    const head = box(x, 2.1, -3.6, 1.0, 0.5, 0.85, red);
    const hose = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), dark);
    hose.position.set(x + 0.5, 1.6, -3.5);
    scene.add(hose);
    const nozzle = box(x + 0.5, 1.1, -3.5, 0.12, 0.3, 0.14, dark);
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.7, 10), m(0x3f6a4a));
    bin.position.set(x + 0.9, 0.35, -1.0);
    scene.add(bin);
    if (i === 1) {
      // a car at the middle pump
      box(x + 2.3, 0.75, -3.4, 1.9, 0.7, 4.4, m(0x8a2f34));
      box(x + 2.3, 1.35, -3.9, 1.75, 0.55, 2.2, m(0x6a2428));
      box(x + 2.3, 1.42, -3.9, 1.86, 0.42, 2.3, new THREE.MeshBasicMaterial({ color: 0x9fc0cc }));
      box(x + 2.3, 1.4, -3.4 + 1.15, 1.5, 0.36, 0.1, new THREE.MeshBasicMaterial({ color: 0x8fb4c4 }));
      box(x + 2.3, 1.4, -3.4 - 1.15, 1.5, 0.36, 0.1, new THREE.MeshBasicMaterial({ color: 0x8fb4c4 }));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 12), dark);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(x + 2.3 + sx * 0.95, 0.34, -3.4 + sz * 1.5);
        scene.add(wheel);
      });
    }
  });

  // the kiosk in the far corner: glazed walls, a counter, shelves of drinks
  const kx = -W / 2 + 3.4;
  const kz = -D / 2 + 3.2;
  box(kx, 1.4, kz, 5.2, 2.8, 4.4, white);
  box(kx, 1.6, kz + 2.15, 4.6, 1.6, 0.1, new THREE.MeshBasicMaterial({ color: 0x8fb4c4 }));
  box(kx - 2.55, 1.6, kz, 0.1, 1.6, 3.8, new THREE.MeshBasicMaterial({ color: 0x8fb4c4 }));
  box(kx, 0.55, kz - 1.6, 4.6, 1.1, 0.5, m(0x8a6a44));
  box(kx, 1.14, kz - 1.6, 4.8, 0.08, 0.6, m(0x9a7a54));
  for (let i = 0; i < 3; i++) {
    box(kx, 1.5 + i * 0.5, kz - 2.0, 4.2, 0.06, 0.35, m(0xc0b8a4));
    for (let k = 0; k < 7; k++) {
      const can = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.22, 8), m([0xb04a3a, 0x3a6ab0, 0x4a9a5a, 0xb09a3a][k % 4]));
      can.position.set(kx - 1.8 + k * 0.6, 1.66 + i * 0.5, kz - 2.0);
      scene.add(can);
    }
  }
  const kioskLight = new THREE.PointLight(0xfff2d8, 0.6, 12, 1.4);
  kioskLight.position.set(kx, 2.6, kz);
  scene.add(kioskLight);

  // the price sign on the far side, and an air and water machine
  box(W / 2 - 1.6, 2.6, -D / 2 + 2.0, 0.3, 5.2, 1.6, white);
  box(W / 2 - 1.75, 4.4, -D / 2 + 2.0, 0.12, 1.6, 1.4, new THREE.MeshBasicMaterial({ color: 0x2a4a7a }));
  box(W / 2 - 1.75, 3.0, -D / 2 + 2.0, 0.12, 0.9, 1.3, new THREE.MeshBasicMaterial({ color: 0xe8e4da }));
  box(-W / 2 + 1.2, 0.8, 2.6, 0.8, 1.6, 0.7, m(0x4a5a6a));

  // the back wall is the shop: a glazed front with a lit interior, a red fascia and a sign, so the
  // view from the door lands on something instead of a blank slab
  const shopWallZ = -D / 2 + 0.3;
  box(0, 1.6, shopWallZ + 0.06, 7.6, 3.2, 0.12, new THREE.MeshBasicMaterial({ color: 0xbcd0d8 }));
  for (let i = 0; i < 5; i++) {
    box(-3.4 + i * 1.7, 1.6, shopWallZ + 0.14, 0.12, 3.2, 0.08, white);
  }
  box(0, 1.15, shopWallZ + 0.16, 1.1, 2.3, 0.08, m(0x2f3438));
  box(0, 3.5, shopWallZ + 0.2, 8.0, 0.9, 0.24, red);
  const sc = document.createElement('canvas');
  sc.width = 512;
  sc.height = 64;
  const sg = sc.getContext('2d');
  sg.fillStyle = '#b03a34';
  sg.fillRect(0, 0, 512, 64);
  sg.fillStyle = '#fdf6e6';
  sg.font = 'bold 40px sans-serif';
  sg.textAlign = 'center';
  sg.textBaseline = 'middle';
  sg.fillText('إيمي ماركت', 256, 34);
  const sTex = new THREE.CanvasTexture(sc);
  sTex.colorSpace = THREE.SRGBColorSpace;
  const fascia = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 0.8), new THREE.MeshBasicMaterial({ map: sTex }));
  fascia.position.set(0, 3.5, shopWallZ + 0.33);
  scene.add(fascia);
  const shopLight = new THREE.PointLight(0xfff4dc, 0.8, 16, 1.4);
  shopLight.position.set(0, 2.4, shopWallZ + 2.2);
  scene.add(shopLight);
  // bollards along the front edge, so the near ground has scale
  [-8.4, -5.6, 5.6, 8.4].forEach((x) => {
    const bol = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.95, 10), white);
    bol.position.set(x, 0.48, 7.4);
    scene.add(bol);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 10), red);
    cap.position.set(x, 0.97, 7.4);
    scene.add(cap);
  });

  // ---- the near half of the forecourt was bare asphalt. A working station has a second car
  // at a pump with the attendant filling it, oil and tyres for sale, and somebody crossing the
  // forecourt with a jerrycan.
  const car = (x, z, bodyColor, roofColor) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.7, 4.4), m(bodyColor));
    body.position.y = 0.75;
    g.add(body);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.55, 2.2), m(roofColor));
    cabin.position.set(0, 1.35, -0.5);
    g.add(cabin);
    const glassMat = new THREE.MeshBasicMaterial({ color: 0x9fc0cc });
    [-1, 1].forEach((e) => {
      const screen = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.36, 0.1), glassMat);
      screen.position.set(0, 1.4, -0.5 + e * 1.15);
      g.add(screen);
    });
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 12), dark);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(sx * 0.95, 0.34, sz * 1.5);
      g.add(wheel);
    });
    g.position.set(x, 0, z);
    scene.add(g);
    return g;
  };
  car(6.6 + 2.3, 2.6, 0x2f4a6a, 0x24384f);
  const attendant = (x, z, ry) => {
    const g = new THREE.Group();
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.8, 0.26), m(0x2a3038));
    legs.position.y = 0.4;
    g.add(legs);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.6, 0.28), m(0xb03a34));
    body.position.y = 1.1;
    g.add(body);
    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.3, 0.3), m(0xe8e04a));
    vest.position.y = 1.16;
    g.add(vest);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), m(0x9a6a44));
    head.position.y = 1.55;
    g.add(head);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), m(0xb03a34));
    cap.position.y = 1.57;
    g.add(cap);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.12), m(0xb03a34));
    arm.position.set(0.26, 1.05, 0.1);
    arm.rotation.z = 0.5;
    g.add(arm);
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
  };
  attendant(8.4, 1.0, -1.9);

  const rackX = -W / 2 + 2.2;
  box(rackX, 0.5, -2.6, 1.6, 1.0, 0.7, m(0x8a8478));
  for (let i = 0; i < 3; i++) {
    box(rackX, 0.28 + i * 0.34, -2.6, 1.5, 0.05, 0.62, m(0xa8a296));
    for (let k = 0; k < 4; k++) {
      const can = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.3, 10), m([0xb03a34, 0x3a5a9a, 0x2f6a4a, 0x8a7a2a][(i + k) % 4]));
      can.position.set(rackX - 0.55 + k * 0.37, 0.46 + i * 0.34, -2.6);
      scene.add(can);
    }
  }
  [-7.6, -6.4].forEach((z) => {
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.14, 8, 14), m(0x24262a));
    tyre.position.set(W / 2 - 1.0, 0.38, z);
    tyre.rotation.y = Math.PI / 2;
    scene.add(tyre);
  });
  box(-W / 2 + 1.2, 1.75, 2.6, 0.7, 0.5, 0.6, m(0xe8e4da));
  const hoseReel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.24, 12), m(0x3a3f48));
  hoseReel.rotation.z = Math.PI / 2;
  hoseReel.position.set(-W / 2 + 1.7, 1.0, 2.6);
  scene.add(hoseReel);
  box(W / 2 - 1.2, 0.6, -4.0, 0.9, 1.2, 1.1, m(0x4a5a6a));
  const compressorFan = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 14), m(0x24262a));
  compressorFan.rotation.z = Math.PI / 2;
  compressorFan.position.set(W / 2 - 1.68, 0.7, -4.0);
  scene.add(compressorFan);

  const walker = new THREE.Group();
  const wLegs = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.8, 0.24), m(0x3a3a44));
  wLegs.position.y = 0.4;
  walker.add(wLegs);
  const wBody = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.58, 0.26), m(0x4a6a8a));
  wBody.position.y = 1.08;
  walker.add(wBody);
  const wHead = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), m(0xa87a52));
  wHead.position.y = 1.52;
  walker.add(wHead);
  const wHair = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), m(0x1e1712));
  wHair.position.y = 1.54;
  walker.add(wHair);
  const jerry = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.36, 0.16), m(0xb03a34));
  jerry.position.set(0.32, 0.86, 0.06);
  walker.add(jerry);
  walker.position.set(-2.4, 0, 4.4);
  walker.rotation.y = 0.7;
  scene.add(walker);

  addVestibule(scene, { D, doorW, H: 6.5 });

  const hotspot = new THREE.Group();
  hotspot.position.set(2.6, 0, -3.0);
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
    camDist: 12,
    hotspot: { x: 2.6, z: -3.0, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
