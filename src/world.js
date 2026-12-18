import * as THREE from 'three';
import { PLACES } from './data/places.js';
import { signTexture, windowTexture, sideWindowTexture, plasterTexture, sandTexture, stoneTexture } from './signs.js';

export const S = 1.0; // map units -> 3D metres
export const FACADE_ASPECT = 560 / 434; // cropped painted facade, width / height

const texLoader = new THREE.TextureLoader();
let pendingTex = 0;
let readyResolve;
const ready = new Promise((res) => { readyResolve = res; });

function loadPlate(url) {
  pendingTex += 1;
  const t = texLoader.load(url, () => {
    pendingTex -= 1;
    if (pendingTex === 0) readyResolve();
  });
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const matCache = new Map();
function mat(color, extra = {}) {
  const key = color + JSON.stringify(extra);
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...extra }));
  }
  return matCache.get(key);
}

function box(w, h, d, color, extra) {
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, extra));
}

const PALETTE = {
  sand: 0xead6ae,
  stone: 0xd9c7a4,
  wall: 0xe4d3b2,
  ink: 0x2b1b3a,
  gold: 0xe2b25f,
  cream: 0xfff6e2,
  rose: 0xd65c80,
  cinemaGold: 0xe2b25f,
};

const CFG = {
  cinema: { w: 16, d: 14, h: 9, color: 0xd9b382, kind: 'cinema' },
  gem: { w: 26, d: 20, h: 14, color: 0xe6d6b8, kind: 'museum' },
  pyramids: { w: 38, d: 28, h: 0, color: PALETTE.sand, kind: 'pyramids', open: true },
  mosque: { w: 16, d: 16, h: 9, color: 0xeadfc4, kind: 'mosque' },
  uni: { w: 20, d: 14, h: 10, color: 0xe0cba8, kind: 'arches' },
  dorm: { w: 14, d: 12, h: 18, color: 0xd9c6a6, kind: 'tower' },
  ashrafco: { w: 14, d: 12, h: 7, color: 0xc9bba6, kind: 'warehouse' },
  villa: { w: 14, d: 12, h: 7, color: 0xf0e2c8, kind: 'villa' },
  cafe: { w: 12, d: 10, h: 6, color: 0xd9a97a, kind: 'cafe' },
  park: { w: 34, d: 28, h: 0, kind: 'fair', open: true },
  mall: { w: 18, d: 14, h: 12, color: 0xe6d6bc, kind: 'mall' },
  nile: { w: 40, d: 26, h: 0, kind: 'nile', open: true },
  party: { w: 22, d: 16, h: 0, kind: 'stage', open: true },
  rest: { w: 14, d: 12, h: 7, color: 0xdcb894, kind: 'generic' },
  zoo: { w: 24, d: 18, h: 5, color: 0xd6c6a4, kind: 'zoo', open: true },
  station: { w: 16, d: 14, h: 6, color: 0xcfc6b4, kind: 'gas', open: true },
  bday: { w: 13, d: 11, h: 7, color: 0xe8cdb4, kind: 'generic' },
  tower: { w: 12, d: 12, h: 40, color: 0xe0d2b6, kind: 'cairoTower' },
  wed: { w: 20, d: 16, h: 5, color: 0xe6d6b8, kind: 'garden', open: true },
  flat: { w: 13, d: 11, h: 14, color: 0xd8c8ac, kind: 'tower' },
  train: { w: 24, d: 16, h: 11, color: 0xe2d3b6, kind: 'hall' },
  airport: { w: 28, d: 18, h: 11, color: 0xded2c0, kind: 'hall' },
};

function windowMaterial(w, h, tint) {
  const tex = windowTexture().clone();
  tex.needsUpdate = true;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(Math.max(1, Math.round(w / 5)), Math.max(1, Math.round(h / 5)));
  return new THREE.MeshStandardMaterial({ color: tint, map: tex, roughness: 0.85, metalness: 0 });
}

function signPanel(text, w = 6, h = 1.5, opts = {}) {
  const tex = signTexture(text, opts);
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })
  );
  return m;
}

function palm(height = 5) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, height, 6), mat(0x9a7550));
  trunk.position.y = height / 2;
  g.add(trunk);
  const frondMat = mat(0x5f8a45, { side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) {
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.42, 2.6, 4), frondMat);
    frond.position.y = height - 0.2;
    frond.rotation.z = Math.PI * 0.42;
    frond.rotation.y = (i / 6) * Math.PI * 2;
    frond.position.x = Math.cos((i / 6) * Math.PI * 2) * 0.9;
    frond.position.z = Math.sin((i / 6) * Math.PI * 2) * 0.9;
    frond.rotation.x = 0;
    g.add(frond);
  }
  return g;
}

function lampPost() {
  const g = new THREE.Group();
  const dark = mat(0x33303a);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.34, 10), dark);
  base.position.y = 0.17;
  g.add(base);
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, 2.45, 10), dark);
  column.position.y = 1.52;
  g.add(column);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.10, 10), dark);
  collar.position.y = 2.70;
  g.add(collar);
  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.105, 0.20, 6),
    new THREE.MeshStandardMaterial({
      color: 0x7a3f12,
      emissive: 0xff9d3c,
      emissiveIntensity: 1.15,
      roughness: 0.45,
      metalness: 0,
    })
  );
  // a faint pool of light on the pavement, so the lamp belongs to the street
  const pool = new THREE.Mesh(
    new THREE.CircleGeometry(1.5, 18),
    new THREE.MeshBasicMaterial({ color: 0xffb45e, transparent: true, opacity: 0.10, depthWrite: false })
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.02;
  glass.position.y = 2.86;
  g.add(glass);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.12, 6), dark);
  cap.position.y = 3.01;
  g.add(cap);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), dark);
  finial.position.y = 3.10;
  g.add(finial);
  g.add(pool);
  return g;
}

function car(color) {
  const g = new THREE.Group();
  const body = box(1.7, 0.62, 3.6, color);
  body.position.y = 0.62;
  g.add(body);
  const cabin = box(1.5, 0.55, 1.8, 0x2b1b3a);
  cabin.position.y = 1.15;
  cabin.position.z = -0.15;
  g.add(cabin);
  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 10);
  const wheelMat = mat(0x1d1a22);
  [[0.82, 1.15], [-0.82, 1.15], [0.82, -1.15], [-0.82, -1.15]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(x, 0.32, z);
    g.add(w);
  });
  return g;
}

export function buildWorld(scene) {
  const colliders = [];
  const walkables = [];
  const places = new Map();
  const animated = [];

  // ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(900, 900),
    new THREE.MeshStandardMaterial({ color: PALETTE.sand, map: sandTexture(), roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.name = 'ground';
  ground.receiveShadow = true;
  scene.add(ground);

  const addCollider = (cx, cz, w, d) => {
    colliders.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2 });
  };

  for (const p of PLACES) {
    const cfg = CFG[p.id] || { w: 14, d: 12, h: 8, color: PALETTE.wall, kind: 'generic' };
    const cx = p.x * S;
    const cz = p.z * S;
    const group = new THREE.Group();
    group.position.set(cx, 0.12, cz);
    scene.add(group);

    // stone plaza pad
    const padW = cfg.w + 6;
    const padD = cfg.d + 6;
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(padW, 0.12, padD),
      new THREE.MeshStandardMaterial({ color: 0xcbb392, map: stoneTexture(), roughness: 1 })
    );
    pad.position.set(cx, 0.06, cz);
    scene.add(pad);
    walkables.push({ minX: cx - padW / 2, maxX: cx + padW / 2, minZ: cz - padD / 2, maxZ: cz + padD / 2, h: 0.12 });

    // kerb edge
    const kerb = new THREE.Mesh(new THREE.BoxGeometry(padW + 0.4, 0.18, padD + 0.4), mat(0xc4ae86));
    kerb.position.set(cx, 0.09, cz);
    kerb.renderOrder = -1;
    scene.add(kerb);

    const d = cfg.d, h = cfg.h;
    const facadeTex = h > 0 && p.facade ? loadPlate(import.meta.env.BASE_URL + p.facade) : null;
    const w = facadeTex ? h * FACADE_ASPECT : cfg.w;

    if (h > 0) {
      if (facadeTex) {
        // the approved painted facade carries the Arabic name and the whole front;
        // the sides and roof continue the plate's sandstone so the block has real depth
        const plasterTex = plasterTexture().clone();
        plasterTex.needsUpdate = true;
        plasterTex.wrapS = plasterTex.wrapT = THREE.RepeatWrapping;
        plasterTex.repeat.set(Math.max(1, d / 9), Math.max(1, h / 9));
        const side = new THREE.MeshStandardMaterial({ color: 0xf0e0c2, map: plasterTex, roughness: 0.95 });
        const roof = mat(0x9a7f5c);
        const front = new THREE.MeshBasicMaterial({ map: facadeTex, toneMapped: false });
        const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, roof, side, front, side]);
        body.position.y = h / 2;
        group.add(body);

        // corner pilasters hide the plate's edge and give the front a return
        [-1, 1].forEach((sx) => {
          const pil = box(0.7, h, 0.7, 0xd6bd97);
          pil.position.set(sx * (w / 2 - 0.1), h / 2, d / 2 - 0.36);
          group.add(pil);
        });

        // punched windows and sills down both side walls, at a rhythm a real facade has
        const rows = h > 12 ? 4 : 3;
        const cols = Math.max(3, Math.floor(d / 2.6));
        [-1, 1].forEach((sx) => {
          for (let r = 0; r < rows; r++) {
            const wy = 2.6 + r * ((h - 3.6) / Math.max(1, rows - 1));
            for (let c = 0; c < cols; c++) {
              const wz = -d / 2 + (d / (cols + 1)) * (c + 1);
              const variant = (r + c) % 3 === 1 ? 'shutters' : (r + c) % 3 === 2 ? 'mashrabiya' : 'plain';
              const winTex = sideWindowTexture(variant);
              const winMat = new THREE.MeshStandardMaterial({ map: winTex, roughness: 0.55, metalness: 0.05 });
              const win = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.55, 1.15), winMat);
              win.position.set(sx * (w / 2 + 0.04), wy, wz);
              group.add(win);
              const sill = box(0.3, 0.12, 1.35, 0xe8d4ae);
              sill.position.set(sx * (w / 2 + 0.08), wy - 0.84, wz);
              group.add(sill);
            }
          }
        });

        // stone base course, so the block sits on something
        const base = box(w + 0.24, 1.0, d + 0.24, 0xbda37c);
        base.position.y = 0.5;
        group.add(base);

        // parapet and roof slab
        const cornice = box(w + 0.9, 0.75, d + 0.9, 0xe8d4ae);
        cornice.position.y = h + 0.3;
        group.add(cornice);
        const roofSlab = box(w + 0.2, 0.3, d + 0.2, 0x8b6f4d);
        roofSlab.position.y = h + 0.8;
        group.add(roofSlab);

        // plinth so the building sits on the plaza instead of being pasted on it
        const plinth = box(w + 0.5, 0.7, d + 0.5, 0xb99f78);
        plinth.position.y = 0.35;
        group.add(plinth);

        const stoop = box(w + 1.4, 0.3, 1.6, 0xdcc9a4);
        stoop.position.set(0, 0.15, d / 2 + 0.7);
        group.add(stoop);
        const shadowLine = box(w + 1.4, 0.06, 1.65, 0x8d7350);
        shadowLine.position.set(0, 0.03, d / 2 + 0.7);
        group.add(shadowLine);
      } else {
        const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), windowMaterial(w, h, cfg.color));
        body.position.y = h / 2;
        group.add(body);
        const cornice = box(w + 0.6, 0.5, d + 0.6, 0xf3e6c8);
        cornice.position.y = h + 0.2;
        group.add(cornice);
      }
      addCollider(cx, cz, w, d);
    }

    if (!facadeTex) {
      // sign on the front face (the painted plates already carry their name)
      // a shop nameplate, not a billboard: a 6.5 m plate filled the phone screen at street level
      const signW = Math.min(w * 0.2, 2.6);
      const sign = signPanel(p.name, signW, signW * 0.26);
      sign.position.set(0, h > 0 ? Math.min(h * 0.62, h - 1.6) : 2.2, d / 2 + 0.22);
      group.add(sign);
      const signBack = box(signW + 0.3, signW * 0.26 + 0.3, 0.12, PALETTE.ink);
      signBack.position.set(0, sign.position.y, d / 2 + 0.06);
      group.add(signBack);
    }

    if (!facadeTex) switch (cfg.kind) {
      case 'cinema': {
        const marquee = box(w * 0.8, 2.2, 1.2, PALETTE.ink);
        marquee.position.set(0, 3.4, d / 2 + 0.7);
        group.add(marquee);
        const mSign = signPanel(p.name, Math.min(w * 0.34, 4.4), 1.1, { bg: '#2B1B3A', fg: '#E2B25F', border: '#E2B25F' });
        mSign.position.set(0, 3.4, d / 2 + 1.32);
        group.add(mSign);
        for (let i = 0; i < 4; i++) {
          const stripe = box(w * 0.16, 0.12, 1.6, i % 2 ? PALETTE.cream : PALETTE.rose);
          stripe.position.set(-w * 0.28 + i * w * 0.19, 2.1, d / 2 + 1.0);
          group.add(stripe);
        }
        const door = box(3.4, 2.4, 0.2, 0x3a2a44);
        door.position.set(0, 1.2, d / 2 + 0.08);
        group.add(door);
        break;
      }
      case 'museum': {
        for (let i = 0; i < 4; i++) {
          const step = box(w * 0.9 - i * 1.6, 0.3, 1.4, 0xf0e3c6);
          step.position.set(0, 0.15 + i * 0.3, d / 2 + 1.6 - i * 1.2);
          group.add(step);
        }
        for (let i = 0; i < 6; i++) {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, h * 0.8, 10), mat(0xf2e6ca));
          col.position.set(-w * 0.36 + i * (w * 0.72) / 5, h * 0.4, d / 2 + 0.9);
          group.add(col);
        }
        break;
      }
      case 'pyramids': {
        const sizes = [[15, 22], [11, 16], [7, 11]];
        sizes.forEach(([r, hh], i) => {
          const pyr = new THREE.Mesh(new THREE.ConeGeometry(r, hh, 4), mat(0xdcc79c));
          pyr.rotation.y = Math.PI / 4;
          pyr.position.set(-12 + i * 13, hh / 2, -4 + i * 3);
          group.add(pyr);
        });
        break;
      }
      case 'mosque': {
        const dome = new THREE.Mesh(new THREE.SphereGeometry(4.4, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xe9dcc0));
        dome.position.set(0, h, 0);
        group.add(dome);
        const finial = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1.6, 8), mat(PALETTE.gold));
        finial.position.set(0, h + 4.7, 0);
        group.add(finial);
        [-1, 1].forEach((s) => {
          const minaret = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 16, 8), mat(0xece0c4));
          minaret.position.set(s * (w / 2 + 1.2), 8, d / 2 - 1);
          group.add(minaret);
          const cap = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.8, 8), mat(PALETTE.gold));
          cap.position.set(s * (w / 2 + 1.2), 16.8, d / 2 - 1);
          group.add(cap);
        });
        break;
      }
      case 'arches': {
        for (let i = 0; i < 5; i++) {
          const arch = box(1.0, h * 0.7, 1.0, 0xf2e6ca);
          arch.position.set(-w * 0.36 + i * (w * 0.72) / 4, h * 0.35, d / 2 + 1.0);
          group.add(arch);
        }
        break;
      }
      case 'cairoTower': {
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.2, 40, 12), mat(0xe6d9bd));
        shaft.position.y = 20;
        group.add(shaft);
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 3.4, 3.2, 12), mat(0xf0e4c8));
        pod.position.y = 33;
        group.add(pod);
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.2, 8, 8), mat(PALETTE.gold));
        top.position.y = 39;
        group.add(top);
        break;
      }
      case 'warehouse': {
        for (let i = 0; i < 3; i++) {
          const can = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.2, 10), mat([0xd65c80, 0x6fa8d6, 0xffd98a][i]));
          can.position.set(-3 + i * 2.2, 0.6, d / 2 + 2.2);
          group.add(can);
        }
        break;
      }
      case 'villa': {
        const pool = new THREE.Mesh(new THREE.BoxGeometry(7, 0.3, 4), mat(0x6fb3d6, { roughness: 0.2, metalness: 0.1 }));
        pool.position.set(6, 0.05, d / 2 + 5);
        group.add(pool);
        const wall = box(w + 6, 1.4, 0.3, 0xe8d9bc);
        wall.position.set(0, 0.7, d / 2 + 8);
        group.add(wall);
        addCollider(cx, cz + d / 2 + 8, w + 6, 0.4);
        break;
      }
      case 'cafe': {
        const awning = box(w * 0.9, 0.2, 2.4, PALETTE.rose);
        awning.position.set(0, 3.2, d / 2 + 1.1);
        group.add(awning);
        for (let i = 0; i < 3; i++) {
          const table = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.1, 12), mat(0xf6ecd8));
          table.position.set(-3.2 + i * 3.2, 0.85, d / 2 + 2.6);
          group.add(table);
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.85, 6), mat(0x6b5540));
          leg.position.set(-3.2 + i * 3.2, 0.42, d / 2 + 2.6);
          group.add(leg);
        }
        break;
      }
      case 'fair': {
        const wheel = new THREE.Group();
        wheel.position.set(-6, 9, 0);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(7, 0.25, 8, 32), mat(0xd65c80));
        wheel.add(rim);
        for (let i = 0; i < 8; i++) {
          const spoke = box(0.14, 14, 0.14, 0xf6ecd8);
          spoke.rotation.z = (i / 8) * Math.PI;
          wheel.add(spoke);
          const gond = box(1.1, 1.0, 1.1, i % 2 ? 0xffd98a : 0x6fa8d6);
          gond.position.set(Math.cos((i / 8) * Math.PI * 2) * 7, Math.sin((i / 8) * Math.PI * 2) * 7, 0);
          wheel.add(gond);
        }
        group.add(wheel);
        animated.push((dt) => { wheel.rotation.z += dt * 0.18; });
        [-1, 1].forEach((s) => {
          const leg = box(0.4, 9, 0.4, 0xb8a68a);
          leg.position.set(-6, 4.5, s * 3);
          leg.rotation.x = s * 0.28;
          group.add(leg);
        });
        const carousel = new THREE.Mesh(new THREE.CylinderGeometry(4, 4.2, 0.6, 16), mat(0xffd98a));
        carousel.position.set(8, 0.4, 2);
        group.add(carousel);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 4.4, 8), mat(PALETTE.rose));
        pole.position.set(8, 2.6, 2);
        group.add(pole);
        const canopy = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2.2, 16), mat(0xd65c80));
        canopy.position.set(8, 5.4, 2);
        group.add(canopy);
        break;
      }
      case 'nile': {
        const water = new THREE.Mesh(
          new THREE.PlaneGeometry(46, 30),
          new THREE.MeshStandardMaterial({ color: 0x3f7fa8, roughness: 0.15, metalness: 0.35 })
        );
        water.rotation.x = -Math.PI / 2;
        water.position.set(0, 0.2, 6);
        group.add(water);
        const hull = box(1.8, 0.7, 6.5, 0x8b5e3c);
        hull.position.set(2, 0.7, 4);
        group.add(hull);
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 7, 6), mat(0x6b5540));
        mast.position.set(2, 4, 1.5);
        group.add(mast);
        const sail = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 5.4), mat(0xfff6e2, { side: THREE.DoubleSide }));
        sail.position.set(2, 4.4, 2.6);
        sail.rotation.y = Math.PI / 2;
        group.add(sail);
        break;
      }
      case 'stage': {
        const deck = box(14, 0.8, 9, 0x4a3a55);
        deck.position.set(0, 0.4, 0);
        group.add(deck);
        for (let i = 0; i < 4; i++) {
          const truss = box(0.25, 7, 0.25, 0x2b1b3a);
          truss.position.set(-6.5 + (i % 2) * 13, 3.5, i < 2 ? -4 : 4);
          group.add(truss);
        }
        const beam = box(13.5, 0.3, 0.3, 0x2b1b3a);
        beam.position.set(0, 6.9, -4);
        group.add(beam);
        [0xd65c80, 0xffd98a, 0x6fa8d6].forEach((c, i) => {
          const spot = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.0, 8, 1, true), mat(c, { emissive: c, emissiveIntensity: 0.5, side: THREE.DoubleSide }));
          spot.position.set(-4 + i * 4, 6.2, -4);
          spot.rotation.x = 0.5;
          group.add(spot);
        });
        addCollider(cx, cz, 14, 9);
        break;
      }
      case 'zoo': {
        const wallMat = mat(0xcdbb98);
        [[0, -9, 24, 0.4], [0, 9, 24, 0.4], [-12, 0, 0.4, 18], [12, 0, 0.4, 18]].forEach(([x, z, ww, dd]) => {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(ww || 0.4, 1.2, dd || 0.4), wallMat);
          wall.position.set(x, 0.6, z);
          group.add(wall);
        });
        break;
      }
      case 'gas': {
        const canopy = box(12, 0.5, 8, 0xf2e6ca);
        canopy.position.set(0, 4.6, 0);
        group.add(canopy);
        [-3, 3].forEach((x) => {
          const pump = box(0.9, 1.8, 0.6, 0xd65c80);
          pump.position.set(x, 0.9, 0);
          group.add(pump);
        });
        break;
      }
      case 'garden': {
        const arch = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.25, 6, 16, Math.PI), mat(PALETTE.rose));
        arch.position.set(0, 2.6, 0);
        group.add(arch);
        for (let i = 0; i < 4; i++) {
          const chair = box(0.8, 0.1, 0.8, 0xf6ecd8);
          chair.position.set(-6 + i * 4, 0.55, 5);
          group.add(chair);
        }
        break;
      }
      case 'hall': {
        const roof = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, w * 0.9, 16, 1, true, 0, Math.PI), mat(0xe8dcc0, { side: THREE.DoubleSide }));
        roof.rotation.z = Math.PI / 2;
        roof.position.set(0, h * 0.8, 0);
        group.add(roof);
        break;
      }
      default:
        break;
    }

    // plaza furniture
    if (cfg.kind !== 'nile') {
      const palmL = palm(4.6);
      palmL.position.set(-padW / 2 + 2.2, 0.12, padD / 2 - 2.2);
      scene.add(palmL);
      addCollider(cx - padW / 2 + 2.2, cz + padD / 2 - 2.2, 0.6, 0.6);
      const palmR = palm(4.0);
      palmR.position.set(padW / 2 - 2.2, 0.12, padD / 2 - 2.2);
      scene.add(palmR);
      addCollider(cx + padW / 2 - 2.2, cz + padD / 2 - 2.2, 0.6, 0.6);
      const lamp = lampPost();
      lamp.position.set(padW / 2 - 1.2, 0.12, -padD / 2 + 1.2);
      scene.add(lamp);
      addCollider(cx + padW / 2 - 1.2, cz - padD / 2 + 1.2, 0.5, 0.5);
    }

    const entrance = { x: cx, z: cz + d / 2 + 2.5 };
    places.set(p.id, { place: p, center: { x: cx, z: cz }, entrance, group });
  }

  // parked cars are parked (they read as green boxes at phone distance); they come
  // back when they are modelled properly

  const heightAt = (x, z) => {
    let h = 0;
    for (const wkl of walkables) {
      if (x > wkl.minX && x < wkl.maxX && z > wkl.minZ && z < wkl.maxZ) h = Math.max(h, wkl.h);
    }
    return h;
  };

  const update = (dt) => animated.forEach((fn) => fn(dt));
  if (pendingTex === 0) readyResolve();

  return { colliders, walkables, places, heightAt, update, ready };
}
