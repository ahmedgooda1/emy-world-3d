import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- the cinema
// One auditorium: a big screen with a curtain either side, a raked bank of red seats on a stepped
// floor, dark panelled side walls, and a ceiling of small downlights.

const W = 16;
const D = 24;
const H = 9;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.02, ...extra });
}

export function buildCinema(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1c1a19);
  scene.fog = new THREE.Fog(0x1c1a19, 30, 52);

  scene.add(new THREE.AmbientLight(0xfff0dc, 2.1));
  scene.add(new THREE.HemisphereLight(0xbccddc, 0x3a302a, 1.15));

  const floorMat = m(0x474138);
  const wallMat = m(0x4a443c);
  const panelMat = m(0x5a5044);
  const dark = m(0x1a1817);

  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.2, D), floorMat);
  floor.position.y = -0.1;
  scene.add(floor);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  box(0, H / 2, -D / 2, W, H, 0.4, wallMat);
  box(-W / 2, H / 2, 0, 0.4, H, D, wallMat);
  box(W / 2, H / 2, 0, 0.4, H, D, wallMat);
  const doorW = 3.0;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.4, wallMat);
  });
  box(0, H - 0.5, D / 2, doorW, 1.0, 0.4, wallMat);
  box(0, H, 0, W, 0.3, D, m(0x37312c));
  // ceiling coffers: the flat black lid read as a void in the doorway frame
  [-7, -1, 5].forEach((cz) => {
    [-4.4, 4.4].forEach((cx) => {
      box(cx, H - 0.12, cz, 6.6, 0.06, 5.4, m(0x453d35));
    });
  });

  // the entrance walkway read as a black void from the doorway: one warm downlight over it
  const walkLight = new THREE.PointLight(0xffe2b8, 1.15, 18, 1.5);
  walkLight.position.set(0, H - 1.8, 8.4);
  scene.add(walkLight);

  // and a runner, so the walkway the door opens onto has an edge instead of being a dark void
  const runnerEdge = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.02, 5.4), m(0xb9a06a));
  runnerEdge.position.set(0, 0.01, 9.25);
  scene.add(runnerEdge);
  const runner = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.03, 5.26), m(0x6b2730));
  runner.position.set(0, 0.025, 9.25);
  scene.add(runner);
  // the near end of the walkway was still unlit floor: one more lamp over it
  const walkLight2 = new THREE.PointLight(0xffe2b8, 0.95, 14, 1.4);
  walkLight2.position.set(0, H - 2.6, 10.9);
  scene.add(walkLight2);

  // the screen: the light in the auditorium comes off it
  const sc = document.createElement('canvas');
  sc.width = 128;
  sc.height = 72;
  const sg = sc.getContext('2d');
  const grad = sg.createLinearGradient(0, 0, 0, 72);
  grad.addColorStop(0, '#3d5a72');
  grad.addColorStop(0.55, '#8fa6b4');
  grad.addColorStop(1, '#d8c9a8');
  sg.fillStyle = grad;
  sg.fillRect(0, 0, 128, 72);
  sg.fillStyle = 'rgba(30,40,50,0.55)';
  sg.beginPath();
  sg.moveTo(0, 72);
  sg.lineTo(38, 30);
  sg.lineTo(74, 58);
  sg.lineTo(128, 20);
  sg.lineTo(128, 72);
  sg.closePath();
  sg.fill();
  sg.fillStyle = 'rgba(255,244,220,0.85)';
  sg.beginPath();
  sg.arc(96, 22, 7, 0, Math.PI * 2);
  sg.fill();
  const screenTex = new THREE.CanvasTexture(sc);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(10.4, 5.4),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  screen.position.set(0, 3.5, -D / 2 + 0.55);
  scene.add(screen);
  box(0, 3.5, -D / 2 + 0.42, 11.2, 6.2, 0.2, dark);
  box(0, 0.55, -D / 2 + 0.5, 11.2, 0.9, 0.6, dark);
  const glow = new THREE.PointLight(0xbfd8ea, 1.5, 30, 1.6);
  glow.position.set(0, 3.6, -D / 2 + 2.2);
  scene.add(glow);

  // curtains either side of the screen
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 4; i++) {
      const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 6.4, 8), m(0x7a2a34));
      fold.position.set(s * (5.4 + i * 0.42), 3.4, -D / 2 + 0.75);
      scene.add(fold);
    }
  });

  // the raked floor: nine tiers stepping up away from the screen
  const rows = 8;
  const rowDepth = 1.7;
  const rise = 0.12;
  const z0 = -D / 2 + 6.2;
  for (let r = 0; r < rows; r++) {
    const y = r * rise;
    const z = z0 + r * rowDepth;
    const step = new THREE.Mesh(new THREE.BoxGeometry(W - 1.2, y + 0.4, rowDepth), floorMat);
    step.position.set(0, (y + 0.4) / 2 - 0.2, z);
    scene.add(step);
    const nosing = new THREE.Mesh(new THREE.BoxGeometry(W - 1.4, 0.05, 0.1), new THREE.MeshBasicMaterial({ color: 0x9a8a68 }));
    nosing.position.set(0, y + 0.2, z - rowDepth / 2 + 0.06);
    scene.add(nosing);
  }

  // the seats: instanced, so 90 seats cost three draw calls
  const perBlock = 5;
  const aisle = 1.9; // a centre aisle: the entrance view runs straight down it to the screen
  const cols = perBlock * 2;
  const seatMat = m(0x8a2f3a, { roughness: 0.95 });
  const seatGeo = new THREE.BoxGeometry(0.58, 0.14, 0.5);
  const backGeo = new THREE.BoxGeometry(0.58, 0.62, 0.12);
  const headGeo = new THREE.BoxGeometry(0.5, 0.18, 0.1);
  const headMat = m(0xa8414c, { roughness: 0.95 });
  const seats = new THREE.InstancedMesh(seatGeo, seatMat, rows * cols);
  const backs = new THREE.InstancedMesh(backGeo, seatMat, rows * cols);
  const heads = new THREE.InstancedMesh(headGeo, headMat, rows * cols);
  // armrests between the seats: without them a block of seats reads as one red mass
  const armGeo = new THREE.BoxGeometry(0.11, 0.44, 0.52);
  const armMat = m(0x2b1a1d, { roughness: 0.95 });
  const arms = new THREE.InstancedMesh(armGeo, armMat, rows * 2 * (perBlock + 1));
  const mat4 = new THREE.Matrix4();
  let n = 0;
  for (let r = 0; r < rows; r++) {
    const y = r * rise;
    const z = z0 + r * rowDepth + 0.35;
    for (let b = 0; b < 2; b++) {
      const s = b === 0 ? -1 : 1;
      for (let c = 0; c <= perBlock; c++) {
        const ax = s * (aisle / 2 + c * 0.86);
        mat4.makeTranslation(ax, y + 0.76, z + 0.05);
        arms.setMatrixAt(r * 2 * (perBlock + 1) + b * (perBlock + 1) + c, mat4);
      }
      for (let c = 0; c < perBlock; c++) {
        const x = s * (aisle / 2 + 0.29 + c * 0.86);
        mat4.makeTranslation(x, y + 0.55, z);
        seats.setMatrixAt(n, mat4);
        mat4.makeTranslation(x, y + 0.9, z + 0.26);
        backs.setMatrixAt(n, mat4);
        mat4.makeTranslation(x, y + 1.24, z + 0.28);
        heads.setMatrixAt(n, mat4);
        n++;
      }
    }
  }
  [seats, backs, heads, arms].forEach((mesh) => {
    mesh.instanceMatrix.needsUpdate = true;
    scene.add(mesh);
  });

  // side walls: acoustic panels between pilasters
  [-1, 1].forEach((s) => {
    const wash = new THREE.PointLight(0xffe0b4, 0.55, 22, 1.5);
    wash.position.set(s * (W / 2 - 1.2), 4.6, 0);
    scene.add(wash);
    for (let i = 0; i < 7; i++) {
      const z = -D / 2 + 2.4 + i * 3.1;
      box(s * (W / 2 - 0.35), 3.4, z, 0.3, 4.4, 2.2, panelMat);
    }
    for (let i = 0; i < 8; i++) {
      const z = -D / 2 + 1.6 + i * 3.0;
      box(s * (W / 2 - 0.2), 3.4, z, 0.18, 6.4, 0.3, dark);
    }
  });

  // ceiling downlights
  [-6, 0, 6].forEach((z) => {
    [-3.4, 3.4].forEach((x) => {
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.28, 12), new THREE.MeshBasicMaterial({ color: 0xffe9c0 }));
      disc.rotation.x = Math.PI / 2;
      disc.position.set(x, H - 0.18, z);
      scene.add(disc);
    });
    const lamp = new THREE.PointLight(0xffdcae, 0.5, 18, 1.6);
    lamp.position.set(0, H - 0.8, z);
    scene.add(lamp);
  });

  addVestibule(scene, { D, doorW, H: 6.5 });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, z0 - 1.7);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 1.85, 28),
    new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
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
    ring.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05);
  };

  return {
    scene,
    bounds,
    camDist: 12,
    hotspot: { x: 0, z: z0 - 1.7, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
