import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// A real Cairo front for the places that have no painted plate: a recessed door with
// a stone frame and a step, windows with sills, lintels and shutters, a lintel band,
// a wall lamp, and a balcony or a shopfront where the place calls for one.
// Everything is merged per colour, so a whole front costs a handful of draw calls.

const STONE = 0xe4d0a8;
const STONE_D = 0xc2a87e;
const STONE_BASE = 0xbda37c;
const GLASS = 0x2b3742;
const WOOD = 0x6b4526;
const IRON = 0x3a3026;
const SHUTTERS = [0x3f6b58, 0x2f5d7a, 0x6d4b2f, 0x8a4a3a, 0x4a5d6b];

let glowTex = null;
function glowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255,226,180,0.95)');
  grad.addColorStop(0.35, 'rgba(255,186,120,0.45)');
  grad.addColorStop(0.7, 'rgba(255,160,90,0.14)');
  grad.addColorStop(1, 'rgba(255,150,80,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  glowTex = new THREE.CanvasTexture(c);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}

function seeded(seed) {
  let st = seed * 2654435761 % 2147483647;
  if (st <= 0) st += 2147483646;
  return () => ((st = (st * 16807) % 2147483647) / 2147483647);
}

export function buildCairoFacade(group, opts) {
  const { w, h, d, kind = 'generic', seed = 1, mat } = opts;
  const zf = d / 2;
  const rnd = seeded(seed);
  const bins = new Map();
  const push = (geo, color) => {
    if (!bins.has(color)) bins.set(color, []);
    bins.get(color).push(geo);
  };
  const bx = (bw, bh, bd, color, x, y, z) => {
    const g = new THREE.BoxGeometry(bw, bh, bd);
    g.translate(x, y, z);
    push(g, color);
  };

  const shutter = SHUTTERS[Math.floor(rnd() * SHUTTERS.length)];
  const shop = ['cafe', 'mall', 'warehouse', 'gas', 'hall'].includes(kind);
  const tall = h >= 10;

  // stone base course so the block sits on something
  bx(w + 0.24, 1.0, d + 0.24, STONE_BASE, 0, 0.5, 0);

  // ---------------------------------------------------------------- door
  const doorW = Math.min(2.2, Math.max(1.5, w * 0.15));
  const doorH = 2.75;
  const doorX = (rnd() < 0.5 ? -1 : 1) * Math.min(w * 0.24, 2.6);
  bx(doorW, doorH, 0.16, 0x4a3324, doorX, doorH / 2 + 0.12, zf - 0.12);
  bx(doorW * 0.46, doorH - 0.12, 0.09, WOOD, doorX - doorW * 0.24, doorH / 2 + 0.12, zf - 0.05);
  bx(doorW * 0.46, doorH - 0.12, 0.09, WOOD, doorX + doorW * 0.24, doorH / 2 + 0.12, zf - 0.05);
  bx(0.22, doorH + 0.32, 0.36, STONE, doorX - doorW / 2 - 0.11, (doorH + 0.32) / 2 + 0.1, zf - 0.06);
  bx(0.22, doorH + 0.32, 0.36, STONE, doorX + doorW / 2 + 0.11, (doorH + 0.32) / 2 + 0.1, zf - 0.06);
  bx(doorW + 0.7, 0.36, 0.4, STONE, doorX, doorH + 0.3, zf - 0.04);
  bx(doorW + 0.9, 0.16, 0.55, STONE_D, doorX, 0.25, zf + 0.2);
  bx(doorW + 1.3, 0.15, 0.95, STONE, doorX, 0.13, zf + 0.5);

  // ---------------------------------------------------------------- windows
  function window1(x, y, ww, wh, withShutters) {
    bx(ww, wh, 0.14, GLASS, x, y, zf - 0.11);
    bx(ww + 0.34, 0.15, 0.34, STONE, x, y - wh / 2 - 0.075, zf - 0.02);
    bx(ww + 0.26, 0.18, 0.28, STONE, x, y + wh / 2 + 0.09, zf - 0.02);
    if (withShutters) {
      bx(ww * 0.48, wh * 0.98, 0.07, shutter, x - ww * 0.73, y, zf + 0.07);
      bx(ww * 0.48, wh * 0.98, 0.07, shutter, x + ww * 0.73, y, zf + 0.07);
    }
  }

  const floors = Math.max(1, Math.floor((h - 3.6) / 3.0));
  const winW = 1.0;
  const winH = 1.45;
  for (let f = 0; f < floors; f++) {
    const y = 1.75 + f * 3.0;
    if (y + winH / 2 > h - 1.0) break;
    const usable = w - 1.4;
    const cols = Math.max(2, Math.round(usable / 2.9));
    for (let c = 0; c < cols; c++) {
      const x = -usable / 2 + (usable / (cols - 1 || 1)) * c;
      // keep the door bay clear on the ground floor
      if (f === 0 && Math.abs(x - doorX) < doorW * 0.5 + winW * 0.9) continue;
      if (shop && f === 0) continue;
      window1(x, y, winW, winH, rnd() > 0.35);
    }
  }

  // ---------------------------------------------------------------- shopfront
  if (shop) {
    const sw = Math.min(w * 0.72, 9);
    bx(sw, 2.0, 0.12, 0x1f2a33, 0, 1.35, zf - 0.08);
    bx(sw + 0.4, 0.24, 0.34, WOOD, 0, 2.5, zf + 0.04);
    const aw = Math.min(w * 0.84, 11);
    bx(aw, 0.12, 1.7, 0x9a5a4a, 0, 2.95, zf + 0.85);
    for (let i = 0; i < 5; i++) {
      const st = aw / 5;
      bx(st * 0.5, 0.13, 1.72, 0xe8d9bc, -aw / 2 + st * (i + 0.5), 2.95, zf + 0.85);
    }
  }

  // ---------------------------------------------------------------- balcony
  if (tall) {
    const by = 4.6;
    const bw = Math.min(w * 0.52, 5.2);
    bx(bw, 0.18, 1.25, STONE, 0, by, zf + 0.62);
    bx(bw, 0.1, 0.12, IRON, 0, by + 1.02, zf + 1.2);
    for (let i = -2; i <= 2; i++) bx(0.07, 0.9, 0.07, IRON, (i * bw) / 5, by + 0.56, zf + 1.2);
    bx(0.2, 0.5, 1.2, STONE_D, -bw / 2 + 0.3, by - 0.3, zf + 0.5);
    bx(0.2, 0.5, 1.2, STONE_D, bw / 2 - 0.3, by - 0.3, zf + 0.5);
  }

  // ---------------------------------------------------------------- wall lamp
  const lampX = doorX + (doorX > 0 ? -1 : 1) * (doorW / 2 + 0.95);
  bx(0.1, 0.1, 0.34, IRON, lampX, 3.02, zf + 0.16);
  bx(0.26, 0.06, 0.26, IRON, lampX, 3.24, zf + 0.34);
  const lampGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.19, 0.3, 0.19),
    mat(0xffd9a0, { emissive: 0xffb35c, emissiveIntensity: 0.85, roughness: 0.4 })
  );
  lampGlass.position.set(lampX, 3.08, zf + 0.34);
  group.add(lampGlass);

  // the pool of light the lamp throws on the plaster, so the wall reads at night
  // and in shade without paying for a real light per building
  const poolTex = glowTexture();
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(2.9, 3.4),
    new THREE.MeshBasicMaterial({
      map: poolTex, color: 0xffb877, transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    })
  );
  pool.position.set(lampX - 0.35, 2.3, zf + 0.05);
  group.add(pool);

  // ---------------------------------------------------------------- merge
  for (const [color, geos] of bins) {
    const merged = mergeGeometries(geos, false);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, mat(color));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
}
