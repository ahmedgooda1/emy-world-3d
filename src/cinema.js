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
  // The screen was a painted mountain range, which reads as a picture hanging in a hall rather
  // than as a film. It is now a title card for the film the place blurb names, «حدوتة»: a dusk
  // sky, a Cairo skyline of domes and minarets, the title, and grain over it.
  const sc = document.createElement('canvas');
  sc.width = 384;
  sc.height = 216;
  const sg = sc.getContext('2d');
  const grad = sg.createLinearGradient(0, 0, 0, 150);
  grad.addColorStop(0, '#20304a');
  grad.addColorStop(0.45, '#5d6f86');
  grad.addColorStop(0.8, '#c99a6a');
  grad.addColorStop(1, '#e8c79a');
  sg.fillStyle = grad;
  sg.fillRect(0, 0, 384, 216);
  sg.fillStyle = 'rgba(255,246,224,0.9)';
  sg.beginPath();
  sg.arc(300, 52, 15, 0, Math.PI * 2);
  sg.fill();
  sg.fillStyle = 'rgba(24,22,30,0.92)';
  sg.fillRect(0, 150, 384, 66);
  for (let i = 0; i < 12; i++) {
    const bx = i * 34 - 6;
    const bh = 22 + ((i * 37) % 46);
    sg.fillRect(bx, 150 - bh, 28, bh + 6);
  }
  [70, 210].forEach((dx) => {
    sg.beginPath();
    sg.arc(dx, 150, 26, Math.PI, 0);
    sg.fill();
    sg.fillRect(dx - 3, 62, 6, 62);
    sg.beginPath();
    sg.arc(dx, 60, 5, 0, Math.PI * 2);
    sg.fill();
  });
  sg.fillStyle = 'rgba(255,214,140,0.85)';
  for (let i = 0; i < 40; i++) {
    const wx = 8 + ((i * 53) % 368);
    const wy = 158 + ((i * 29) % 48);
    sg.fillRect(wx, wy, 3, 4);
  }
  sg.fillStyle = 'rgba(10,8,12,0.55)';
  sg.fillRect(0, 84, 384, 46);
  sg.fillStyle = '#f6ead2';
  sg.textAlign = 'center';
  sg.textBaseline = 'middle';
  sg.direction = 'rtl';
  sg.font = '700 34px Tajawal, "Noto Kufi Arabic", "Geeza Pro", system-ui, sans-serif';
  sg.fillText('حدوتة', 192, 106);
  sg.fillStyle = 'rgba(246,234,210,0.75)';
  sg.font = '400 11px Tajawal, "Noto Kufi Arabic", system-ui, sans-serif';
  sg.fillText('قصة من وسط البلد', 192, 126);
  for (let i = 0; i < 900; i++) {
    sg.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.07)';
    sg.fillRect(Math.random() * 384, Math.random() * 216, 1, 1);
  }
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

  // a pelmet across the top of the screen, so the curtain and the screen meet something
  box(0, 6.75, -D / 2 + 0.8, 11.6, 0.5, 0.34, m(0x5e1f28));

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

  // aisle step lights: one warm strip each side of the centre aisle on every tier, which is
  // what makes a raked auditorium read as raked from the back
  const stepLightMat = new THREE.MeshBasicMaterial({ color: 0xffcf8a });
  for (let r = 0; r < rows; r++) {
    const y = r * rise;
    const z = z0 + r * rowDepth - rowDepth / 2 + 0.08;
    [-1, 1].forEach((sgn) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.04, 0.34), stepLightMat);
      // the aisle half-width, written out: `aisle` is declared below this block and reading it
      // here threw a temporal-dead-zone error that killed the whole interior on entry
      strip.position.set(sgn * 0.97, y + 0.19, z);
      scene.add(strip);
    });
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

  // ---- the audience. An auditorium with ninety empty seats is a room, not a cinema: the film
  // is running, so there are people watching it. Instanced like the seats, so sixty of them cost
  // two more draw calls. Front rows are thinner than the back, and there are gaps, because a
  // full block of identical heads reads as a pattern.
  const SHIRTS = [0x3a4a6a, 0x6a3a3a, 0xd8d2c2, 0x2f4a3a, 0x8a6a3a, 0x4a3a5a, 0x9a8a7a, 0x2a2a30, 0x7a5a6a, 0xb0a48a];
  const HAIRS = [0x1a1410, 0x2a1e16, 0x101010, 0x3a2a1a, 0x5a5a5a];
  const sitting = [];
  for (let r = 0; r < rows; r++) {
    for (let b = 0; b < 2; b++) {
      const s = b === 0 ? -1 : 1;
      for (let c = 0; c < perBlock; c++) {
        // a fixed scatter, not Math.random, so the room looks the same on every visit
        const h = (r * 37 + b * 19 + c * 13 + 7) % 100;
        const dense = r >= 4 ? 74 : 42;
        if (h < dense) {
          sitting.push({
            x: s * (aisle / 2 + 0.29 + c * 0.86),
            y: r * rise,
            z: z0 + r * rowDepth + 0.35,
            shirt: SHIRTS[(r * 3 + c * 5 + b) % SHIRTS.length],
            hair: HAIRS[(r + c * 2 + b) % HAIRS.length],
          });
        }
      }
    }
  }
  const torsoGeo = new THREE.BoxGeometry(0.44, 0.62, 0.3);
  const torsoMat = m(0xe8e2d4, { roughness: 0.95 });
  const audHeadGeo = new THREE.SphereGeometry(0.15, 10, 8);
  const audHeadMat = m(0x9a6a44, { roughness: 0.9 });
  const audHairGeo = new THREE.SphereGeometry(0.155, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  const audHairMat = m(0x1a1410, { roughness: 0.95 });
  const bodies = new THREE.InstancedMesh(torsoGeo, torsoMat, sitting.length);
  const skulls = new THREE.InstancedMesh(audHeadGeo, audHeadMat, sitting.length);
  const hairs = new THREE.InstancedMesh(audHairGeo, audHairMat, sitting.length);
  const col = new THREE.Color();
  sitting.forEach((p, i) => {
    // heads have to clear the seat back (its top is at +1.33) or the audience disappears
    // behind its own seats: shoulders at 1.12, head at 1.54
    mat4.makeTranslation(p.x, p.y + 1.12, p.z + 0.02);
    bodies.setMatrixAt(i, mat4);
    mat4.makeTranslation(p.x, p.y + 1.54, p.z + 0.02);
    skulls.setMatrixAt(i, mat4);
    mat4.makeTranslation(p.x, p.y + 1.56, p.z + 0.02);
    hairs.setMatrixAt(i, mat4);
    bodies.setColorAt(i, col.setHex(p.shirt));
    hairs.setColorAt(i, col.setHex(p.hair));
  });
  [bodies, skulls, hairs].forEach((mesh) => {
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    scene.add(mesh);
  });

  // two latecomers coming down the aisle with their tickets, and the usher who let them in:
  // something moving in the room, so it is not a photograph
  const walker = (shirt, hair) => {
    const g = new THREE.Group();
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.52, 0.24), m(shirt));
    torso.position.y = 0.82;
    g.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), m(0x9a6a44));
    head.position.y = 1.2;
    g.add(head);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.135, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), m(hair));
    cap.position.y = 1.22;
    g.add(cap);
    [-1, 1].forEach((s) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.56, 0.14), m(0x2e3440));
      leg.position.set(s * 0.09, 0.28, 0);
      g.add(leg);
    });
    scene.add(g);
    return g;
  };
  const usher = walker(0x8a1f2a, 0x1a1410);
  usher.position.set(-0.75, 0, z0 + rows * rowDepth + 1.4);
  const late1 = walker(0x2f4a6a, 0x1a1410);
  const late2 = walker(0x8a6a3a, 0x2a1e16);
  late2.position.set(0.8, 0, z0 + rows * rowDepth + 2.0);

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
      // a warm sconce on the face of each pilaster: the walls were flat brown from the aisle
      const sconce = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 0.3, 10),
        new THREE.MeshStandardMaterial({ color: 0xffd9a4, emissive: 0xffab52, emissiveIntensity: 1.3, roughness: 0.6 })
      );
      sconce.position.set(s * (W / 2 - 0.42), 2.75, z);
      scene.add(sconce);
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
    // the projector is running: a slow breath plus a faster flicker on the screen's own light
    const flick = 0.96 + Math.sin(t * 1.7) * 0.02 + Math.sin(t * 9.3) * 0.015;
    screen.material.color.setScalar(flick);
    glow.intensity = 1.5 * (0.95 + Math.sin(t * 2.3) * 0.05);
    // the latecomers walk down the aisle and settle, then start again: slow, quiet, looping
    const walk = (t * 0.35) % 14;
    const zTop = z0 + rows * rowDepth + 2.0;
    late1.position.z = zTop - walk * 0.9;
    late1.position.x = -0.55;
    late1.rotation.y = Math.PI;
    late2.position.z = zTop - walk * 0.9 + 0.35;
    late2.position.x = 0.6;
    late2.rotation.y = Math.PI;
    usher.rotation.y = Math.PI + Math.sin(t * 0.6) * 0.25;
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
