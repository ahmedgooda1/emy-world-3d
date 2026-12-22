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
  // The door is a hole in a wall that has thickness, not a panel laid on the face: the opening
  // is cut back a real depth, the jambs and the soffit are the wall coming through, and the
  // leaf sits inside it. From an angle you see the reveal, which is what a flat front lacks.
  const doorW = Math.min(2.2, Math.max(1.5, w * 0.15));
  const doorH = 2.75;
  const doorX = (rnd() < 0.5 ? -1 : 1) * Math.min(w * 0.24, 2.6);
  const REC = 0.34 + rnd() * 0.14; // how far the opening is cut back, varied per building
  // the dark room behind the opening, so the hole reads as depth and not as a black sticker
  bx(doorW + 0.06, doorH + 0.06, 0.1, 0x241a12, doorX, (doorH + 0.06) / 2 + 0.12, zf - REC);
  // the reveal: two jambs and a soffit, each as deep as the wall is cut
  bx(0.16, doorH + 0.3, REC, STONE, doorX - doorW / 2 - 0.08, (doorH + 0.3) / 2 + 0.1, zf - REC / 2);
  bx(0.16, doorH + 0.3, REC, STONE, doorX + doorW / 2 + 0.08, (doorH + 0.3) / 2 + 0.1, zf - REC / 2);
  bx(doorW + 0.32, 0.18, REC, STONE, doorX, doorH + 0.19, zf - REC / 2);
  // the leaf, set back inside the reveal, with its two panels
  bx(doorW, doorH, 0.1, 0x4a3324, doorX, doorH / 2 + 0.12, zf - REC + 0.08);
  bx(doorW * 0.42, doorH - 0.16, 0.06, WOOD, doorX - doorW * 0.22, doorH / 2 + 0.12, zf - REC + 0.14);
  bx(doorW * 0.42, doorH - 0.16, 0.06, WOOD, doorX + doorW * 0.22, doorH / 2 + 0.12, zf - REC + 0.14);
  // a dressed stone surround standing proud of the plaster, so the opening has a shadow line
  bx(0.26, doorH + 0.44, 0.3, STONE, doorX - doorW / 2 - 0.19, (doorH + 0.44) / 2 + 0.1, zf + 0.06);
  bx(0.26, doorH + 0.44, 0.3, STONE, doorX + doorW / 2 + 0.19, (doorH + 0.44) / 2 + 0.1, zf + 0.06);
  bx(doorW + 0.86, 0.4, 0.34, STONE, doorX, doorH + 0.4, zf + 0.07);
  // the threshold: two steps down to the pavement, the top one worn into the opening
  bx(doorW + 0.5, 0.16, 0.42, STONE_D, doorX, 0.2, zf - 0.06);
  bx(doorW + 1.0, 0.16, 0.62, STONE, doorX, 0.1, zf + 0.28);
  bx(doorW + 1.5, 0.14, 1.0, STONE, doorX, 0.02, zf + 0.66);

  // ---------------------------------------------------------------- windows
  const WIN_REC = 0.2 + rnd() * 0.08; // the window reveal depth, varied per building
  function window1(x, y, ww, wh, withShutters) {
    // glass set back inside the opening, with the wall's own thickness showing round it
    bx(ww, wh, 0.1, GLASS, x, y, zf - WIN_REC);
    bx(0.12, wh + 0.1, WIN_REC, STONE, x - ww / 2 - 0.06, y, zf - WIN_REC / 2);
    bx(0.12, wh + 0.1, WIN_REC, STONE, x + ww / 2 + 0.06, y, zf - WIN_REC / 2);
    bx(ww + 0.24, 0.12, WIN_REC, STONE, x, y + wh / 2 + 0.06, zf - WIN_REC / 2);
    // the sill stands proud and slopes away, so it drops its own shadow on the wall below
    bx(ww + 0.42, 0.14, 0.4, STONE, x, y - wh / 2 - 0.14, zf + 0.06);
    bx(ww + 0.3, 0.1, 0.26, STONE_D, x, y - wh / 2 - 0.26, zf - 0.02);
    if (withShutters) {
      bx(ww * 0.48, wh * 0.98, 0.07, shutter, x - ww * 0.73, y, zf + 0.1);
      bx(ww * 0.48, wh * 0.98, 0.07, shutter, x + ww * 0.73, y, zf + 0.1);
    }
  }

  const floors = Math.max(1, Math.floor((h - 3.6) / 3.0));
  const winW = 0.9 + rnd() * 0.3;          // bays differ per building, so no two rows match
  const winH = 1.35 + rnd() * 0.25;
  const storey = 2.85 + rnd() * 0.35;
  for (let f = 0; f < floors; f++) {
    const y = 1.75 + f * storey;
    if (y + winH / 2 > h - 1.0) break;
    const usable = w - 1.4;
    const cols = Math.max(2, Math.round(usable / (2.4 + rnd() * 1.2)));
    for (let c = 0; c < cols; c++) {
      const x = -usable / 2 + (usable / (cols - 1 || 1)) * c;
      // keep the door bay clear on the ground floor
      if (f === 0 && Math.abs(x - doorX) < doorW * 0.5 + winW * 0.9) continue;
      if (shop && f === 0) continue;
      window1(x, y, winW, winH, rnd() > 0.35);
    }
  }

  // ---------------------------------------------------------------- cafe frontage
  // A cafe is the one front he stands at and looks into, so it is built at shop scale: a glazed
  // frontage with real mullions and a transom, a recessed entrance you can see the thickness of,
  // a fascia carrying the name, and an awning on brackets standing off the wall.
  if (kind === 'cafe') {
    const gw = Math.min(w - 1.0, 13);
    const y0 = 0.36, y1 = 2.98;
    const gh = y1 - y0;
    // the glazing sits 0.3 m back inside the opening
    bx(gw, gh, 0.08, 0x1d2a33, 0, (y0 + y1) / 2, zf - 0.3);
    // stone jambs at both ends, as deep as the reveal
    bx(0.24, gh + 0.34, 0.34, STONE, -gw / 2 - 0.12, (y0 + y1) / 2 + 0.1, zf - 0.15);
    bx(0.24, gh + 0.34, 0.34, STONE, gw / 2 + 0.12, (y0 + y1) / 2 + 0.1, zf - 0.15);
    // head and a stone band over the whole opening
    bx(gw + 0.5, 0.2, 0.36, STONE, 0, y1 + 0.2, zf - 0.14);
    // mullions every 1.15 m, and a transom across at 2.3 m: this is what makes it read as a
    // shopfront and not as one sheet of glass
    const bays = Math.max(2, Math.round(gw / 1.15));
    for (let m = 1; m < bays; m += 1) {
      const mx = -gw / 2 + (gw / bays) * m;
      bx(0.1, gh, 0.2, 0x3a2c1e, mx, (y0 + y1) / 2, zf - 0.24);
    }
    bx(gw, 0.11, 0.2, 0x3a2c1e, 0, 2.3, zf - 0.24);
    // the stall riser under the glass
    bx(gw, 0.36, 0.24, STONE_D, 0, y0 / 2, zf - 0.2);
    // the door bay: an opening cut 0.44 m back with a leaf inside it, on the door side
    const dx = doorX;
    const dw = 1.05, dh = 2.42;
    bx(dw + 0.06, dh + 0.06, 0.1, 0x140f0b, dx, dh / 2 + 0.1, zf - 0.44);
    bx(0.14, dh + 0.3, 0.44, STONE, dx - dw / 2 - 0.07, (dh + 0.3) / 2 + 0.1, zf - 0.22);
    bx(0.14, dh + 0.3, 0.44, STONE, dx + dw / 2 + 0.07, (dh + 0.3) / 2 + 0.1, zf - 0.22);
    bx(dw + 0.28, 0.16, 0.44, STONE, dx, dh + 0.24, zf - 0.22);
    bx(dw, dh, 0.09, 0x4a3324, dx, dh / 2 + 0.1, zf - 0.38);
    bx(dw * 0.34, dh - 0.3, 0.05, 0x2f2118, dx, dh / 2 + 0.1, zf - 0.33);
    bx(dw + 0.5, 0.14, 0.5, STONE_D, dx, 0.1, zf + 0.1);
    // the fascia: a real band standing off the wall, with a shadow gap under it
    bx(gw + 0.8, 0.62, 0.34, 0x2b1b3a, 0, 3.62, zf + 0.12);
    bx(gw + 0.7, 0.08, 0.26, 0x0f0a14, 0, 3.28, zf + 0.1);
    // the awning, carried off the wall on brackets: a sloping canopy with a valance
    const aw = Math.min(gw + 1.2, 13.5);
    const awn = new THREE.BoxGeometry(aw, 0.1, 2.1);
    awn.rotateX(-0.16);
    awn.translate(0, 3.02, zf + 1.02);
    push(awn, 0x6e3a30);
    bx(aw, 0.28, 0.08, 0xe8d9bc, 0, 2.86, zf + 2.02);
    [-1, 1].forEach((sx) => {
      bx(0.07, 0.07, 1.9, 0x3a2c1e, sx * (aw / 2 - 0.25), 3.02, zf + 1.0);
      const br = new THREE.BoxGeometry(0.07, 0.9, 0.07);
      br.rotateX(0.72);
      br.translate(sx * (aw / 2 - 0.25), 3.42, zf + 0.5);
      push(br, 0x3a2c1e);
    });
  }

  // ---------------------------------------------------------------- shopfront
  if (shop && kind !== 'cafe') {
    const sw = Math.min(w * 0.72, 9);
    bx(sw, 2.0, 0.12, 0x1f2a33, 0, 1.35, zf - 0.08);
    bx(sw + 0.4, 0.24, 0.34, WOOD, 0, 2.5, zf + 0.04);
    const aw = Math.min(w * 0.84, 11);
    bx(aw, 0.12, 1.7, 0x6e3a30, 0, 2.95, zf + 0.85);
    for (let i = 0; i < 5; i++) {
      const st = aw / 5;
      bx(st * 0.5, 0.13, 1.72, 0xe8d9bc, -aw / 2 + st * (i + 0.5), 2.95, zf + 0.85);
    }
  }

  // ---------------------------------------------------------------- ground-floor band
  // a cornice over the shopfronts, standing off the wall far enough to throw a shadow down it:
  // this is the line that tells the eye the building has a top to its ground floor
  const bandD = 0.42 + rnd() * 0.16;
  bx(w + 0.3, 0.26, bandD, STONE, 0, 3.55, zf + bandD / 2 - 0.1);
  bx(w + 0.16, 0.12, bandD * 0.7, STONE_D, 0, 3.36, zf + bandD / 2 - 0.16);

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

  // ---------------------------------------------------------------- parapet
  // a roof edge with thickness you can see from the street, not a ribbon: a wall standing on
  // the roof slab with a coping that overhangs it on both sides
  const parH = 0.62 + rnd() * 0.3;
  bx(w + 0.2, parH, 0.34, STONE, 0, h + parH / 2, zf - 0.05);
  bx(w + 0.44, 0.14, 0.52, STONE_D, 0, h + parH + 0.07, zf - 0.05);
  [-1, 1].forEach((sx) => {
    bx(0.34, parH, d - 0.1, STONE, sx * (w / 2 - 0.07), h + parH / 2, 0);
    bx(0.52, 0.14, d - 0.1, STONE_D, sx * (w / 2 - 0.07), h + parH + 0.07, 0);
  });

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
