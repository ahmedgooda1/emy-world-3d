import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- the airport
// A departures hall: a row of check-in desks with screens behind them, a departure board hanging
// over the middle, blocks of seating, a tall window wall with the apron and a tail fin outside.

const W = 26;
const D = 22;
const H = 9;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...extra });
}

export function buildAirport(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xcfdde8);
  scene.fog = new THREE.Fog(0xcfdde8, 90, 160);

  scene.add(new THREE.AmbientLight(0xffffff, 0.95));
  scene.add(new THREE.HemisphereLight(0xe4f0ff, 0x9a9488, 0.8));
  const sun = new THREE.DirectionalLight(0xfff4e0, 0.6);
  sun.position.set(-10, 12, 6);
  scene.add(sun);

  const floorMat = m(0xcfc9bd);
  const wallMat = m(0xe4ded2);
  const dark = m(0x3a3f46);
  const metal = m(0x9aa0a6, { metalness: 0.6, roughness: 0.35 });

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  box(0, -0.1, 0, W, 0.2, D, floorMat);
  box(0, H / 2, -D / 2, W, H, 0.4, wallMat);
  box(W / 2, H / 2, 0, 0.4, H, D, wallMat);
  const doorW = 3.6;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.4, wallMat);
  });
  box(0, H - 0.6, D / 2, doorW, 1.2, 0.4, wallMat);
  box(0, H, 0, W, 0.3, D, m(0xece7dc));

  // the window wall down the left side: mullions, a bright sky beyond, apron and a tail fin
  const skyMat = new THREE.MeshBasicMaterial({ color: 0xdceaf4 });
  // the sky sits well beyond the apron, so the apron and the aircraft show through the glass
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(60, 26), skyMat);
  sky.rotation.y = Math.PI / 2;
  sky.position.set(-W / 2 - 26, 7, 0);
  scene.add(sky);
  const ground = new THREE.Mesh(new THREE.BoxGeometry(24, 0.2, 40), m(0x9c9c96));
  ground.position.set(-W / 2 - 12, -0.1, 0);
  scene.add(ground);
  for (let i = 0; i < 8; i++) {
    const mull = new THREE.Mesh(new THREE.BoxGeometry(0.24, H - 1.4, 0.18), m(0xb8b2a6));
    mull.position.set(-W / 2 + 0.3, H / 2 + 0.2, -D / 2 + 1.6 + i * 2.6);
    scene.add(mull);
  }
  box(-W / 2 + 0.4, 0.7, 0, 0.5, 1.4, D - 1.6, m(0xc8c2b4));
  box(-W / 2 + 0.4, H - 0.5, 0, 0.5, 0.6, D - 1.6, m(0xc8c2b4));
  // outside: an airliner parked at the apron, close enough to the glass to read as an aircraft
  const apron = new THREE.Mesh(new THREE.BoxGeometry(11, 0.2, 22), m(0x8b8b86));
  apron.position.set(-W / 2 - 5.2, 0.4, -2);
  scene.add(apron);
  // apron lane markings
  for (let i = 0; i < 5; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 3.2), m(0xe6e2d2));
    line.position.set(-W / 2 - 2.6, 0.52, -8 + i * 3.6);
    scene.add(line);
  }
  const AX = -W / 2 - 3.4;            // the aircraft sits 3.4 m beyond the glass
  const body = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 15, 18), m(0xf2f2f2));
  body.rotation.x = Math.PI / 2;
  body.position.set(AX, 3.4, 1.0);
  scene.add(body);
  // grey belly, so the tube does not read as a plain white slab
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(2.02, 2.02, 15, 18, 1, true, Math.PI, Math.PI), m(0xa9aeb3));
  belly.rotation.x = Math.PI / 2;
  belly.position.set(AX, 3.4, 1.0);
  scene.add(belly);
  // the window line: a dark stripe down the cabin
  const winBand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 12.6), m(0x2a3138));
  winBand.position.set(AX + 1.95, 4.0, 1.0);
  scene.add(winBand);
  for (let i = 0; i < 16; i++) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.26, 0.26), m(0x1d2429));
    win.position.set(AX + 2.02, 4.0, -4.6 + i * 0.78);
    scene.add(win);
  }
  // red cheat line along the cabin
  const cheat = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 13.4), m(0xb03a34));
  cheat.position.set(AX + 1.96, 2.9, 1.0);
  scene.add(cheat);
  // tail: a swept fin, a proper triangle, seated on a tail cone
  const cone = new THREE.Mesh(new THREE.ConeGeometry(2.0, 3.2, 18), m(0xf2f2f2));
  cone.rotation.x = Math.PI / 2;
  cone.position.set(AX, 3.4, -8.6);
  scene.add(cone);
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0); finShape.lineTo(0, 4.6); finShape.lineTo(3.0, 0); finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.3, bevelEnabled: false });
  const fin = new THREE.Mesh(finGeo, m(0xb03a34));
  fin.rotation.y = Math.PI / 2;
  fin.position.set(AX + 0.15, 4.6, -6.9);
  scene.add(fin);
  const bandShape = new THREE.Shape();
  bandShape.moveTo(0.1, 1.9); bandShape.lineTo(0.1, 2.7); bandShape.lineTo(1.35, 1.9); bandShape.closePath();
  const bandGeo = new THREE.ExtrudeGeometry(bandShape, { depth: 0.34, bevelEnabled: false });
  const finBand = new THREE.Mesh(bandGeo, m(0xf2f2f2));
  finBand.rotation.y = Math.PI / 2;
  finBand.position.set(AX + 0.13, 4.6, -6.9);
  scene.add(finBand);
  const stab = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 5.4), m(0xe8e8ea));
  stab.position.set(AX, 3.6, -8.4);
  scene.add(stab);
  // nose cone
  const nose = new THREE.Mesh(new THREE.ConeGeometry(2.0, 3.0, 18), m(0xf2f2f2));
  nose.rotation.x = -Math.PI / 2;
  nose.position.set(AX, 3.4, 9.8);
  scene.add(nose);
  // engine under the wing
  const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 3.4, 14), m(0xd8d8da));
  engine.rotation.x = Math.PI / 2;
  engine.position.set(AX + 2.4, 1.7, 2.6);
  scene.add(engine);
  const intake = new THREE.Mesh(new THREE.CircleGeometry(0.82, 14), m(0x232a30));
  intake.rotation.y = Math.PI / 2;
  intake.position.set(AX + 2.42, 1.7, 4.32);
  scene.add(intake);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.3, 6.0), m(0xe4e4e6));
  wing.position.set(AX + 1.0, 2.6, 1.0);
  wing.rotation.z = -0.06;
  scene.add(wing);
  // gear
  [[-5.2], [3.6]].forEach(([z]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.5, 8), m(0x8c9196));
    leg.position.set(AX + 0.6, 1.6, z);
    scene.add(leg);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.3, 12), m(0x24282c));
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(AX + 0.6, 0.85, z);
    scene.add(wheel);
  });
  // a jet bridge reaching the front door, so the aircraft is parked, not floating
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 1.6), m(0xc8c4b8));
  bridge.position.set(-W / 2 - 1.3, 2.6, 6.2);
  scene.add(bridge);
  // the sky backdrop, far beyond everything
  const skyFar = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), new THREE.MeshBasicMaterial({ color: 0xdceaf4 }));
  skyFar.rotation.y = Math.PI / 2;
  skyFar.position.set(-W / 2 - 40, 8, 0);
  scene.add(skyFar);

  // check-in desks along the back wall, with screens and a bag belt behind each
  for (let i = 0; i < 6; i++) {
    const x = -9.5 + i * 3.8;
    box(x, 0.55, -D / 2 + 1.5, 3.0, 1.1, 0.9, m(0xb8b2a6));
    box(x, 1.14, -D / 2 + 1.5, 3.2, 0.08, 1.1, m(0xd8d2c6));
    box(x, 1.75, -D / 2 + 1.05, 0.5, 0.5, 0.1, new THREE.MeshBasicMaterial({ color: 0x2a3a48 }));
    box(x, 2.35, -D / 2 + 0.7, 3.4, 0.5, 0.1, new THREE.MeshBasicMaterial({ color: 0x1f4a6a }));
    box(x, 2.05, -D / 2 + 0.8, 0.12, 1.0, 0.12, metal);
  }

  // the departure board hanging over the middle of the hall
  const boardY = 6.4;
  box(0, boardY, -2.0, 8.0, 2.0, 0.25, m(0x1a2230));
  [-0.6, -0.15, 0.3, 0.75].forEach((o) => {
    box(0, boardY + o, -1.86, 7.4, 0.18, 0.04, new THREE.MeshBasicMaterial({ color: 0xd8e4a0 }));
  });
  box(-2.4, boardY + 1.15, -2.0, 0.06, 0.5, 0.06, metal);
  box(2.4, boardY + 1.15, -2.0, 0.06, 0.5, 0.06, metal);
  // a lit sign over the check-in row, so the wall above the desks is not blank
  const sc2 = document.createElement('canvas');
  sc2.width = 512;
  sc2.height = 128;
  const sg2 = sc2.getContext('2d');
  sg2.fillStyle = '#1f4a6a';
  sg2.fillRect(0, 0, 512, 128);
  sg2.fillStyle = '#f4efe2';
  sg2.font = 'bold 54px sans-serif';
  sg2.textAlign = 'center';
  sg2.textBaseline = 'middle';
  sg2.fillText('تسجيل المغادرة', 256, 48);
  sg2.font = 'bold 26px sans-serif';
  sg2.fillText('CHECK-IN', 256, 96);
  const sTex2 = new THREE.CanvasTexture(sc2);
  sTex2.colorSpace = THREE.SRGBColorSpace;
  const checkSign = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 1.8),
    new THREE.MeshBasicMaterial({ map: sTex2 })
  );
  checkSign.position.set(0, 3.6, -D / 2 + 0.24);
  scene.add(checkSign);

  // seating: two blocks of benches either side of the walkway, brought in close to the middle so
  // they read from the door
  [-1, 1].forEach((s) => {
    for (let r = 0; r < 3; r++) {
      const z = 1.6 + r * 1.9;
      for (let c = 0; c < 4; c++) {
        const x = s * (1.5 + c * 0.62);
        box(x, 0.45, z, 0.56, 0.1, 1.6, m(0x3a4a5a));
        box(x, 0.72, z - 0.7, 0.56, 0.5, 0.1, m(0x3a4a5a));
      }
    }
  });
  // luggage trolleys in the walkway, so the middle of the hall is not bare floor
  [[-0.9, 4.6], [0.9, 1.4]].forEach(([tx, tz]) => {
    box(tx, 0.28, tz, 0.6, 0.06, 0.95, m(0x8a9096));
    box(tx, 0.9, tz - 0.4, 0.55, 0.7, 0.35, m(0x6a5a48));
    box(tx, 0.9, tz + 0.1, 0.5, 0.5, 0.3, m(0x8a3a34));
    [[-0.25, -0.4], [0.25, -0.4], [-0.25, 0.4], [0.25, 0.4]].forEach(([ox, oz]) => {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 8), dark);
      w.rotation.z = Math.PI / 2;
      w.position.set(tx + ox, 0.09, tz + oz);
      scene.add(w);
    });
  });

  // stanchions and belts guiding the queue
  for (let i = 0; i < 4; i++) {
    const x = -8.0 + i * 1.8;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.0, 8), metal);
    post.position.set(x, 0.5, 4.4);
    scene.add(post);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 10), metal);
    base.position.set(x, 0.03, 4.4);
    scene.add(base);
    if (i < 3) {
      const belt = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.07, 0.02), m(0x8a3a4a));
      belt.position.set(x + 0.9, 0.9, 4.4);
      scene.add(belt);
    }
  }

  // ceiling lights and a few downlight pools
  [[-6, 2], [0, 2], [6, 2], [-6, -6], [6, -6]].forEach(([x, z]) => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.08, 1.0), new THREE.MeshBasicMaterial({ color: 0xfff8e8 }));
    panel.position.set(x, H - 0.22, z);
    scene.add(panel);
  });
  [[-6, 0], [6, 0]].forEach(([x, z]) => {
    const lamp = new THREE.PointLight(0xfff2d8, 0.6, 24, 1.4);
    lamp.position.set(x, H - 1.0, z);
    scene.add(lamp);
  });

  addVestibule(scene, { D, doorW, H: 6.5 });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -D / 2 + 5.0);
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
    ring.scale.setScalar(1 + Math.sin(t * 2.3) * 0.05);
  };

  return {
    scene,
    bounds,
    camDist: 13,
    hotspot: { x: 0, z: -D / 2 + 5.0, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
