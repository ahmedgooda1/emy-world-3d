import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ---------------------------------------------------------------- فيلا إيمان
// The villa is the first place in this world that is one continuous space: you walk off the
// pavement, through the open gate in its painted front, across the courtyard past the pool,
// through the house door and into the living room. No button, no teleport, no second scene.
//
// Local layout (the group is rotated to face the street):
//   street line  z = +20   the painted front, with the gate cut out of the plate as a real hole
//   courtyard    z = +8 .. +20
//   house front  z = +8    the open door into the living room
//   living room  z = -7 .. +7, x = -7 .. +7, 3.9 m ceiling
export const VILLA = {
  width: 18,
  streetZ: 20,
  houseFrontZ: 8,
  plateCropBottom: 0.2285, // the painted pavement along the bottom of the plate
  // where the painting draws the gate, as plate UV. The hole is cut out of the plate itself,
  // so the gate the player walks through is the gate in the painting.
  gateHole: { u0: 0.4167, u1: 0.6185, vTop: 0.453 },
};

// One material per colour, shared: the villa is over a thousand small parts (balusters,
// tiles, rails), and a fresh material on each of them meant a fresh draw call on each of them.
// The street's merge can only fold meshes together when they already share a material.
const VILLA_MATS = new Map();
function mat(color, extra = {}) {
  const key = color + JSON.stringify(extra);
  let m = VILLA_MATS.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.02, ...extra });
    VILLA_MATS.set(key, m);
  }
  return m;
}

function box(w, h, d, color, extra) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, extra));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

// square tiles with a grout line, so a floor reads as tile at play distance
function tileTex(cols, rows, base, grout, jitter = 10) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = grout;
  g.fillRect(0, 0, 512, 512);
  const w = 512 / cols;
  const h = 512 / rows;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const t = 1 - jitter / 200 + Math.random() * (jitter / 100);
      const rgb = base.match(/\d+/g).map((v) => Math.min(255, Math.round(+v * t)));
      g.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
      g.fillRect(i * w + 1.5, j * h + 1.5, w - 3, h - 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

let plasterTex = null;
function plaster() {
  if (plasterTex) return plasterTex;
  const N = 512;
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const g = c.getContext('2d');
  g.fillStyle = '#cbb08a';
  g.fillRect(0, 0, N, N);
  // uneven lime plaster. Large, very soft patches only: small high-contrast blotches at a short
  // repeat are what read as tiled wallpaper instead of plaster.
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * N;
    const y = Math.random() * N;
    const r = 40 + Math.random() * 90;
    const a = 0.012 + Math.random() * 0.022;
    const dark = Math.random() > 0.45;
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, dark ? `rgba(126,102,72,${a})` : `rgba(230,214,186,${a})`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(96,78,56,${0.015 + Math.random() * 0.03})`;
    g.fillRect(Math.random() * N, Math.random() * N, 1.4, 1.4);
  }
  plasterTex = new THREE.CanvasTexture(c);
  plasterTex.colorSpace = THREE.SRGBColorSpace;
  plasterTex.wrapS = plasterTex.wrapT = THREE.RepeatWrapping;
  return plasterTex;
}

let pavingTex = null;
function paving() {
  if (pavingTex) return pavingTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#a8916f';
  g.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) {
    for (let q = 0; q < 4; q++) {
      const off = (r % 2) * 32;
      const x = q * 64 + off - 32;
      const y = r * 64;
      const shade = 158 + ((r * 7 + q * 5) % 4) * 9;
      g.fillStyle = `rgb(${shade},${shade - 18},${shade - 52})`;
      g.fillRect(x + 2, y + 2, 60, 60);
      g.fillStyle = 'rgba(104,86,62,0.55)';
      g.fillRect(x, y, 64, 2);
      g.fillRect(x, y, 2, 64);
    }
  }
  pavingTex = new THREE.CanvasTexture(c);
  pavingTex.colorSpace = THREE.SRGBColorSpace;
  pavingTex.wrapS = pavingTex.wrapT = THREE.RepeatWrapping;
  pavingTex.repeat.set(9, 7);
  return pavingTex;
}

let lawnTex = null;
function lawn() {
  if (lawnTex) return lawnTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#4a6b34';
  g.fillRect(0, 0, 256, 256);
  // mown stripes, then grass speckle: a flat green reads as a painted card
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? 'rgba(96,124,62,0.55)' : 'rgba(58,84,42,0.5)';
    g.fillRect(0, i * 32, 256, 32);
  }
  for (let i = 0; i < 2600; i++) {
    const x = (i * 97) % 256;
    const y = (i * 61) % 256;
    const t = (i * 37) % 100;
    g.fillStyle = t < 40 ? 'rgba(110,140,70,0.5)' : t < 75 ? 'rgba(52,74,38,0.5)' : 'rgba(132,152,86,0.4)';
    g.fillRect(x, y, 2, 2);
  }
  lawnTex = new THREE.CanvasTexture(c);
  lawnTex.colorSpace = THREE.SRGBColorSpace;
  lawnTex.wrapS = lawnTex.wrapT = THREE.RepeatWrapping;
  lawnTex.repeat.set(5, 5);
  return lawnTex;
}

let mosaicTex = null;
function mosaic() {
  if (mosaicTex) return mosaicTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#d8c7a4';
  g.fillRect(0, 0, 128, 128);
  const cols = ['#4a6f7a', '#7d5560', '#cdbb98', '#41665c', '#6f8f96', '#a8825f'];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 128; i += 8) {
    for (let j = 0; j < 128; j += 8) {
      // varied tone and a few missing tiles, so the band stops reading as printed wallpaper
      const base = cols[Math.floor(rnd() * cols.length)];
      g.fillStyle = rnd() < 0.08 ? '#b9a684' : base;
      g.fillRect(i + 1, j + 1, 6, 6);
      g.fillStyle = `rgba(20,16,12,${0.05 + rnd() * 0.16})`;
      g.fillRect(i + 1, j + 1, 6, 6);
    }
  }
  mosaicTex = new THREE.CanvasTexture(c);
  mosaicTex.colorSpace = THREE.SRGBColorSpace;
  mosaicTex.wrapS = mosaicTex.wrapT = THREE.RepeatWrapping;
  mosaicTex.repeat.set(16, 3);
  return mosaicTex;
}

function frondGeo(len = 2.5, w = 0.62) {
  // a flat tapered strip that droops: reads as a palm frond, not a cone on a pole
  const seg = 5;
  const g = new THREE.PlaneGeometry(w, len, 1, seg);
  const pos = g.attributes.position;
  for (let k = 0; k < pos.count; k++) {
    const y = pos.getY(k);
    const t = (y + len / 2) / len; // 0 at the base, 1 at the tip
    pos.setX(k, pos.getX(k) * (1 - t * 0.72));
    pos.setZ(k, -t * t * len * 0.42);
  }
  g.computeVertexNormals();
  g.translate(0, len / 2, 0); // base at the origin
  return g;
}

function palmAt(x, z, height = 6) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.3, height, 8), mat(0x8a6a44));
  trunk.position.y = height / 2;
  trunk.castShadow = true;
  g.add(trunk);
  const leafMat = mat(0x3f6b3a, { side: THREE.DoubleSide });
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 6), mat(0x4a6f3a));
  crown.position.y = height + 0.1;
  crown.castShadow = true;
  g.add(crown);
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (i % 2 ? 0.12 : 0);
    const outer = i % 3 === 0;
    const len = outer ? 3.0 : 2.4;
    const pivot = new THREE.Group();
    pivot.position.set(0, height + 0.12, 0);
    pivot.rotation.y = a;
    const leaf = new THREE.Mesh(frondGeo(len, outer ? 0.7 : 0.56), leafMat);
    leaf.rotation.x = outer ? 1.25 : 0.85; // outer fronds hang, inner ones lift
    leaf.castShadow = true;
    pivot.add(leaf);
    g.add(pivot);
  }
  return g;
}

let waterTex = null;
function waterRipples() {
  if (waterTex) return waterTex;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#3f9fbe';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 90; i++) {
    const y = (i * 37) % 256;
    const w = 40 + ((i * 53) % 150);
    const x = (i * 71) % 256;
    g.strokeStyle = i % 3 === 0 ? 'rgba(226,248,252,0.30)' : 'rgba(28,104,128,0.22)';
    g.lineWidth = 1 + (i % 3);
    g.beginPath();
    g.moveTo(x, y);
    g.bezierCurveTo(x + w * 0.3, y - 5, x + w * 0.6, y + 5, x + w, y);
    g.stroke();
  }
  waterTex = new THREE.CanvasTexture(c);
  waterTex.colorSpace = THREE.SRGBColorSpace;
  waterTex.wrapS = waterTex.wrapT = THREE.RepeatWrapping;
  waterTex.repeat.set(2.5, 3.5);
  return waterTex;
}

export function buildVilla({ group, addCollider, toWorld, addInterior, addWalkableFloor, addWalkableRamp }) {
  const { width, streetZ, houseFrontZ } = VILLA;
  const halfW = width / 2;

  // ---------------------------------------------------------------- the painted front
  // The plate IS the wall. The gate is cut out of the plate itself: the face is three quads
  // around the opening (left, right, above), each cut from the same plate with its own UVs, so
  // the player sees painting everywhere and a real hole where the gate is. Nothing is built in
  // front of the painting; the depth of the wall is behind it.
  const plateH = width / 1.5; // the plate is 3:2
  const cropV0 = VILLA.plateCropBottom;
  const wallH = plateH * (1 - cropV0);
  const hole = VILLA.gateHole;
  const plateX = -((hole.u0 + hole.u1) / 2 - 0.5) * width; // the gate lands on the path
  const gx0 = (hole.u0 - 0.5) * width + plateX;
  const gx1 = (hole.u1 - 0.5) * width + plateX;
  const gyTop = (hole.vTop - cropV0) * plateH;
  const wx0 = -halfW + plateX;
  const wx1 = halfW + plateX;
  const WALL_T = 0.6;

  // Colliders are axis-aligned in world space and the villa group is rotated to face the street,
  // so a long thin wall has to be given its two world ends, not its local width and depth. Given
  // in local terms, this puts the box where the wall actually stands.
  const colliderLocal = (lx, lz, lw, ld, y0, y1) => {
    const a = toWorld(lx - lw / 2, lz - ld / 2);
    const b = toWorld(lx + lw / 2, lz + ld / 2);
    addCollider((a.x + b.x) / 2, (a.z + b.z) / 2, Math.abs(b.x - a.x), Math.abs(b.z - a.z), y0, y1);
  };

  // the street front is a real garden wall: stone, a plinth, a coping, piers either side of the
  // gate and a lamp. There is no painting on this side of the villa any more - the wall is the
  // wall, the gate opening is a real hole, and the house stands behind it.
  const stoneMat = mat(0xa78c66);
  const wallTop = 3.2;
  const wallSeg = (xa, xb) => {
    const w = xb - xa;
    if (w <= 0.02) return;
    const body = box(w, wallTop, WALL_T, 0xd9c9a6);
    body.position.set((xa + xb) / 2, wallTop / 2, streetZ - WALL_T / 2);
    group.add(body);
    const plinth = box(w, 0.5, WALL_T + 0.2, 0xbda37c);
    plinth.position.set((xa + xb) / 2, 0.25, streetZ - WALL_T / 2);
    group.add(plinth);
    const cop = box(w + 0.1, 0.18, WALL_T + 0.16, 0xc9b48c);
    cop.position.set((xa + xb) / 2, wallTop + 0.09, streetZ - WALL_T / 2);
    group.add(cop);
    colliderLocal((xa + xb) / 2, streetZ - WALL_T / 2, w, WALL_T + 0.2);
  };
  wallSeg(wx0, gx0);
  wallSeg(gx1, wx1);
  // the band over the gate: a real lintel, so the opening has a head and the wall a top
  const gateLintel = box(gx1 - gx0 + 0.4, wallTop - gyTop, WALL_T + 0.1, 0xd9c9a6);
  gateLintel.position.set((gx0 + gx1) / 2, gyTop + (wallTop - gyTop) / 2, streetZ - WALL_T / 2);
  group.add(gateLintel);
  const lintelCop = box(gx1 - gx0 + 0.6, 0.18, WALL_T + 0.2, 0xc9b48c);
  lintelCop.position.set((gx0 + gx1) / 2, wallTop + 0.09, streetZ - WALL_T / 2);
  group.add(lintelCop);
  // piers either side of the gate, with caps and a stone ball
  [-1, 1].forEach((sd) => {
    const px = sd < 0 ? gx0 : gx1;
    const pier = box(0.55, wallTop + 0.4, WALL_T + 0.32, 0xd2c09c);
    pier.position.set(px + sd * 0.3, (wallTop + 0.4) / 2, streetZ - WALL_T / 2);
    group.add(pier);
    const cap = box(0.74, 0.16, WALL_T + 0.46, 0xc9b48c);
    cap.position.set(px + sd * 0.3, wallTop + 0.48, streetZ - WALL_T / 2);
    group.add(cap);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), mat(0xe0cda6));
    ball.position.set(px + sd * 0.3, wallTop + 0.68, streetZ - WALL_T / 2);
    group.add(ball);
    // a lamp on the street face, one each side of the gate
    const lx = sd < 0 ? gx0 - 0.85 : gx1 + 0.85;
    const bracket = box(0.09, 0.09, 0.3, 0x2b2620);
    bracket.position.set(lx, 2.4, streetZ - 0.08);
    group.add(bracket);
    const glass = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.26, 0.18),
      mat(0xffd9a0, { emissive: 0xffb35c, emissiveIntensity: 0.9 })
    );
    glass.position.set(lx, 2.33, streetZ + 0.12);
    group.add(glass);
  });

  // the iron gate, standing open into the courtyard, in the opening the painting draws
  const iron = mat(0x24262c, { metalness: 0.5, roughness: 0.5 });
  const leafH = gyTop - 0.1;
  const leafW = (gx1 - gx0) / 2;
  [-1, 1].forEach((sx) => {
    const leaf = new THREE.Group();
    leaf.position.set(sx < 0 ? gx0 + 0.05 : gx1 - 0.05, 0, streetZ - 0.16);
    leaf.rotation.y = -sx * 1.18;
    for (let b = 0; b < 7; b++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, leafH, 0.05), iron);
      bar.position.set(-sx * (0.14 + (b * (leafW - 0.28)) / 6), leafH / 2 + 0.04, 0);
      bar.castShadow = true;
      leaf.add(bar);
    }
    [0.3, leafH * 0.55, leafH - 0.16].forEach((y) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.14, 0.06, 0.05), iron);
      rail.position.set(-sx * leafW / 2, y, 0);
      leaf.add(rail);
    });
    group.add(leaf);
  });

  // ---------------------------------------------------------------- the courtyard
  const courtD = streetZ - houseFrontZ;
  // the courtyard is a garden now, not a car park: lawn over the whole plot, with the paths and
  // the pool deck laid on top of it
  const court = new THREE.Mesh(
    new THREE.BoxGeometry(width - 1.2, 0.16, courtD),
    new THREE.MeshStandardMaterial({ map: lawn(), roughness: 1 })
  );
  court.position.set(0, 0.08, (streetZ + houseFrontZ) / 2);
  court.receiveShadow = true;
  group.add(court);

  // What the open door looks at. The sightline through the door lands on the gate wall twelve
  // metres away, and that stretch was bare stone: the doorway read as light with nothing in it.
  // A blind arch, a bench and a lantern sit in that line, so the opening frames a place.
  const ARCH_X = -4.35;
  const archStone = mat(0xd6c19a, { roughness: 0.9 });
  const archDark = mat(0x4e4029, { roughness: 0.97 });
  const archFaceZ = streetZ - WALL_T; // 19.6: the courtyard face of the gate wall
  // the recess: a darker panel set a hair behind the face, so the arch has depth
  const recess = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.0), archDark);
  recess.position.set(ARCH_X, 1.05, archFaceZ + 0.02);
  group.add(recess);
  [-1, 1].forEach((sx) => {
    const jamb = box(0.22, 2.15, 0.14, 0xbfa780);
    jamb.position.set(ARCH_X + sx * 0.96, 1.075, archFaceZ - 0.05);
    group.add(jamb);
    const base = box(0.3, 0.22, 0.2, 0xb09a72);
    base.position.set(ARCH_X + sx * 0.96, 0.11, archFaceZ - 0.08);
    group.add(base);
  });
  const archRing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.07, 1.07, 0.14, 22, 1, false, 0, Math.PI),
    archStone
  );
  archRing.rotation.x = Math.PI / 2;
  archRing.position.set(ARCH_X, 2.15, archFaceZ - 0.05);
  group.add(archRing);
  const archInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.86, 0.86, 0.1, 20, 1, false, 0, Math.PI),
    archDark
  );
  archInner.rotation.x = Math.PI / 2;
  archInner.position.set(ARCH_X, 2.15, archFaceZ + 0.02);
  group.add(archInner);
  // a bougainvillea mass on the gate wall, on one side of the arch only. Two symmetric columns
  // mirrored the door opening and read as a garland hung across it; one irregular bank of
  // planting reads as a distant wall instead.
  // three greens and no flowers: coloured dots on a green mass read as a tomato plant
  const vineLeafA = mat(0x35602f, { roughness: 0.9 });
  const vineLeafB = mat(0x44703a, { roughness: 0.9 });
  const vineLeafC = mat(0x517d45, { roughness: 0.9 });
  for (let i = 0; i < 76; i++) {
    const t = i / 75;
    // a wedge that is wide at the ground and thins as it climbs
    const y = 0.4 + t * 2.7;
    const spread = 1.25 * (1 - t * 0.72);
    const off = Math.sin(i * 2.3) * spread + Math.sin(i * 0.7) * 0.25;
    const r = 0.062 + ((i * 7) % 6) * 0.015;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(r, 6, 4), [vineLeafA, vineLeafB, vineLeafC][i % 3]);
    leaf.position.set(-5.9 + off, y, archFaceZ - 0.14 - ((i * 3) % 5) * 0.055);
    leaf.scale.set(1, 0.72, 0.5);
    leaf.rotation.set(0.3 * Math.sin(i), i * 0.7, 0.4 * Math.cos(i * 1.3));
    group.add(leaf);
  }

  // a stone bench under it
  const benchSeat = box(1.7, 0.09, 0.46, 0xc7b18a);
  benchSeat.position.set(ARCH_X, 0.45, archFaceZ - 0.62);
  group.add(benchSeat);
  [-0.62, 0.62].forEach((dx) => {
    const leg = box(0.16, 0.42, 0.4, 0xb39d78);
    leg.position.set(ARCH_X + dx, 0.21, archFaceZ - 0.62);
    group.add(leg);
  });
  // a wall lantern on the jamb, so the bright rectangle has a warm point in it. It is built as a
  // housing - back plate, corner posts, hood, finial - because a bare emissive box twelve metres
  // away reads as a white ball floating in the doorway.
  const lanternX = ARCH_X + 1.12;
  const lanternZ = archFaceZ - 0.34;
  const lanternIron = 0x2f2f34;
  const backPlate = box(0.05, 0.44, 0.3, lanternIron);
  backPlate.position.set(lanternX, 2.36, archFaceZ - 0.14);
  group.add(backPlate);
  const lanternArm = box(0.05, 0.05, 0.32, lanternIron);
  lanternArm.position.set(lanternX, 2.6, archFaceZ - 0.26);
  group.add(lanternArm);
  const hood = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.14, 4), mat(lanternIron, { metalness: 0.5, roughness: 0.6 }));
  hood.rotation.y = Math.PI / 4;
  hood.position.set(lanternX, 2.53, lanternZ);
  group.add(hood);
  const lanternFoot = box(0.26, 0.04, 0.26, lanternIron);
  lanternFoot.position.set(lanternX, 2.17, lanternZ);
  group.add(lanternFoot);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
    const post = box(0.024, 0.34, 0.024, lanternIron);
    post.position.set(lanternX + sx * 0.1, 2.35, lanternZ + sz * 0.1);
    group.add(post);
  });
  const lanternGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.3, 0.16),
    new THREE.MeshStandardMaterial({ color: 0xffdcae, emissive: 0xffa94f, emissiveIntensity: 0.26, roughness: 0.55, transparent: true, opacity: 0.8 })
  );
  lanternGlass.position.set(lanternX, 2.35, lanternZ);
  group.add(lanternGlass);
  const lanternFinial = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), mat(lanternIron));
  lanternFinial.position.set(lanternX, 2.62, lanternZ);
  group.add(lanternFinial);
  const lanternLight = new THREE.PointLight(0xffc286, 2.6, 6, 2);
  lanternLight.position.set(lanternX, 2.3, lanternZ - 0.18);
  group.add(lanternLight);

  // side walls of the plot. The west wall is a proper garden wall: beyond it sits a
  // neighbouring block whose bare side was the blank cream plane filling the left of every
  // courtyard frame. Plaster, a base course and a coping give it a surface of its own.
  const wallTex = plaster();
  wallTex.repeat.set(1.35, 0.62);
  const sideMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.95 });
  const WALL_H = { '-1': 3.5, '1': 1.45 };
  [-1, 1].forEach((sx) => {
    const h = WALL_H[String(sx)];
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.5, h, courtD), sideMat);
    wall.position.set(sx * (halfW - 0.9), h / 2, (streetZ + houseFrontZ) / 2);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
    // shadow line: a darker plinth course at the base, so the wall sits on the ground
    const plinth = box(0.6, 0.26, courtD, 0x9a8059);
    plinth.position.set(sx * (halfW - 0.9), 0.13, (streetZ + houseFrontZ) / 2);
    group.add(plinth);
    const cop = box(0.66, 0.12, courtD, 0xc2ab84);
    cop.position.set(sx * (halfW - 0.9), h + 0.06, (streetZ + houseFrontZ) / 2);
    group.add(cop);
    colliderLocal(sx * (halfW - 0.9), (streetZ + houseFrontZ) / 2, 0.6, courtD);
  });

  // the pool sits to one side of the courtyard, not on the gate axis: walking in you see lawn
  // and the house, and the water is over to the east where the sun is
  const pool = new THREE.Group();
  pool.position.set(4.6, 0, 13.9);
  // the water is a real reflective surface, not a teal colour: it mirrors the arches, the
  // lantern and the sky, and a slow ripple layer over it keeps the reflection moving
  const WATER_W = 4.4;
  const WATER_D = 3.0;
  const RIM_T = 0.45;
  const water = new Reflector(new THREE.PlaneGeometry(WATER_W, WATER_D), {
    clipBias: 0.004,
    textureWidth: 384,
    textureHeight: 384,
    color: 0x3d6b76,
  });
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.26;
  pool.add(water);

  const rippleLayer = new THREE.Mesh(
    new THREE.PlaneGeometry(WATER_W, WATER_D),
    new THREE.MeshBasicMaterial({ map: waterRipples(), transparent: true, opacity: 0.34, depthWrite: false })
  );
  rippleLayer.rotation.x = -Math.PI / 2;
  rippleLayer.position.y = 0.272;
  pool.add(rippleLayer);
  const rippleMap = rippleLayer.material.map;
  const drift = () => {
    const t = performance.now();
    rippleMap.offset.x = (t * 0.000045) % 1;
    rippleMap.offset.y = (t * 0.000028) % 1;
    rippleLayer.material.opacity = 0.3 + Math.sin(t * 0.0007) * 0.08;
    requestAnimationFrame(drift);
  };
  requestAnimationFrame(drift);

  // the coping is a real rim with thickness, and the tile band sits below the waterline so the
  // water breaks it up instead of a sticker floating on top
  const mosaicMat = new THREE.MeshStandardMaterial({ map: mosaic(), roughness: 0.85 });
  const rimTop = 0.34;
  const rims = [
    [RIM_T, rimTop, WATER_D + RIM_T * 2, -(WATER_W / 2 + RIM_T / 2), 0],
    [RIM_T, rimTop, WATER_D + RIM_T * 2, WATER_W / 2 + RIM_T / 2, 0],
    [WATER_W, rimTop, RIM_T, 0, WATER_D / 2 + RIM_T / 2],
    [WATER_W, rimTop, RIM_T, 0, -(WATER_D / 2 + RIM_T / 2)],
  ];
  rims.forEach(([w, h, d, x, z]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mosaicMat);
    m.position.set(x, h / 2, z);
    m.castShadow = true;
    m.receiveShadow = true;
    pool.add(m);
  });
  // a dark shadow line under the lip: four thin strips round the edge, never a slab over the
  // water, which is what a full-width box here becomes
  const lipMat = new THREE.MeshBasicMaterial({ color: 0x2f4a50 });
  [[WATER_W + 0.1, 0.06, 0, -(WATER_D / 2 + 0.03)], [WATER_W + 0.1, 0.06, 0, WATER_D / 2 + 0.03],
   [0.06, WATER_D, -(WATER_W / 2 + 0.03), 0], [0.06, WATER_D, WATER_W / 2 + 0.03, 0]].forEach(([w, d, x, z]) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), lipMat);
    strip.position.set(x, rimTop - 0.01, z);
    pool.add(strip);
  });
  group.add(pool);
  colliderLocal(4.6, 13.9, WATER_W + RIM_T * 2, WATER_D + RIM_T * 2);

  // ---------------------------------------------------------------- the guard
  // A guard post inside the gate, the way a walled villa has one: a small stone kiosk with a
  // window and a lamp, and the guard standing beside it with his cap on.
  {
    const gx = -6.6;
    const gz = 17.2;
    const booth = new THREE.Group();
    booth.position.set(gx, 0, gz);
    group.add(booth);
    const wallC = 0xdfd0b0;
    const base = box(1.9, 0.22, 1.9, 0xbfae8c);
    base.position.y = 0.11;
    booth.add(base);
    const body = box(1.7, 2.1, 1.7, wallC);
    body.position.y = 1.27;
    booth.add(body);
    // a window on the courtyard side and one on the gate side, so he can see both ways
    [[0, 0.85, 0.06, 0], [0.86, 1.6, 0.06, Math.PI / 2]].forEach(([ox, oy, t, ry]) => {
      const win = box(0.9, 0.8, 0.08, 0x2b3742);
      win.position.set(ox === 0 ? 0 : 0.86, oy + 0.6, ox === 0 ? 0.86 : 0);
      win.rotation.y = ry;
      booth.add(win);
      const sill = box(0.9, 0.09, 0.24, 0xd8c49c);
      sill.position.set(win.position.x, oy + 0.18, win.position.z);
      sill.rotation.y = ry;
      booth.add(sill);
    });
    const door = box(0.66, 1.9, 0.08, 0x6a4a2b);
    door.position.set(-0.42, 0.95, 0.87);
    booth.add(door);
    const roof = box(2.0, 0.16, 2.0, 0xc9b48c);
    roof.position.y = 2.4;
    booth.add(roof);
    const lamp = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.26, 0.2),
      mat(0xffd9a0, { emissive: 0xffb35c, emissiveIntensity: 0.9 })
    );
    lamp.position.set(0.6, 2.2, 0.9);
    booth.add(lamp);
    colliderLocal(gx, gz, 2.0, 2.0);

    // the guard himself: boots, trousers, tunic, belt, hands, head and cap
    const guard = new THREE.Group();
    guard.position.set(gx + 1.6, 0, gz - 0.6);
    guard.rotation.y = Math.PI * 0.15;
    group.add(guard);
    const skin = mat(0xc79a72);
    const navy = mat(0x27324a);
    [-0.12, 0.12].forEach((lx) => {
      const leg = box(0.16, 0.86, 0.18, 0x1f2536);
      leg.position.set(lx, 0.43, 0);
      guard.add(leg);
      const boot = box(0.18, 0.14, 0.3, 0x14161c);
      boot.position.set(lx, 0.07, 0.05);
      guard.add(boot);
    });
    const tunic = box(0.46, 0.72, 0.28, 0x27324a);
    tunic.position.y = 1.22;
    guard.add(tunic);
    const belt = box(0.48, 0.09, 0.3, 0x14161c);
    belt.position.y = 0.9;
    guard.add(belt);
    [-0.29, 0.29].forEach((ax) => {
      const arm = box(0.13, 0.66, 0.16, 0x27324a);
      arm.position.set(ax, 1.2, 0);
      guard.add(arm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), skin);
      hand.position.set(ax, 0.85, 0.02);
      guard.add(hand);
    });
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 8), skin);
    neck.position.y = 1.63;
    guard.add(neck);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 10), skin);
    head.position.y = 1.76;
    guard.add(head);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.15, 0.09, 12), mat(0x1f2536));
    cap.position.y = 1.88;
    guard.add(cap);
    const peak = box(0.22, 0.03, 0.12, 0x14161c);
    peak.position.set(0, 1.85, 0.13);
    guard.add(peak);
    colliderLocal(gx + 1.6, gz - 0.6, 0.6, 0.6);
  }

  // paving: one path in from the gate, a branch west to the house door, and a deck round the
  // pool. Everything else is lawn.
  const entryPath = box(3.2, 0.06, courtD - 0.4, 0xc9b48f);
  entryPath.position.set(-0.6, 0.19, (streetZ + houseFrontZ) / 2);
  group.add(entryPath);
  const doorPath = box(3.6, 0.06, 2.6, 0xc9b48f);
  doorPath.position.set(-2.4, 0.19, 9.9);
  group.add(doorPath);
  const poolDeck = box(6.4, 0.06, 4.6, 0xc9b48f);
  poolDeck.position.set(4.6, 0.19, 13.9);
  group.add(poolDeck);
  // a stone edge where the deck meets the lawn, so the green does not just stop
  [[6.4, 0.1, 0.16, 4.6, 16.2], [6.4, 0.1, 0.16, 4.6, 11.6]].forEach(([w, h, d, x, z]) => {
    const e = box(w, h, d, 0xb9a17c);
    e.position.set(x, 0.22, z);
    group.add(e);
  });

  // ---------------------------------------------------------------- the courtyard stair
  // A real stone flight up the west side of the courtyard to a first-floor balcony on the front
  // of the house. The treads are stone and the flight is registered with the world as a ramp, so
  // the player climbs it instead of walking through it.
  {
    const SX0 = -7.8, SX1 = -6.4;    // west side, clear of the pool and the path
    const SZ_LO = 15.1;              // bottom, out in the courtyard
    const SZ_HI = 10.2;              // top, against the house front
    const SY = 3.9;                  // first floor
    const STEPS = 22;
    const tread = (SZ_LO - SZ_HI) / STEPS;
    for (let i = 0; i < STEPS; i++) {
      const top = ((i + 1) / STEPS) * SY;
      const z = SZ_LO - (i + 0.5) * tread;
      const t = box(SX1 - SX0, top, tread + 0.02, 0xbfae8e);
      t.position.set((SX0 + SX1) / 2, top / 2, z);
      group.add(t);
      const nose = box(SX1 - SX0 + 0.06, 0.06, tread + 0.06, 0xd2c09c);
      nose.position.set((SX0 + SX1) / 2, top + 0.03, z);
      group.add(nose);
      // a solid stone balustrade on the open side, stepping with the flight
      const b = box(0.2, 0.98, tread + 0.02, 0xc9b48c);
      b.position.set(SX1 + 0.1, top + 0.49, z);
      group.add(b);
    }
    const railLen = Math.hypot(SZ_LO - SZ_HI, SY);
    const capRail = box(0.26, 0.08, railLen, 0xe2d3b0);
    capRail.position.set(SX1 + 0.1, SY / 2 + 1.0, (SZ_LO + SZ_HI) / 2);
    capRail.rotation.x = Math.atan2(SY, SZ_LO - SZ_HI);
    group.add(capRail);

    // the first-floor balcony: a real deck on the front of the house, on two stone columns
    const TX0 = -8.9, TX1 = -6.2, TZ0 = 8.4, TZ1 = SZ_HI;
    const deck = box(TX1 - TX0, 0.24, TZ1 - TZ0, 0xbfae8e);
    deck.position.set((TX0 + TX1) / 2, SY - 0.12, (TZ0 + TZ1) / 2);
    group.add(deck);
    [[TX0 + 0.3, TZ1 - 0.3], [TX1 - 0.3, TZ1 - 0.3]].forEach(([cxx, czz]) => {
      const col = box(0.26, SY - 0.24, 0.26, 0xd2c09c);
      col.position.set(cxx, (SY - 0.24) / 2, czz);
      group.add(col);
    });
    const parapet = (w, d, x, z) => {
      const p = box(w, 0.92, d, 0xd9c9a6);
      p.position.set(x, SY + 0.46, z);
      group.add(p);
      const c = box(w + 0.08, 0.09, d + 0.08, 0xe2d3b0);
      c.position.set(x, SY + 0.955, z);
      group.add(c);
    };
    parapet(0.18, TZ1 - TZ0, TX0 + 0.09, (TZ0 + TZ1) / 2);      // west edge
    // no parapet on the east edge: that is where the roof flight starts, and a rail there
    // walled the stairs off from the balcony
    parapet(SX0 - TX0, 0.18, (TX0 + SX0) / 2, TZ1 - 0.09);       // north, west of the stair mouth
    parapet(TX1 - SX1, 0.18, (SX1 + TX1) / 2, TZ1 - 0.09);       // north, east of it
    // a door on the first floor, so the balcony goes somewhere
    const doorRecess = box(1.4, 2.2, 0.16, 0x3a2c1e);
    doorRecess.position.set(-7.5, SY + 1.1, houseFrontZ + 0.06);
    group.add(doorRecess);
    const doorFrame = box(1.62, 2.34, 0.12, 0xe2d3b0);
    doorFrame.position.set(-7.5, SY + 1.17, houseFrontZ + 0.02);
    group.add(doorFrame);

    // only the open side of the flight is a wall; the footprint stays walkable, because
    // heightAt() is what puts the player on the treads
    const a = toWorld(SX1 + 0.22, SZ_HI), b = toWorld(SX1, SZ_LO);
    addCollider((a.x + b.x) / 2, (a.z + b.z) / 2, Math.abs(b.x - a.x) + 0.22, Math.abs(b.z - a.z) + 0.22);
    // the balcony parapets only exist at first-floor height
    colliderLocal(TX0 + 0.09, (TZ0 + TZ1) / 2, 0.24, TZ1 - TZ0, SY - 0.6, SY + 1.5);

    colliderLocal((TX0 + SX0) / 2, TZ1 - 0.09, SX0 - TX0, 0.24, SY - 0.6, SY + 1.5);

    // the surfaces the player walks on: the flight, and the balcony it opens onto
    addWalkableRamp(toWorld, SX0, SX1, SZ_HI, SZ_LO, SY, 0.06, 'z');
    addWalkableFloor(toWorld, TX0, TX1, TZ0, TZ1, SY);
  }

  // planting along the inside of the gate wall: a hedge either side of the opening and two
  // broadleaf trees whose crowns clear the wall, so the plot reads as a garden from the street
  const hedgeMat = mat(0x3c6234, { roughness: 0.95 });
  const hedgeTop = mat(0x497a3d, { roughness: 0.95 });
  [[-7.0, -2.6], [2.6, 7.0]].forEach(([xa, xb]) => {
    const h = box(xb - xa, 1.15, 0.7, 0x3c6234);
    h.position.set((xa + xb) / 2, 0.58, 18.85);
    group.add(h);
    const top = box(xb - xa, 0.22, 0.86, 0x497a3d);
    top.position.set((xa + xb) / 2, 1.2, 18.85);
    group.add(top);
    colliderLocal((xa + xb) / 2, 18.85, Math.abs(xb - xa), 0.7);
  });
  const broadleaf = (bx, bz, h) => {
    const t = new THREE.Group();
    t.position.set(bx, 0, bz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, h, 8), mat(0x6b4f34));
    trunk.position.y = h / 2;
    trunk.castShadow = true;
    t.add(trunk);
    const cols = [0x3f6b38, 0x4a7a42, 0x35602f, 0x527f45];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + 0.4;
      const r = 0.9 + ((i * 3) % 4) * 0.18;
      const c = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat(cols[i % 4]));
      c.position.set(Math.cos(a) * 0.75, h - 0.3 + ((i * 5) % 3) * 0.35, Math.sin(a) * 0.75);
      c.scale.set(1, 0.82, 1);
      c.castShadow = true;
      t.add(c);
    }
    const crown = new THREE.Mesh(new THREE.SphereGeometry(1.15, 10, 8), mat(0x4a7a42));
    crown.position.y = h + 0.55;
    crown.scale.set(1.1, 0.85, 1.1);
    crown.castShadow = true;
    t.add(crown);
    group.add(t);
    colliderLocal(bx, bz, 0.8, 0.8);
  };
  broadleaf(-5.6, 17.9, 4.2);
  broadleaf(6.2, 17.6, 4.6);

  // palms and planters
  // the west-side palm stood right beside the courtyard camera and its crown cut the top-left
  // corner of every frame, so the two west palms sit toward the gate and a third balances east
  [[-7.7, 16.2], [-7.9, 18.9], [7.6, 17.0]].forEach(([x, z]) => {
    const p = palmAt(x, z, 6.5);
    group.add(p);
    colliderLocal(x, z, 0.8, 0.8);
  });
  [[-4.4, 18.6], [4.4, 18.6]].forEach(([x, z]) => {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.36, 0.8, 10), mat(0xa8674a));
    pot.position.set(x, 0.4, z);
    pot.castShadow = true;
    group.add(pot);
    // a cluster of flattened leaves, not one green ball: a single sphere at this size reads
    // as a football sitting on a pot
    const bushCols = [0x3f6b38, 0x4a7a42, 0x35602f, 0x517d45];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + (i % 3) * 0.3;
      const rr = 0.28 + ((i * 5) % 4) * 0.045;
      const bush = new THREE.Mesh(new THREE.SphereGeometry(rr, 8, 6), mat(bushCols[i % 4]));
      bush.position.set(
        x + Math.cos(a) * 0.22,
        1.05 + ((i * 3) % 5) * 0.055,
        z + Math.sin(a) * 0.22
      );
      bush.scale.set(1, 0.72, 1);
      bush.rotation.set(0.4 * Math.sin(a), a, 0.3 * Math.cos(a));
      bush.castShadow = true;
      group.add(bush);
    }
  });

  // planting, so the courtyard has its own depth and not just painted plants on the wall
  const potMat = mat(0xa8674a);
  const leafMat2 = mat(0x4f7a44);
  const bloomMat = mat(0xa8355e);
  const plantPot = (x, z, scale = 1) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42 * scale, 0.3 * scale, 0.72 * scale, 12), potMat);
    pot.position.y = 0.36 * scale;
    pot.castShadow = true;
    g.add(pot);
    const potLeafCols = [0x3f6b38, 0x4a7a42, 0x35602f];
    for (let i = 0; i < 11; i++) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.22 * scale, 8, 6), mat(potLeafCols[i % 3]));
      const a = (i / 11) * Math.PI * 2 + (i % 4) * 0.2;
      const up = (0.78 + ((i * 7) % 6) / 10 * 0.5) * scale;
      leaf.position.set(Math.cos(a) * (0.16 + ((i * 3) % 5) / 40) * scale, up, Math.sin(a) * (0.16 + ((i * 5) % 5) / 40) * scale);
      leaf.scale.set(1, 0.55, 0.8);
      leaf.rotation.set(0.5 * Math.sin(a), -a, 0.4 * Math.cos(a));
      leaf.castShadow = true;
      g.add(leaf);
    }
    for (let i = 0; i < 3; i++) {
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.2 * scale, 8, 6), leafMat2);
      const a2 = (i / 3) * Math.PI * 2 + 0.6;
      top.position.set(Math.cos(a2) * 0.13 * scale, (1.05 + (i % 2) * 0.14) * scale, Math.sin(a2) * 0.13 * scale);
      top.scale.set(1, 0.75, 1);
      g.add(top);
    }
    group.add(g);
    colliderLocal(x, z, 0.9 * scale, 0.9 * scale);
  };
  // the two pots that stood at the foot of the stairs are on the lawn now: they crowded the
  // flight and one of them sat in the way of anyone starting up it
  [[-6.4, 18.3, 1], [2.9, 17.7, 0.9], [-4.7, 12.5, 1.05], [6.2, 18.2, 0.9], [6.5, 12.4, 1]].forEach(([x, z, sc]) => plantPot(x, z, sc));

  // two loungers by the pool
  // two loungers by the pool: teak frame, canvas cushion, angled back. A bright slab with no
  // frame in the sun reads as a white box, not a lounger.
  const canvasCol = 0xd3c0a0;
  const teakCol = 0x8a6a44;
  [[2.6, 10.3], [4.6, 10.3]].forEach(([x, z]) => {
    const l = new THREE.Group();
    l.position.set(x, 0, z);
    l.rotation.y = Math.PI + 0.06;
    const frame = box(0.76, 0.09, 2.0, teakCol);
    frame.position.y = 0.34;
    l.add(frame);
    const seat = box(0.66, 0.1, 1.3, canvasCol, { roughness: 0.95 });
    seat.position.set(0, 0.44, 0.32);
    l.add(seat);
    const back = box(0.66, 0.1, 0.82, canvasCol, { roughness: 0.95 });
    back.position.set(0, 0.66, -0.66);
    back.rotation.x = 0.62;
    l.add(back);
    [-1, 1].forEach((sx) => {
      const rail = box(0.06, 0.06, 2.0, teakCol);
      rail.position.set(sx * 0.36, 0.44, 0);
      l.add(rail);
    });
    [[-0.3, 0.86], [0.3, 0.86], [-0.3, -0.86], [0.3, -0.86]].forEach(([lx, lz]) => {
      const leg = box(0.07, 0.34, 0.07, teakCol);
      leg.position.set(lx, 0.17, lz);
      l.add(leg);
    });
    group.add(l);
  });

  // ---------------------------------------------------------------- the house
  const HOUSE_HALF = 8;
  const HOUSE_D = 15; // z -7 .. +8
  const houseBack = houseFrontZ - HOUSE_D;

  // The courtyard plate is the veranda wall. The painting is the wall: the colonnade, the
  // lantern, the shuttered windows all stay painted, and only the door is cut out of it.
  // the house band of the courtyard plate, starting where the painted stucco wall starts. The
  // plate's left edge is garden and sky, and mapping that onto the veranda wall paints a pale
  // slab of sunset onto the house, so the band begins at the wall itself.
  const CP = { uA: 0.4362, uB: 1, vA: 0.5166, vB: 1 };
  const frontW = HOUSE_HALF * 2;
  const frontH = (frontW * (CP.vB - CP.vA) * 1024) / ((CP.uB - CP.uA) * 1536);
  const H = frontH;
  // the hole sits on the door the painting draws: the real opening replaces the painted one
  // instead of standing next to it
  const DOOR = { x0: -5.23, x1: -3.47, top: 2.9 };
  const courtTex = new THREE.TextureLoader().load(import.meta.env.BASE_URL + 'art/villa_courtyard.webp');
  courtTex.colorSpace = THREE.SRGBColorSpace;
  courtTex.wrapS = courtTex.wrapT = THREE.ClampToEdgeWrapping;

  // one wall face cut from a plate rect, with a rectangular opening cut out of it
  const faceWall = (texture, xa, xb, yb, z, t, uA, uB, vA, vB, hx0, hx1, hy1) => {
    const uAt = (x) => uA + ((x - xa) / (xb - xa)) * (uB - uA);
    const vAt = (y) => vA + (y / yb) * (vB - vA);
    const quad = (x0, x1, y0, y1, u0, u1, v0, v1, zz, plain) => {
      const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0);
      let m;
      if (plain) {
        m = new THREE.Mesh(g, stoneMat);
        m.rotation.y = Math.PI;
      } else {
        const tx = texture.clone();
        tx.needsUpdate = true;
        tx.wrapS = tx.wrapT = THREE.ClampToEdgeWrapping;
        tx.repeat.set(u1 - u0, v1 - v0);
        tx.offset.set(u0, v0);
        m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }));
      }
      m.position.set((x0 + x1) / 2, (y0 + y1) / 2, zz);
      group.add(m);
    };
    [false, true].forEach((plain) => {
      const zz = plain ? z - t : z;
      quad(xa, hx0, 0, yb, uA, uAt(hx0), vA, vB, zz, plain);
      quad(hx1, xb, 0, yb, uAt(hx1), uB, vA, vB, zz, plain);
      quad(hx0, hx1, hy1, yb, uAt(hx0), uAt(hx1), vAt(hy1), vB, zz, plain);
    });
    const rev = (w, h, px, py, ry) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), stoneMat);
      m.rotation.y = ry;
      m.position.set(px, py, z - t / 2);
      group.add(m);
    };
    rev(t, hy1, hx0, hy1 / 2, Math.PI / 2);
    rev(t, hy1, hx1, hy1 / 2, -Math.PI / 2);
    const sof = new THREE.Mesh(new THREE.PlaneGeometry(hx1 - hx0, t), stoneMat);
    sof.rotation.x = Math.PI / 2;
    sof.position.set((hx0 + hx1) / 2, hy1, z - t / 2);
    group.add(sof);
    [[xa, hx0], [hx1, xb]].forEach(([a, b]) => {
      colliderLocal((a + b) / 2, z - t / 2, b - a, t + 0.2);
    });
  };

  // the house front is built, not painted: the same footprint and height as the plate it
  // replaces, so the courtyard, the roof and the rooms behind it do not move. Stone wall, a real
  // door opening, three floors of recessed windows with shutters, a balcony over the door and a
  // cornice along the top.
  {
    const t = 0.4;
    const z = houseFrontZ;
    const stone = 0xe8d7b4;
    const STONE_L = 0xd8c3a0;
    const IRON = 0x2b2620;
    const SHUTTERS = [0x3f6b58, 0x2f5d7a, 0x6d4b2f, 0x8a4a3a];
    const panel = (xa, xb, ya, yb) => {
      if (xb - xa <= 0.01 || yb - ya <= 0.01) return;
      const m = box(xb - xa, yb - ya, t, stone);
      m.position.set((xa + xb) / 2, (ya + yb) / 2, z - t / 2);
      group.add(m);
    };
    panel(-HOUSE_HALF, DOOR.x0, 0, H);
    panel(DOOR.x1, HOUSE_HALF, 0, H);
    panel(DOOR.x0, DOOR.x1, DOOR.top, H);
    colliderLocal((-HOUSE_HALF + DOOR.x0) / 2, z - t / 2, DOOR.x0 + HOUSE_HALF, t + 0.2);
    colliderLocal((DOOR.x1 + HOUSE_HALF) / 2, z - t / 2, HOUSE_HALF - DOOR.x1, t + 0.2);

    // -------------------------------------------------------------- the roof stair
    // A second flight off the first-floor balcony, across the house front and up to the roof.
    // It is registered as a ramp too: the player climbs from 3.9 to the roof deck at 9.15.
    {
      const RZ0 = 8.2, RZ1 = 9.6;        // the flight runs in front of the house wall
      const RX0 = -6.2, RX1 = 1.8;       // from the balcony to the far side of the door
      const RY0 = 3.9, RY1 = H + 0.02;
      const RSTEPS = 21;
      const rtread = (RX1 - RX0) / RSTEPS;
      for (let i = 0; i < RSTEPS; i++) {
        const top = RY0 + ((i + 1) / RSTEPS) * (RY1 - RY0);
        const x = RX0 + (i + 0.5) * rtread;
        const t = box(rtread + 0.02, 0.34, RZ1 - RZ0, 0xbfae8e);
        t.position.set(x, top - 0.17, (RZ0 + RZ1) / 2);
        group.add(t);
        const b = box(rtread + 0.02, 0.95, 0.18, 0xc9b48c);
        b.position.set(x, top + 0.475, RZ1 - 0.09);
        group.add(b);
      }
      // a sloped soffit under the treads, so the flight reads as stone and not as floating steps
      const rrun = Math.hypot(RX1 - RX0, RY1 - RY0);
      const sof = box(rrun, 0.2, RZ1 - RZ0, 0xbfae8e);
      sof.position.set((RX0 + RX1) / 2, (RY0 + RY1) / 2 - 0.3, (RZ0 + RZ1) / 2);
      sof.rotation.z = Math.atan2(RY1 - RY0, RX1 - RX0);
      group.add(sof);
      // the roof deck over the house, with a parapet that leaves the stair mouth open
      const RD = 13.2;
      const deck = box(HOUSE_HALF * 2 + 1.2, 0.24, RD + 0.4, 0xbfae8e);
      deck.position.set(0, RY1 - 0.12, houseFrontZ + 0.2 - RD / 2);
      group.add(deck);
      const par = (w, d, x, z) => {
        const q = box(w, 0.8, d, 0xd9c9a6);
        q.position.set(x, RY1 + 0.4, z);
        group.add(q);
        const c = box(w + 0.08, 0.09, d + 0.08, 0xe2d3b0);
        c.position.set(x, RY1 + 0.845, z);
        group.add(c);
      };
      par(RX0 - (-(HOUSE_HALF + 0.6)), 0.18, (-(HOUSE_HALF + 0.6) + RX0) / 2, houseFrontZ + 0.2);
      par(HOUSE_HALF + 0.6 - 3.4, 0.18, (3.4 + HOUSE_HALF + 0.6) / 2, houseFrontZ + 0.2);
      par(0.18, RD, HOUSE_HALF + 0.6, houseFrontZ + 0.2 - RD / 2);
      par(0.18, RD, -(HOUSE_HALF + 0.6), houseFrontZ + 0.2 - RD / 2);
      par(HOUSE_HALF * 2 + 1.2, 0.18, 0, houseFrontZ + 0.2 - RD);
      // the roof edge stops the player at roof height only: the same boxes at ground level would
      // wall off the courtyard and the door
      const rp = (lx, lz, lw, ld) => colliderLocal(lx, lz, lw, ld, RY1 - 0.6, RY1 + 1.2);
      rp((-(HOUSE_HALF + 0.6) + RX0) / 2, houseFrontZ + 0.2, RX0 + HOUSE_HALF + 0.6, 0.24);
      rp((RX1 + HOUSE_HALF + 0.6) / 2, houseFrontZ + 0.2, HOUSE_HALF + 0.6 - RX1, 0.24);
      rp(HOUSE_HALF + 0.6, houseFrontZ + 0.2 - RD / 2, 0.24, RD);
      rp(-(HOUSE_HALF + 0.6), houseFrontZ + 0.2 - RD / 2, 0.24, RD);
      rp(0, houseFrontZ + 0.2 - RD, HOUSE_HALF * 2 + 1.2, 0.24);
      // a landing where the flight tops out, so stepping off the last tread puts him on the roof
      // instead of over the edge of it
      const land = box(1.8, 0.24, RZ1 - houseFrontZ + 0.3, 0xbfae8e);
      land.position.set(2.5, RY1 - 0.12, (houseFrontZ - 0.1 + RZ1) / 2);
      group.add(land);
      addWalkableFloor(toWorld, 1.6, 3.4, houseFrontZ - 0.1, RZ1, RY1);
      // a rail on the open side of the landing, or the last step off the flight can put him over
      // the edge instead of on the roof
      const lrail = box(0.18, 0.9, RZ1 - houseFrontZ + 0.4, 0xd9c9a6);
      lrail.position.set(3.4, RY1 + 0.45, (houseFrontZ - 0.1 + RZ1) / 2);
      group.add(lrail);
      colliderLocal(3.4, (houseFrontZ - 0.1 + RZ1) / 2, 0.22, RZ1 - houseFrontZ + 0.4, RY1 - 0.6, RY1 + 1.2);
      // the flight's balustrade only exists above the courtyard, so it does not wall off the door
      colliderLocal((RX0 + RX1) / 2, RZ1 - 0.09, RX1 - RX0, 0.24, RY0 - 0.4, RY1 + 1.2);
      addWalkableRamp(toWorld, RX0, RX1, RZ0, RZ1, RY0, RY1, 'x');
      addWalkableFloor(toWorld, -(HOUSE_HALF + 0.6), HOUSE_HALF + 0.6, houseFrontZ + 0.2 - RD, houseFrontZ + 0.2, RY1);
    }

    // the door: jambs, lintel and a stone step, on the opening the rooms already use
    const doorCx = (DOOR.x0 + DOOR.x1) / 2;
    [-1, 1].forEach((sd) => {
      const jamb = box(0.2, DOOR.top + 0.2, t + 0.16, STONE_L);
      jamb.position.set(doorCx + sd * ((DOOR.x1 - DOOR.x0) / 2 + 0.1), (DOOR.top + 0.2) / 2, z - t / 2);
      group.add(jamb);
    });
    const head = box(DOOR.x1 - DOOR.x0 + 0.6, 0.26, t + 0.2, STONE_L);
    head.position.set(doorCx, DOOR.top + 0.13, z - t / 2);
    group.add(head);
    const step = box(DOOR.x1 - DOOR.x0 + 1.0, 0.14, 1.0, STONE_L);
    step.position.set(doorCx, 0.07, z + 0.4);
    group.add(step);

    // three floors of windows, each a dark reveal with a stone surround, a sill and shutters
    const rows = [3.9, 6.1, 8.0].filter((y) => y + 1.0 < H);
    rows.forEach((wy, ri) => {
      for (let x = -6.4; x <= 6.41; x += 2.1) {
        if (Math.abs(x - doorCx) < 1.9 && ri === 0) continue;
        const ww = 1.05;
        const wh = 1.5;
        const reveal = box(ww, wh, 0.12, 0x1d1712);
        reveal.position.set(x, wy, z - 0.06);
        group.add(reveal);
        const glass = box(ww - 0.12, wh - 0.12, 0.05, 0x2b3742);
        glass.position.set(x, wy, z - 0.02);
        group.add(glass);
        const sur = box(ww + 0.3, wh + 0.26, 0.1, STONE_L);
        sur.position.set(x, wy, z + 0.02);
        group.add(sur);
        const sill = box(ww + 0.44, 0.12, 0.34, 0xd8c49c);
        sill.position.set(x, wy - wh / 2 - 0.12, z + 0.1);
        group.add(sill);
        if ((ri + Math.round(x)) % 3 !== 0) {
          const sc = SHUTTERS[(ri + Math.round(x) + 8) % SHUTTERS.length];
          [-1, 1].forEach((sd) => {
            const sh = box(0.46, wh, 0.06, sc);
            sh.position.set(x + sd * (ww / 2 + 0.26), wy, z + 0.06);
            group.add(sh);
          });
        }
      }
    });

    // the balcony over the door
    const balW = Math.min(5.4, HOUSE_HALF * 0.7);
    const bal = box(balW, 0.2, 1.5, STONE_L);
    bal.position.set(doorCx, 3.2, z + 0.7);
    group.add(bal);
    const railTop = box(balW, 0.1, 0.12, IRON);
    railTop.position.set(doorCx, 4.2, z + 1.4);
    group.add(railTop);
    for (let i = -5; i <= 5; i += 1) {
      const bar = box(0.07, 0.9, 0.07, IRON);
      bar.position.set(doorCx + (i * balW) / 11, 3.75, z + 1.4);
      group.add(bar);
    }
    [-1, 1].forEach((sd) => {
      const corb = box(0.22, 0.5, 1.1, STONE_L);
      corb.position.set(doorCx + sd * (balW / 2 - 0.3), 2.9, z + 0.55);
      group.add(corb);
    });

    // the cornice along the top, and a string course between the floors
    const corn = box(HOUSE_HALF * 2 + 0.5, 0.42, t + 0.5, 0xf3e6c8);
    corn.position.set(0, H - 0.2, z - t / 2 + 0.1);
    group.add(corn);
    [5.1].forEach((y) => {
      const sc = box(HOUSE_HALF * 2 + 0.2, 0.2, t + 0.24, 0xdfcb9f);
      sc.position.set(0, y, z - t / 2 + 0.05);
      group.add(sc);
    });
  }

  // the roof and cornice sit behind the painted wall, never in front of it: a slab that
  // pokes out past the plate reads as a white bar across the painting from the courtyard
  // the roof runs over the living room and on over the bedroom wing behind it
  // The slab stops at the roof terrace: its west half over the bedroom wing is open to the
  // sky, so the roof and the cornice are built as two pieces that leave that quadrant clear.
  const TR_X0 = -HOUSE_HALF, TR_X1 = 0.6, TR_Z0 = -14, TR_Z1 = -7;
  const roofBand = (y, h, over, col) => {
    const front = box(HOUSE_HALF * 2 + over, h, houseFrontZ + 0.35 - TR_Z1 + over / 2, col);
    front.position.set(0, y, (houseFrontZ + 0.35 + TR_Z1) / 2 + over / 4);
    group.add(front);
    const back = box(HOUSE_HALF - TR_X1 + over / 2, h, TR_Z1 - TR_Z0 + 0.35 + over / 2, col);
    back.position.set((TR_X1 + HOUSE_HALF) / 2 + over / 4, y, (TR_Z1 + TR_Z0 - 0.35) / 2);
    group.add(back);
  };
  roofBand(H + 0.15, 0.35, 0, 0x9a7f5c);
  roofBand(H - 0.25, 0.4, 0.1, 0xe8d8b4);
  // the veranda floor the painting shows under the colonnade: a step, not a slab on the wall
  const verFloor = box(HOUSE_HALF * 2 - 0.4, 0.2, 1.8, 0xd8c3a0);
  verFloor.position.set(0, 0.1, houseFrontZ + 0.9);
  verFloor.receiveShadow = true;
  group.add(verFloor);

  // the door frame inside the opening, and the door standing open into the room
  [-1, 1].forEach((sx) => {
    const jamb = box(0.14, DOOR.top, 0.56, 0xbfa47c);
    jamb.position.set(sx < 0 ? DOOR.x0 + 0.07 : DOOR.x1 - 0.07, DOOR.top / 2, houseFrontZ - 0.2);
    group.add(jamb);
  });
  const dlintel = box(DOOR.x1 - DOOR.x0, 0.16, 0.56, 0xbfa47c);
  dlintel.position.set((DOOR.x0 + DOOR.x1) / 2, DOOR.top - 0.08, houseFrontZ - 0.2);
  group.add(dlintel);
  // the leaf standing open into the room. A single thin box in the sun reads as a cream poster
  // stuck to the wall, so the leaf is built like a door: stiles and rails, two recessed panels on
  // each face, a brass plate and lever, and a wood a shade darker than the frame it hangs on.
  const dlW = DOOR.x1 - DOOR.x0 - 0.14;
  const dlH = DOOR.top - 0.26;
  const dlT = 0.07;
  const dlWood = 0x6a4a2b;
  const panelWood = 0x8a6238;
  const brass = { roughness: 0.32, metalness: 0.72 };
  const doorLeaf = new THREE.Group();
  // hinged on the left jamb and swung into the room. Hinged on the right it swung in behind the
  // wall's right segment and could not be seen from the courtyard at all.
  doorLeaf.position.set(DOOR.x0 + 0.07, 0.02, houseFrontZ - 0.12);
  doorLeaf.rotation.y = -1.02; // about 58 degrees open: the leaf's face catches the courtyard light
                               // and the room sees its panelled side, not a dark slab
  const slab = box(dlW, dlH, dlT, dlWood, { roughness: 0.74 });
  slab.position.set(-dlW / 2, dlH / 2, 0);
  doorLeaf.add(slab);
  [
    [dlW * 0.6, dlH * 0.3, -dlW / 2, dlH * 0.3],
    [dlW * 0.6, dlH * 0.4, -dlW / 2, dlH * 0.72],
  ].forEach(([pw, ph, px, py]) => {
    [-1, 1].forEach((sz) => {
      const panel = box(pw, ph, 0.022, panelWood, { roughness: 0.8 });
      panel.position.set(px, py, sz * (dlT / 2 + 0.004));
      doorLeaf.add(panel);
    });
  });
  // stiles and rails proud of both faces: without them the leaf was two flat rectangles
  [-1, 1].forEach((sz) => {
    const fz = sz * (dlT / 2 + 0.008);
    const lighter = 0xa07845;
    [-1, 1].forEach((sx) => {
      const stile = box(0.075, dlH, 0.016, lighter);
      stile.position.set(sx < 0 ? -0.037 : -(dlW - 0.037), dlH / 2, fz);
      doorLeaf.add(stile);
    });
    [0.06, dlH * 0.52, dlH - 0.05].forEach((y) => {
      const rail = box(dlW, 0.07, 0.016, lighter);
      rail.position.set(-dlW / 2, y, fz);
      doorLeaf.add(rail);
    });
  });
  // the free edge, catching light: a thin strip down the leading edge of the leaf
  const edge = box(0.014, dlH - 0.06, dlT + 0.02, 0xb08a52);
  edge.position.set(-dlW, dlH / 2, 0);
  doorLeaf.add(edge);
  [-1, 1].forEach((sz) => {
    const plate = box(0.1, 0.24, 0.014, 0xb08b3e, brass);
    plate.position.set(-(dlW - 0.15), 1.04, sz * (dlT / 2 + 0.018));
    doorLeaf.add(plate);
    const lever = box(0.13, 0.032, 0.032, 0xb08b3e, brass);
    lever.position.set(-(dlW - 0.21), 1.04, sz * (dlT / 2 + 0.048));
    doorLeaf.add(lever);
  });
  group.add(doorLeaf);

  // Light through the door. The room is a closed box, so the sun never reaches inside and the
  // hemisphere light left it flat: the doorway read as a wall of shadow. A warm key in the
  // courtyard makes the opening a bright rectangle, and a soft spill at the threshold lays that
  // light across the floor and the wall around the door instead of stopping at the jamb.
  const doorCx = (DOOR.x0 + DOOR.x1) / 2;
  const courtKey = new THREE.PointLight(0xffe4bc, 42, 24, 2);
  courtKey.position.set(doorCx, 4.2, houseFrontZ + 6.0);
  group.add(courtKey);
  const courtLow = new THREE.PointLight(0xffd9a6, 12, 18, 2);
  courtLow.position.set(doorCx, 1.9, houseFrontZ + 3.2);
  group.add(courtLow);
  // kept low and set back: at 8/0.9m it put a white specular blob on his shoulders
  const doorSpill = new THREE.PointLight(0xffd2a2, 3, 9, 2);
  doorSpill.position.set(doorCx, 2.6, houseFrontZ - 2.2);
  group.add(doorSpill);

  // ---------------------------------------------------------------- the living room
  const ROOM_HALF = HOUSE_HALF; // the room is the house: its walls are the villa's walls
  const ROOM_BACK = houseBack;
  const ROOM_FRONT = houseFrontZ;
  const ROOM_H = 3.9;
  const DOOR_W = 1.9;
  const DOOR_H = 2.5;
  const wallT = 0.35;
  if (addInterior) {
    const a = toWorld(-ROOM_HALF, ROOM_BACK);
    const b = toWorld(ROOM_HALF, ROOM_FRONT);
    addInterior(
      Math.min(a.x, b.x),
      Math.max(a.x, b.x),
      Math.min(a.z, b.z),
      Math.max(a.z, b.z),
      3.9,
    );
  }

  // floor and ceiling
  // wide pine boards: a flat brown field was the loudest thing in the room from the door
  const floorTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    const rows = 7;
    const bh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      const tone = 0.88 + Math.random() * 0.24;
      g.fillStyle = `rgb(${Math.round(150 * tone)},${Math.round(104 * tone)},${Math.round(66 * tone)})`;
      g.fillRect(0, r * bh, 512, bh);
      for (let k = 0; k < 26; k++) {
        g.strokeStyle = `rgba(88,58,34,${0.04 + Math.random() * 0.07})`;
        g.lineWidth = 1;
        const yy = r * bh + Math.random() * bh;
        g.beginPath();
        g.moveTo(0, yy);
        for (let x = 0; x <= 512; x += 32) g.lineTo(x, yy + Math.sin(x * 0.014 + r * 2) * 1.6);
        g.stroke();
      }
      // one end joint per board, staggered row to row, so boards read ~3 m long
      g.fillStyle = 'rgba(58,36,20,0.5)';
      g.fillRect(((r * 0.29) % 1) * 512, r * bh, 2, bh);
      g.fillStyle = 'rgba(52,32,18,0.45)';
      g.fillRect(0, r * bh, 512, 2);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    // 1.4 m of boards per tile across, 3 m along: a board is ~18 cm wide, not a plank
    t.repeat.set((ROOM_HALF * 2) / 1.4, (ROOM_FRONT - ROOM_BACK) / 3);
    return t;
  })();
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(ROOM_HALF * 2, 0.2, ROOM_FRONT - ROOM_BACK),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.72 })
  );
  floor.position.set(0, 0.1, (ROOM_FRONT + ROOM_BACK) / 2 - 0.3);
  floor.receiveShadow = true;
  group.add(floor);
  // the ceiling stops behind the painted veranda wall: a slab that reaches the wall plane
  // pokes through the painting and reads as a cream bar across the arches from the courtyard
  const ceilTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const rad = g.createRadialGradient(128, 128, 10, 128, 128, 176);
    rad.addColorStop(0, '#efe0c2');
    rad.addColorStop(0.55, '#d9c6a4');
    rad.addColorStop(1, '#b39a78');
    g.fillStyle = rad;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const ceilMat = new THREE.MeshStandardMaterial({ map: ceilTex, roughness: 0.95, emissive: 0xd9c6a4, emissiveIntensity: 0.34 });
  // the ceiling has a stairwell cut out of its east end, where the flight to the upper floor
  // arrives, so the slab is three pieces round that hole
  const CEIL_Z0 = (ROOM_FRONT + ROOM_BACK) / 2 - 0.45 + (ROOM_FRONT - ROOM_BACK - 0.9) / 2;
  const CEIL_Z1 = (ROOM_FRONT + ROOM_BACK) / 2 - 0.45 - (ROOM_FRONT - ROOM_BACK - 0.9) / 2;
  const SW_X = 6.5; // stairwell edge
  const SW_Z0 = -1.9, SW_Z1 = -6.6;
  const ceilPiece = (x0, x1, z0, z1) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.24, z0 - z1), ceilMat);
    m.position.set((x0 + x1) / 2, ROOM_H, (z0 + z1) / 2);
    group.add(m);
  };
  ceilPiece(-ROOM_HALF - 0.2, SW_X, CEIL_Z0, CEIL_Z1);
  ceilPiece(SW_X, ROOM_HALF + 0.2, CEIL_Z0, SW_Z0);
  ceilPiece(SW_X, ROOM_HALF + 0.2, SW_Z1, CEIL_Z1);

  // the room's walls were near-white and read as a pale slab in the doorway; a warm sand
  // plaster sits behind the painted veranda instead of jumping out of it
  const wallCol = 0xd8c09c;
  const wallDepth = ROOM_FRONT - ROOM_BACK;
  const midZ = (ROOM_FRONT + ROOM_BACK) / 2;

  // the room's walls carry the same lime plaster as the outside: flat colour under one warm
  // ceiling light read as painted cardboard
  const roomWallTex = plaster().clone();
  roomWallTex.needsUpdate = true;
  roomWallTex.wrapS = roomWallTex.wrapT = THREE.RepeatWrapping;
  roomWallTex.repeat.set(1.1, 0.9);
  const roomWallMat = new THREE.MeshStandardMaterial({
    map: roomWallTex,
    bumpMap: roomWallTex,
    bumpScale: 0.045,
    color: 0xffffff,
    roughness: 0.95,
  });

  // side walls
  [-1, 1].forEach((sx) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, wallDepth), roomWallMat);
    wall.position.set(sx * ROOM_HALF, H / 2, midZ);
    wall.receiveShadow = true;
    group.add(wall);
    // colliderLocal, not addCollider: the villa group is rotated a quarter turn, so a wall that
    // runs along the room's depth becomes a 15 m barrier straight across the room in world axes.
    // That barrier is what stopped the player three metres short of the stairs.
    colliderLocal(sx * ROOM_HALF, midZ, wallT + 0.1, wallDepth);
  });
  // the back wall, with the opening through to the bedroom cut out of it: two piers and a
  // lintel, so the doorway is a hole in the wall with depth rather than a panel laid on it
  const BED_DOOR_X = 5.7;
  // the bedroom door was 1.4 m, which is 1.3 m clear between the jambs and, with the player's
  // 0.34 m radius, only 0.72 m of walkable width: you had to thread it. 1.9 m matches the front
  // door and leaves 1.22 m to walk through.
  const BED_DOOR_W = 1.9;
  const BED_DOOR_H = 2.3;
  const bdL = BED_DOOR_X - BED_DOOR_W / 2;
  const bdR = BED_DOOR_X + BED_DOOR_W / 2;
  for (const [x0, x1] of [[-ROOM_HALF, bdL], [bdR, ROOM_HALF]]) {
    const w = x1 - x0;
    const seg = new THREE.Mesh(new THREE.BoxGeometry(w, H, wallT), roomWallMat);
    seg.position.set((x0 + x1) / 2, H / 2, ROOM_BACK);
    seg.receiveShadow = true;
    group.add(seg);
    colliderLocal((x0 + x1) / 2, ROOM_BACK, w, wallT + 0.1);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(BED_DOOR_W, H - BED_DOOR_H, wallT), roomWallMat);
  lintel.position.set(BED_DOOR_X, (H + BED_DOOR_H) / 2, ROOM_BACK);
  lintel.receiveShadow = true;
  group.add(lintel);

  // the reveal through the wall thickness: two jambs, a head and a threshold, so walking
  // through shows plaster depth and a lit edge instead of a paper-thin cut
  const revealMat = mat(0xcbb18d, { roughness: 0.95 });
  [-1, 1].forEach((sx) => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.05, BED_DOOR_H, wallT + 0.04), revealMat);
    jamb.position.set(BED_DOOR_X + sx * (BED_DOOR_W / 2 - 0.025), BED_DOOR_H / 2, ROOM_BACK);
    group.add(jamb);
  });
  const head = new THREE.Mesh(new THREE.BoxGeometry(BED_DOOR_W, 0.05, wallT + 0.04), revealMat);
  head.position.set(BED_DOOR_X, BED_DOOR_H - 0.025, ROOM_BACK);
  group.add(head);
  // a wooden architrave round the opening on the living-room side, and a threshold strip
  const archMat = mat(0x6b4a2e, { roughness: 0.7 });
  [-1, 1].forEach((sx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, BED_DOOR_H + 0.09, 0.06), archMat);
    leg.position.set(BED_DOOR_X + sx * (BED_DOOR_W / 2 + 0.045), (BED_DOOR_H + 0.09) / 2, ROOM_BACK + wallT / 2 + 0.03);
    group.add(leg);
  });
  const archHead = new THREE.Mesh(new THREE.BoxGeometry(BED_DOOR_W + 0.18, 0.09, 0.06), archMat);
  archHead.position.set(BED_DOOR_X, BED_DOOR_H + 0.045, ROOM_BACK + wallT / 2 + 0.03);
  group.add(archHead);
  const doorSill = new THREE.Mesh(new THREE.BoxGeometry(BED_DOOR_W + 0.1, 0.03, wallT + 0.16), mat(0x8a6238, { roughness: 0.6 }));
  doorSill.position.set(BED_DOOR_X, 0.215, ROOM_BACK);
  group.add(doorSill);

  // the window on the courtyard side, looking out at the pool
  const winW = 2.6;
  const winH = 1.7;
  const winY = 1.9;
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xcfe4ea, transparent: true, opacity: 0.35, roughness: 0.1, metalness: 0.2 });
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.06, winH, winW), glassMat);
  win.position.set(-ROOM_HALF + 0.235, winY, 1.2);
  group.add(win);
  [-1, 1].forEach((sz) => {
    const mull = box(0.1, winH, 0.1, 0xbfa47c);
    mull.position.set(-ROOM_HALF + 0.26, winY, 1.2 + sz * winW / 2);
    group.add(mull);
  });
  const sill = box(0.28, 0.09, winW + 0.3, 0xf2e8d2);
  sill.position.set(-ROOM_HALF + 0.16, winY - winH / 2 - 0.05, 1.2);
  group.add(sill);
  // the view through the glass: the courtyard at golden hour. Without it the window was a
  // white panel onto a solid wall.
  const viewTex = (() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 336;
    const g = c.getContext('2d');
    // sky, warm at the horizon
    const sky = g.createLinearGradient(0, 0, 0, 150);
    sky.addColorStop(0, '#efb768');
    sky.addColorStop(0.55, '#f6cf95');
    sky.addColorStop(1, '#f3d6a6');
    g.fillStyle = sky;
    g.fillRect(0, 0, 512, 150);
    // the far garden wall, low on the horizon
    g.fillStyle = '#c8a678';
    g.fillRect(0, 132, 512, 34);
    g.fillStyle = '#a98a60';
    g.fillRect(0, 162, 512, 6);
    // far foliage, paler, behind
    for (let i = 0; i < 30; i++) {
      const x = (i * 43) % 540 - 14;
      const y = 120 + ((i * 31) % 18);
      g.fillStyle = 'rgba(112,142,92,0.75)';
      g.beginPath();
      g.ellipse(x, y, 30 + (i % 3) * 10, 14 + (i % 4) * 4, 0, 0, Math.PI * 2);
      g.fill();
    }
    // near foliage, darker and lower, so the planting has depth
    for (let i = 0; i < 22; i++) {
      const x = (i * 61) % 560 - 24;
      const y = 150 + ((i * 47) % 22);
      g.fillStyle = i % 2 ? 'rgba(64,104,58,0.9)' : 'rgba(78,118,66,0.9)';
      g.beginPath();
      g.ellipse(x, y, 34 + (i % 4) * 9, 17 + (i % 3) * 5, 0, 0, Math.PI * 2);
      g.fill();
    }
    // a lit edge along the top of the near planting
    g.strokeStyle = 'rgba(226,214,150,0.45)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(0, 152);
    for (let x = 0; x <= 512; x += 32) g.lineTo(x, 150 + Math.sin(x * 0.05) * 5);
    g.stroke();
    // pool coping, then water
    g.fillStyle = '#d9c9a6';
    g.fillRect(0, 176, 512, 10);
    const water = g.createLinearGradient(0, 186, 0, 336);
    water.addColorStop(0, '#7fb0a8');
    water.addColorStop(0.5, '#5e9490');
    water.addColorStop(1, '#3d6f74');
    g.fillStyle = water;
    g.fillRect(0, 186, 512, 150);
    // warm sky reflection on the water, strongest near the coping
    const refl = g.createLinearGradient(0, 186, 0, 280);
    refl.addColorStop(0, 'rgba(247,214,164,0.45)');
    refl.addColorStop(1, 'rgba(247,214,164,0)');
    g.fillStyle = refl;
    g.fillRect(0, 186, 512, 94);
    // ripples: short horizontal strokes, wider apart toward the bottom
    for (let row = 0; row < 9; row++) {
      const y = 196 + row * 15;
      const alpha = 0.30 - row * 0.022;
      for (let i = 0; i < 7; i++) {
        const w = 26 + row * 6;
        const x = ((i * 79 + row * 37) % 512) - 20;
        g.fillStyle = `rgba(250,240,220,${alpha})`;
        g.fillRect(x, y + ((i * 13) % 7), w, 2 + row * 0.4);
      }
    }
    // the frame's own shadow, so the glass reads as recessed
    const vig = g.createLinearGradient(0, 0, 512, 0);
    vig.addColorStop(0, 'rgba(40,26,14,0.34)');
    vig.addColorStop(0.14, 'rgba(40,26,14,0)');
    vig.addColorStop(0.86, 'rgba(40,26,14,0)');
    vig.addColorStop(1, 'rgba(40,26,14,0.34)');
    g.fillStyle = vig;
    g.fillRect(0, 0, 512, 336);
    const top = g.createLinearGradient(0, 0, 0, 336);
    top.addColorStop(0, 'rgba(40,26,14,0.30)');
    top.addColorStop(0.18, 'rgba(40,26,14,0)');
    top.addColorStop(0.84, 'rgba(40,26,14,0)');
    top.addColorStop(1, 'rgba(40,26,14,0.28)');
    g.fillStyle = top;
    g.fillRect(0, 0, 512, 336);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const view = new THREE.Mesh(
    new THREE.PlaneGeometry(winW, winH),
    new THREE.MeshBasicMaterial({ map: viewTex })
  );
  view.rotation.y = Math.PI / 2;
  view.position.set(-ROOM_HALF + 0.215, winY, 1.2);
  group.add(view);
  // window frame: four sides in teak, a transom and a latch
  [[0, winH / 2 + 0.05, winW + 0.3, 0.1], [0, -winH / 2 - 0.05, winW + 0.3, 0.1]].forEach(([dy, dz, w, h]) => {
    const bar = box(0.12, h, w, 0xbfa47c);
    bar.position.set(-ROOM_HALF + 0.25, winY + dy, 1.2 + dz);
    group.add(bar);
  });
  [-1, 1].forEach((sz) => {
    const jamb = box(0.12, winH + 0.2, 0.1, 0xbfa47c);
    jamb.position.set(-ROOM_HALF + 0.25, winY, 1.2 + sz * (winW / 2 + 0.05));
    group.add(jamb);
  });
  const transom = box(0.08, 0.07, winW, 0xbfa47c);
  transom.position.set(-ROOM_HALF + 0.265, winY + winH / 2 - 0.22, 1.2);
  group.add(transom);
  const latch = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.12), mat(0xb99a58, { metalness: 0.25, roughness: 0.55 }));
  latch.position.set(-ROOM_HALF + 0.25, winY - 0.1, 1.2);
  group.add(latch);

  // A side window, reusing the same courtyard view. The bedroom and the kitchen were both lit
  // by a bulb in a room with no daylight, which read as a basement.
  const addSideWindow = (sgn, along, w, h, y) => {
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: viewTex }));
    plate.rotation.y = sgn > 0 ? Math.PI / 2 : -Math.PI / 2;
    plate.position.set(sgn * (-ROOM_HALF + 0.215), y, along);
    group.add(plate);
    const gl = new THREE.Mesh(new THREE.BoxGeometry(0.05, h, w), glassMat);
    gl.position.set(sgn * (-ROOM_HALF + 0.235), y, along);
    group.add(gl);
    [-1, 1].forEach((sz) => {
      const jamb = box(0.12, h + 0.2, 0.1, 0xbfa47c);
      jamb.position.set(sgn * (-ROOM_HALF + 0.25), y, along + sz * (w / 2 + 0.05));
      group.add(jamb);
    });
    [-1, 1].forEach((sy) => {
      const bar = box(0.12, 0.1, w + 0.3, 0xbfa47c);
      bar.position.set(sgn * (-ROOM_HALF + 0.25), y + sy * (h / 2 + 0.05), along);
      group.add(bar);
    });
    const sill = box(0.3, 0.09, w + 0.3, 0xf2e8d2);
    sill.position.set(sgn * (-ROOM_HALF + 0.16), y - h / 2 - 0.05, along);
    group.add(sill);
  };

  // art on the back wall: a golden-hour landscape, painted clean at its display size. The
  // villa's own living-room plate hung here read as a doorway into a duplicate room.
  const artTex = (() => {
    const W = 768;
    const H = 512;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    const sky = g.createLinearGradient(0, 0, 0, H * 0.72);
    sky.addColorStop(0, '#8c5f74');
    sky.addColorStop(0.42, '#e08a4e');
    sky.addColorStop(0.72, '#f6c884');
    sky.addColorStop(1, '#f3d9a8');
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H * 0.72);
    const sun = g.createRadialGradient(W * 0.68, H * 0.6, 4, W * 0.68, H * 0.6, H * 0.4);
    sun.addColorStop(0, 'rgba(255,244,208,0.95)');
    sun.addColorStop(0.25, 'rgba(255,206,130,0.55)');
    sun.addColorStop(1, 'rgba(255,190,120,0)');
    g.fillStyle = sun;
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(126,86,84,0.55)';
    g.beginPath();
    g.moveTo(0, H * 0.7);
    for (let x = 0; x <= W; x += 24) g.lineTo(x, H * 0.7 - Math.sin(x * 0.006) * 26 - Math.sin(x * 0.017) * 12);
    g.lineTo(W, H);
    g.lineTo(0, H);
    g.closePath();
    g.fill();
    g.fillStyle = '#6f5a44';
    g.fillRect(0, H * 0.78, W, H * 0.22);
    const water = g.createLinearGradient(0, H * 0.78, 0, H);
    water.addColorStop(0, 'rgba(240,196,132,0.85)');
    water.addColorStop(1, 'rgba(150,120,96,0.6)');
    g.fillStyle = water;
    g.fillRect(0, H * 0.79, W, H * 0.1);
    [[0.24, 1.0], [0.34, 0.78]].forEach(([fx, sc]) => {
      const bx = W * fx;
      const by = H * 0.79;
      g.strokeStyle = '#4a3524';
      g.lineWidth = 5 * sc;
      g.beginPath();
      g.moveTo(bx, by);
      g.quadraticCurveTo(bx + 8 * sc, by - 90 * sc, bx + 2 * sc, by - 170 * sc);
      g.stroke();
      for (let k = 0; k < 7; k++) {
        const a2 = -Math.PI * 0.9 + (k / 6) * Math.PI * 1.8;
        const tx = bx + 2 * sc + Math.cos(a2) * 70 * sc;
        const ty = by - 170 * sc + Math.sin(a2) * 46 * sc + 26 * sc;
        g.strokeStyle = '#3f5b3a';
        g.lineWidth = 3 * sc;
        g.beginPath();
        g.moveTo(bx + 2 * sc, by - 170 * sc);
        g.quadraticCurveTo(bx + Math.cos(a2) * 40 * sc, by - 180 * sc + Math.sin(a2) * 24 * sc, tx, ty);
        g.stroke();
      }
    });
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const picW = 2.9;
  const picH = (picW * 512) / 768;
  const pic = new THREE.Mesh(
    new THREE.PlaneGeometry(picW, picH),
    new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.9, metalness: 0 })
  );
  pic.position.set(0, 2.15, ROOM_BACK + 0.2);
  group.add(pic);
  const frameMat = mat(0x6b4a2e);
  [[0, picH / 2 + 0.07, picW + 0.3, 0.14], [0, -picH / 2 - 0.07, picW + 0.3, 0.14],
   [picW / 2 + 0.07, 0, 0.14, picH + 0.28], [-picW / 2 - 0.07, 0, 0.14, picH + 0.28]].forEach(([x, y, w, h]) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.1), frameMat);
    bar.position.set(x, 2.15 + y, ROOM_BACK + 0.22);
    group.add(bar);
  });

  // sideboard under the picture
  const sb = new THREE.Group();
  sb.position.set(0, 0, ROOM_BACK + 0.55);
  const sbBody = box(2.6, 0.82, 0.62, 0x6b4a2e);
  sbBody.position.y = 0.55;
  sb.add(sbBody);
  const sbTop = box(2.72, 0.07, 0.68, 0x7d5a38);
  sbTop.position.y = 0.99;
  sb.add(sbTop);
  [-1, 1].forEach((sx) => {
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), mat(0xb99a58, { metalness: 0.25, roughness: 0.55 }));
    knob.position.set(sx * 0.32, 0.6, 0.33);
    sb.add(knob);
  });
  [[-0.9, 0x8a6a4a, 0.34], [-0.5, 0x2f5a6a, 0.3], [0.7, 0x8a3a4a, 0.28]].forEach(([bx, c, h]) => {
    const bk = box(0.1, h, 0.22, c);
    bk.position.set(bx, 1.06 + h / 2, 0);
    sb.add(bk);
  });
  const sbVase = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.34, 10), mat(0x9fb0a8, { roughness: 0.5 }));
  sbVase.position.set(0.25, 1.2, 0);
  sb.add(sbVase);
  group.add(sb);
  colliderLocal(0, ROOM_BACK + 0.55, 2.7, 0.7);

  // ---------------------------------------------------------------- furniture
  // rose sofa facing the window
  const sofa = new THREE.Group();
  sofa.position.set(0.4, 0, -4.6);
  const rose = 0xc98a94;
  const seat = box(3.4, 0.5, 1.1, rose);
  seat.position.y = 0.45;
  sofa.add(seat);
  const back = box(3.4, 1.05, 0.3, rose);
  back.position.set(0, 1.02, -0.4);
  sofa.add(back);
  // two back cushions and two throw pillows, so the sofa is not one pink block
  [-0.82, 0.82].forEach((bx) => {
    const bc = box(1.5, 0.72, 0.2, 0xd9a0a6);
    bc.position.set(bx, 1.02, -0.24);
    bc.rotation.x = -0.06;
    sofa.add(bc);
  });
  [[-1.05, 0x2f5a6a], [1.05, 0xd8b878]].forEach(([bx, c]) => {
    const pil = box(0.44, 0.44, 0.16, c);
    pil.position.set(bx, 0.86, -0.1);
    pil.rotation.z = 0.12 * Math.sign(bx);
    sofa.add(pil);
  });
  // seat cushions split in two, each with a piped seam round its top edge
  const seamMat = mat(0xb87b83);
  [-0.82, 0.82].forEach((bx) => {
    const sc = box(1.52, 0.16, 1.0, 0xd9a0a6);
    sc.position.set(bx, 0.76, 0.02);
    sofa.add(sc);
    [[0, 0.505], [0, -0.505]].forEach(([, dz]) => {
      const pip = box(1.52, 0.018, 0.018, 0xb87b83);
      pip.position.set(bx, 0.845, 0.02 + dz);
      sofa.add(pip);
    });
    [-0.76, 0.76].forEach((dx) => {
      const pip = box(0.018, 0.018, 1.0, 0xb87b83);
      pip.position.set(bx + dx, 0.845, 0.02);
      sofa.add(pip);
    });
  });
  [-1, 1].forEach((sx) => {
    const arm = box(0.32, 0.74, 1.1, rose);
    arm.position.set(sx * 1.65, 0.7, 0);
    const armTop = box(0.38, 0.1, 1.16, 0xd9a0a6);
    armTop.position.set(sx * 1.65, 1.06, 0);
    sofa.add(armTop);
    sofa.add(arm);
    const cushion = box(0.7, 0.18, 0.8, 0xe8c6c4);
    cushion.position.set(sx * 0.75, 0.78, 0.05);
    sofa.add(cushion);
  });
  [[-1.5, -0.42], [1.5, -0.42], [-1.5, 0.42], [1.5, 0.42]].forEach(([dx, dz]) => {
    const foot = box(0.12, 0.2, 0.12, 0x5a3f26);
    foot.position.set(dx, 0.1, dz);
    sofa.add(foot);
  });
  group.add(sofa);

  // kilim rug, woven rather than three painted stripes
  const kilimTex = (() => {
    const c = document.createElement('canvas');
    c.width = 384;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#8a3a3a';
    g.fillRect(0, 0, 384, 256);
    g.fillStyle = '#2f5a6a';
    g.fillRect(0, 0, 384, 26);
    g.fillRect(0, 230, 384, 26);
    g.fillStyle = '#d8b878';
    g.fillRect(0, 26, 384, 5);
    g.fillRect(0, 225, 384, 5);
    // central diamond row
    for (let i = 0; i < 5; i++) {
      const x = 44 + i * 74;
      g.beginPath();
      g.moveTo(x, 128);
      g.lineTo(x + 26, 92);
      g.lineTo(x + 52, 128);
      g.lineTo(x + 26, 164);
      g.closePath();
      g.fill();
      g.fillStyle = '#8a3a3a';
      g.beginPath();
      g.moveTo(x + 13, 128);
      g.lineTo(x + 26, 110);
      g.lineTo(x + 39, 128);
      g.lineTo(x + 26, 146);
      g.closePath();
      g.fill();
      g.fillStyle = '#d8b878';
    }
    // warp speckle so the weave shows at phone distance
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = `rgba(40,20,16,${0.03 + Math.random() * 0.05})`;
      g.fillRect(Math.random() * 384, Math.random() * 256, 2, 1);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const rug = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.05, 3.6), new THREE.MeshStandardMaterial({ map: kilimTex, roughness: 0.95 }));
  rug.position.set(0, 0.245, -2.4);
  group.add(rug);
  // a woven edge band, so the rug has a rim rather than lying as a decal on the boards
  const rugEdge = new THREE.Mesh(new THREE.BoxGeometry(5.52, 0.03, 3.72), mat(0x6f2f2f));
  rugEdge.position.set(0, 0.225, -2.4);
  group.add(rugEdge);

  // skirting, so the walls meet the boards instead of floating on them
  const skirtMat = mat(0xece0c6);
  const skFront = new THREE.Mesh(new THREE.BoxGeometry(ROOM_HALF * 2, 0.14, 0.06), skirtMat);
  skFront.position.set(0, 0.24, ROOM_HALF - 0.19);
  group.add(skFront);
  // the back run is interrupted where the bathroom was cut into that wall: left whole it
  // lay across the bathroom floor as a pale plank 8 cm proud of the tiles
  [[-ROOM_HALF, -2.75], [0.75, ROOM_HALF]].forEach(([x0, x1]) => {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.14, 0.06), skirtMat);
    sk.position.set((x0 + x1) / 2, 0.24, -ROOM_HALF + 0.19);
    group.add(sk);
  });
  [-1, 1].forEach((sx) => {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, ROOM_FRONT - ROOM_BACK - 0.4), skirtMat);
    sk.position.set(sx * (ROOM_HALF - 0.19), 0.24, midZ);
    group.add(sk);
  });

  // curtains either side of the window, hung from a rod
  const clothMat = mat(0xd9c9a4);
  [-1, 1].forEach((sz) => {
    const cur = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.5, 0.6), clothMat);
    cur.position.set(-ROOM_HALF + 0.32, 1.55, 1.2 + sz * (winW / 2 + 0.28));
    group.add(cur);
  });
  const curRod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, winW + 1.5, 8), mat(0x6b4a2e));
  curRod.rotation.x = Math.PI / 2;
  curRod.position.set(-ROOM_HALF + 0.32, 2.88, 1.2);
  group.add(curRod);

  // coffee table on the rug
  const coffee = new THREE.Group();
  coffee.position.set(0, 0, -2.2);
  const ctop = box(1.8, 0.08, 0.95, 0x7a5636);
  ctop.position.y = 0.44;
  coffee.add(ctop);
  [[-0.78, 0.36], [0.78, 0.36], [-0.78, -0.36], [0.78, -0.36]].forEach(([dx, dz]) => {
    const lg = box(0.08, 0.42, 0.08, 0x5a3f26);
    lg.position.set(dx, 0.21, dz);
    coffee.add(lg);
  });
  // a book and a bowl on it, so the surface is not empty
  const bookA = box(0.42, 0.05, 0.3, 0x3a6f8a);
  bookA.position.set(-0.35, 0.5, 0.05);
  bookA.rotation.y = 0.2;
  coffee.add(bookA);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.1, 0.09, 12), mat(0xc9a45c, { metalness: 0.6, roughness: 0.4 }));
  bowl.position.set(0.4, 0.51, -0.05);
  coffee.add(bowl);
  group.add(coffee);

  // a potted palm in the far (back) corner, reusing the courtyard frond.
  // It used to sit at -ROOM_BACK - 0.9, which is in FRONT of the house, so its crown
  // hung across the top of every hall frame. The far corner is ROOM_BACK + 0.9.
  const palmZ = ROOM_BACK + 0.9;
  const roomPalm = palmAt(-ROOM_HALF + 0.9, palmZ, 2.1);
  roomPalm.position.set(-ROOM_HALF + 0.95, 0.2, palmZ);
  group.add(roomPalm);
  const roomPot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.62, 12), mat(0xa8674a));
  roomPot.position.set(-ROOM_HALF + 0.95, 0.51, palmZ);
  group.add(roomPot);


  // shelves against the right wall
  // the shelves stood at z -3.2, which is the middle of the staircase: the stair runs from
  // z -1.9 up to z -6.6 along the right wall, so a 3 m bookcase there sat on the treads with
  // its collider across the flight. They are on the stretch of wall between the stair mouth
  // and the bookcase now, and shortened so both ends are clear.
  const shelf = new THREE.Group();
  shelf.position.set(-ROOM_HALF + 0.55, 0, -3.2);
  shelf.rotation.y = Math.PI;
  [-1.1, 0, 1.1].forEach((z) => {
    const up = box(0.35, 2.0, 0.08, 0x6b4a2e);
    up.position.set(0, 1.0, z);
    shelf.add(up);
  });
  [0.6, 1.2, 1.8].forEach((y) => {
    const plank = box(0.42, 0.07, 2.4, 0x7a5a38);
    plank.position.set(0, y, 0);
    shelf.add(plank);
  });
  [0x3a6f8a, 0x8a3a4a, 0xd8b878, 0x4a7a42].forEach((c, i) => {
    const book = box(0.26, 0.3, 0.2, c);
    book.position.set(0, 0.78 + (i % 2) * 0.6, -1.0 + i * 0.55);
    shelf.add(book);
  });
  group.add(shelf);
  const pshelf = toWorld(-ROOM_HALF + 0.55, -3.2);
  // the villa is built in a rotated group, so a collider's world width runs along the room's
  // depth: a shelf that runs 2.4 m along the wall is 2.4 in world x, not 2.4 in world z
  addCollider(pshelf.x, pshelf.z, 2.4, 0.5);

  // desk under the window: a top with a lip and a grain, an apron, a drawer with a knob and a
  // chair pulled up to it. A bare slab on four legs read as a plank across the frame.
  const deskWood = 0x7a5533;
  const deskDark = 0x5c3f26;
  const grainTex = (() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#8a6238';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 90; i++) {
      const y = Math.random() * 256;
      g.strokeStyle = `rgba(70,44,22,${0.05 + Math.random() * 0.12})`;
      g.lineWidth = 0.6 + Math.random() * 1.6;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= 256; x += 24) g.lineTo(x, y + Math.sin(x * 0.03 + i) * 2.4);
      g.stroke();
    }
    for (let i = 0; i < 5; i++) {
      const x = Math.random() * 256;
      g.strokeStyle = 'rgba(60,36,18,0.18)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x, 0);
      for (let y = 0; y <= 256; y += 24) g.lineTo(x + Math.sin(y * 0.04 + i) * 3, y);
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  })();
  const deskTopMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: grainTex, roughness: 0.62 });
  const desk = new THREE.Group();
  desk.position.set(-ROOM_HALF + 1.1, 0, 1.2);
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.055, 1.9), deskTopMat);
  top.position.y = 0.76;
  top.castShadow = true;
  top.receiveShadow = true;
  desk.add(top);
  // a moulded lip round the top edge, so the board is not a paper-thin rectangle
  const lip = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.03, 1.96), mat(deskDark, { roughness: 0.7 }));
  lip.position.y = 0.727;
  desk.add(lip);
  // apron rails under the top
  const apronFront = box(0.05, 0.11, 1.86, deskDark);
  apronFront.position.set(0.575, 0.665, 0);
  desk.add(apronFront);
  [-1, 1].forEach((sz) => {
    const apronSide = box(1.14, 0.11, 0.05, deskDark);
    apronSide.position.set(0, 0.665, sz * 0.905);
    desk.add(apronSide);
  });
  // a drawer on the side that faces the room
  const drawer = box(0.04, 0.15, 0.62, deskWood);
  drawer.position.set(0.60, 0.66, 0.34);
  desk.add(drawer);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 10), mat(0xb08b3e, { metalness: 0.72, roughness: 0.3 }));
  knob.position.set(0.635, 0.66, 0.34);
  desk.add(knob);
  [[-0.5, 0.84], [0.5, 0.84], [-0.5, -0.84], [0.5, -0.84]].forEach(([dx, dz]) => {
    const leg = box(0.065, 0.7, 0.065, deskDark);
    leg.position.set(dx, 0.35, dz);
    desk.add(leg);
    const foot = box(0.085, 0.05, 0.085, deskDark);
    foot.position.set(dx, 0.025, dz);
    desk.add(foot);
  });
  // a book left open on it, and a brass reading lamp
  const deskBookA = box(0.24, 0.035, 0.32, 0x8f2f2c);
  deskBookA.position.set(-0.05, 0.805, -0.52);
  deskBookA.rotation.y = 0.18;
  desk.add(deskBookA);
  const deskBookB = box(0.22, 0.03, 0.30, 0x2f4a6b);
  deskBookB.position.set(-0.03, 0.838, -0.5);
  deskBookB.rotation.y = -0.12;
  desk.add(deskBookB);
  const deskLampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.03, 16), mat(0xb08b3e, { metalness: 0.7, roughness: 0.35 }));
  deskLampBase.position.set(-0.28, 0.80, 0.55);
  desk.add(deskLampBase);
  const deskLampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.34, 10), mat(0xb08b3e, { metalness: 0.7, roughness: 0.35 }));
  deskLampStem.position.set(-0.28, 0.98, 0.55);
  desk.add(deskLampStem);
  const deskLampShade = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.16, 18, 1, true), mat(0x2f5d52, { roughness: 0.8, side: THREE.DoubleSide }));
  deskLampShade.position.set(-0.28, 1.20, 0.55);
  deskLampShade.rotation.x = Math.PI;
  desk.add(deskLampShade);
  group.add(desk);
  colliderLocal(-ROOM_HALF + 1.1, 1.2, 1.3, 2.1);

  // the chair pulled up to the desk
  const deskChair = new THREE.Group();
  deskChair.position.set(-ROOM_HALF + 2.15, 0, 1.2);
  deskChair.rotation.y = -Math.PI / 2;
  const deskSeat = box(0.44, 0.05, 0.42, 0x6b4a2e);
  deskSeat.position.y = 0.45;
  deskChair.add(deskSeat);
  [[-0.18, 0.17], [0.18, 0.17], [-0.18, -0.17], [0.18, -0.17]].forEach(([dx, dz]) => {
    const cl = box(0.045, 0.45, 0.045, 0x5c3f26);
    cl.position.set(dx, 0.225, dz);
    deskChair.add(cl);
  });
  [-1, 1].forEach((sx) => {
    const post = box(0.045, 0.55, 0.045, 0x5c3f26);
    post.position.set(sx * 0.19, 0.72, -0.185);
    deskChair.add(post);
  });
  [0.86, 1.02].forEach((y, i) => {
    const slat = box(0.34, i === 0 ? 0.09 : 0.07, 0.03, 0x6b4a2e);
    slat.position.set(0, y, -0.185);
    deskChair.add(slat);
  });
  group.add(deskChair);
  colliderLocal(-ROOM_HALF + 2.15, 1.2, 0.6, 0.6);

  // the right half of the room: a bookcase, an armchair turned to the sofa, a side table
  const caseGroup = new THREE.Group();
  caseGroup.position.set(ROOM_HALF - 0.66, 0, 1.9);
  // an open case: a solid body buried the books inside it and left a dark slab on the wall
  const caseWood = 0xa8834f;
  const caseBack = box(0.08, 2.2, 1.7, 0x6b4f30);
  caseBack.position.set(0.21, 1.1, 0);
  caseGroup.add(caseBack);
  [-1, 1].forEach((sz) => {
    const side = box(0.5, 2.2, 0.06, caseWood);
    side.position.set(0, 1.1, sz * 0.82);
    caseGroup.add(side);
  });
  [0.04, 2.16].forEach((y) => {
    const cap = box(0.5, 0.08, 1.7, caseWood);
    cap.position.set(0, y, 0);
    caseGroup.add(cap);
  });
  const bookCols = [0x8a3a4a, 0x2f5a6a, 0xd8b878, 0x4a7a42, 0x7a5636, 0x3a6f8a];
  for (let sh = 0; sh < 4; sh++) {
    const shelfY = 0.42 + sh * 0.52;
    const plank = box(0.46, 0.05, 1.6, 0x8f6c42);
    plank.position.set(0, shelfY, 0);
    caseGroup.add(plank);
    let bz = -0.66;
    let k = 0;
    while (bz < 0.6) {
      const bh = 0.26 + ((sh * 7 + k * 3) % 5) * 0.03;
      const bw = 0.06 + ((sh + k) % 3) * 0.02;
      const bk = box(0.26, bh, bw, bookCols[(sh * 3 + k) % bookCols.length]);
      bk.position.set(-0.07, shelfY + 0.03 + bh / 2, bz + bw / 2);
      caseGroup.add(bk);
      bz += bw + 0.02;
      k += 1;
    }
  }
  group.add(caseGroup);
  const pcase = toWorld(ROOM_HALF - 0.66, 1.9);
  // same rotation: the bookcase runs along the wall, so its 1.8 m is the world x extent
  addCollider(pcase.x, pcase.z, 1.8, 0.5);

  // something beside the bookcase so it is not a lone box on a wall
  // a leafy shrub for the corner: broad leaves on short stems, not a fan of fronds
  const shrub = new THREE.Group();
  shrub.position.set(ROOM_HALF - 0.95, 0.2, 3.6);
  const shrubPot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.19, 0.42, 14), mat(0xb07a52));
  shrubPot.position.y = 0.21;
  shrub.add(shrubPot);
  const shrubRim = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.27, 0.06, 14), mat(0x9c6a45));
  shrubRim.position.y = 0.42;
  shrub.add(shrubRim);
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 12), mat(0x4a3626));
  soil.position.y = 0.43;
  shrub.add(soil);
  const leafCols = [0x3f6b3a, 0x4a7a42, 0x35602f];
  const leafGeo = new THREE.SphereGeometry(1, 8, 6);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.2;
    const up = 0.55 + ((i * 7) % 10) / 10 * 0.75;
    const leaf = new THREE.Mesh(leafGeo, mat(leafCols[i % 3]));
    leaf.scale.set(0.1, 0.03, 0.19);
    leaf.position.set(Math.cos(a) * (0.1 + ((i * 3) % 7) / 20), up, Math.sin(a) * (0.1 + ((i * 5) % 7) / 20));
    leaf.rotation.set(0.5 * Math.sin(a), -a, 0.35);
    leaf.castShadow = true;
    shrub.add(leaf);
  }
  const shrubStem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.9, 6), mat(0x5a6b3a));
  shrubStem.position.y = 0.85;
  shrub.add(shrubStem);
  group.add(shrub);

  const chair = new THREE.Group();
  chair.position.set(3.5, 0, -1.4);
  chair.rotation.y = -1.9;
  const chairSeat = box(0.95, 0.42, 0.9, 0x2f5a6a);
  chairSeat.position.y = 0.46;
  chair.add(chairSeat);
  const chairBack = box(0.95, 0.85, 0.22, 0x2f5a6a);
  chairBack.position.set(0, 0.92, -0.36);
  chairBack.rotation.x = -0.1;
  chair.add(chairBack);
  [-1, 1].forEach((sx) => {
    const ca = box(0.18, 0.3, 0.9, 0x2f5a6a);
    ca.position.set(sx * 0.47, 0.66, 0);
    chair.add(ca);
  });
  [[-0.38, -0.32], [0.38, -0.32], [-0.38, 0.32], [0.38, 0.32]].forEach(([dx, dz]) => {
    const cl = box(0.09, 0.26, 0.09, 0x5a3f26);
    cl.position.set(dx, 0.13, dz);
    chair.add(cl);
  });
  const throwPil = box(0.4, 0.4, 0.14, 0xd8b878);
  throwPil.position.set(0.1, 0.78, -0.18);
  throwPil.rotation.z = 0.16;
  chair.add(throwPil);
  group.add(chair);
  colliderLocal(3.5, -1.4, 1.0, 1.0);

  const sideTable = new THREE.Group();
  sideTable.position.set(3.6, 0, -2.6);
  const stTop = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.06, 16), mat(0x7d5a38));
  stTop.position.y = 0.56;
  sideTable.add(stTop);
  const stStem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.56, 10), mat(0x5a3f26));
  stStem.position.y = 0.28;
  sideTable.add(stStem);
  const stBase = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.05, 12), mat(0x5a3f26));
  stBase.position.y = 0.03;
  sideTable.add(stBase);
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.11, 10), mat(0xe8ddc8));
  mug.position.set(0.12, 0.65, 0.05);
  sideTable.add(mug);
  group.add(sideTable);

  // brass lamp beside the sofa
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.06, 12), mat(0xb99a58, { metalness: 0.25, roughness: 0.55 }));
  lampBase.position.set(2.9, 0.24, -4.9);
  group.add(lampBase);
  const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.5, 8), mat(0xb99a58, { metalness: 0.25, roughness: 0.55 }));
  lampPole.position.set(2.9, 1.0, -4.9);
  group.add(lampPole);
  const shadeMat = mat(0xf6e2bc, { side: THREE.DoubleSide, emissive: 0xffb347, emissiveIntensity: 0.28, roughness: 0.95 });
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.42, 0.36, 24, 1, true), shadeMat);
  shade.position.set(2.9, 1.85, -4.9);
  group.add(shade);
  const shadeTop = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.012, 6, 24), mat(0xb99a58, { metalness: 0.25, roughness: 0.55 }));
  shadeTop.rotation.x = Math.PI / 2;
  shadeTop.position.set(2.9, 2.03, -4.9);
  group.add(shadeTop);
  const shadeBottom = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.012, 6, 28), mat(0xb99a58, { metalness: 0.25, roughness: 0.55 }));
  shadeBottom.rotation.x = Math.PI / 2;
  shadeBottom.position.set(2.9, 1.67, -4.9);
  group.add(shadeBottom);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: 0xffcf8a, emissiveIntensity: 0.85 }));
  bulb.position.set(2.9, 1.78, -4.9);
  group.add(bulb);
  const lampLight = new THREE.PointLight(0xffc98a, 9, 9, 2);
  lampLight.position.set(2.9, 1.8, -4.9);
  group.add(lampLight);

  // ceiling fan. Hung high and small it read as one dark plank sliding out of the ceiling, so
  // it hangs lower now with a downrod into the plaster, a motor body, four blades on irons and
  // a light kit under the motor.
  const fan = new THREE.Group();
  const fanY = ROOM_H - 0.62;
  fan.position.set(0, fanY, -1.6);
  const fanMetal = 0x3a3028;
  const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.07, 12), mat(fanMetal));
  canopy.position.y = ROOM_H - 0.16 - fanY;
  fan.add(canopy);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.42, 8), mat(fanMetal));
  rod.position.y = ROOM_H - 0.36 - fanY;
  fan.add(rod);
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.115, 0.2, 16), mat(fanMetal));
  motor.position.y = 0;
  fan.add(motor);
  const motorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.06, 14), mat(fanMetal));
  motorCap.position.y = -0.13;
  fan.add(motorCap);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const iron = box(0.24, 0.022, 0.05, 0x4a3a2c);
    iron.position.set(Math.cos(a) * 0.2, -0.04, Math.sin(a) * 0.2);
    iron.rotation.y = -a;
    fan.add(iron);
    const blade = box(0.86, 0.024, 0.2, 0x7a5636);
    blade.position.set(Math.cos(a) * 0.66, -0.04, Math.sin(a) * 0.66);
    blade.rotation.y = -a;
    blade.rotation.z = 0.08;
    fan.add(blade);
  }
  const globe = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 14, 10),
    new THREE.MeshStandardMaterial({ color: 0xfff2d2, emissive: 0xffca86, emissiveIntensity: 0.55, roughness: 0.5 })
  );
  globe.position.y = -0.2;
  globe.scale.set(1, 0.8, 1);
  fan.add(globe);
  group.add(fan);

  // a warm ceiling light, so the room reads from the door
  const roomLight = new THREE.PointLight(0xffdcb0, 19, 13, 2);
  roomLight.position.set(0, ROOM_H - 0.5, 0.5);
  group.add(roomLight);
  const fitting = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.14, 12), mat(0x3a3028));
  fitting.position.set(0, ROOM_H - 0.55, 0.5);
  group.add(fitting);

  // cornice round the ceiling, so the walls and the ceiling meet on a moulding and not a seam
  const corniceMat = mat(0xe8dcc2, { roughness: 0.92 });
  [-1, 1].forEach((sx) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, ROOM_FRONT - ROOM_BACK - 0.1), corniceMat);
    c.position.set(sx * (ROOM_HALF - 0.07), ROOM_H - 0.22, midZ);
    group.add(c);
  });
  [ROOM_BACK + 0.07, ROOM_FRONT - 0.07].forEach((cz) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(ROOM_HALF * 2 - 0.1, 0.16, 0.14), corniceMat);
    c.position.set(0, ROOM_H - 0.22, cz);
    group.add(c);
  });
  // a ceiling rose round the light fitting
  const ceilRose = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.06, 20), corniceMat);
  ceilRose.position.set(0, ROOM_H - 0.145, 0.5);
  group.add(ceilRose);

  // two framed pictures over the sofa. A frame with a blank middle reads as a blackboard, so
  // each carries a small painted scene of its own.
  // a small painted landscape: sky, a low sun, two dune lines and a palm, so the frame holds
  // a picture and not a beige panel
  const pictureTex = (skyTop, skyLow, ground) => {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 210;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 150);
    grad.addColorStop(0, skyTop);
    grad.addColorStop(1, skyLow);
    g.fillStyle = grad;
    g.fillRect(0, 0, 160, 150);
    g.fillStyle = 'rgba(255,238,200,0.85)';
    g.beginPath();
    g.arc(104, 96, 15, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = ground;
    g.beginPath();
    g.moveTo(0, 150);
    g.bezierCurveTo(40, 132, 92, 156, 160, 138);
    g.lineTo(160, 210);
    g.lineTo(0, 210);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(60,40,24,0.55)';
    g.beginPath();
    g.moveTo(0, 168);
    g.bezierCurveTo(50, 158, 100, 178, 160, 164);
    g.lineTo(160, 210);
    g.lineTo(0, 210);
    g.closePath();
    g.fill();
    // a palm, drawn as a trunk and six drooping fronds
    g.strokeStyle = 'rgba(48,32,20,0.8)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(44, 168);
    g.quadraticCurveTo(40, 140, 46, 122);
    g.stroke();
    g.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const a = -0.35 - i * 0.42;
      g.beginPath();
      g.moveTo(46, 122);
      g.quadraticCurveTo(46 + Math.cos(a) * 16, 122 + Math.sin(a) * 16, 46 + Math.cos(a) * 26, 122 + Math.sin(a) * 26 + 7);
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  [[-1.5, 1.05, '#e8c489', '#f0d6a6', '#b98d5c'], [0.9, 0.85, '#d9b98a', '#e6cfa4', '#a97f52']].forEach(([px, sc, a, b, gr]) => {
    const fw = 0.9 * sc;
    const fh = 1.18 * sc;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, 0.06), mat(0xb08b3e, { metalness: 0.45, roughness: 0.45 }));
    frame.position.set(px, 2.12, ROOM_BACK + 0.21);
    group.add(frame);
    const canvas = new THREE.Mesh(
      new THREE.PlaneGeometry(fw - 0.14, fh - 0.14),
      new THREE.MeshStandardMaterial({ map: pictureTex(a, b, gr), roughness: 0.9 })
    );
    canvas.position.set(px, 2.12, ROOM_BACK + 0.245);
    group.add(canvas);
  });

  // ---------------------------------------------------------------- the bedroom
  // A rear wing behind the living room's back wall, reached through the opening cut above.
  const BED_D = 7;
  const BED_BACK = ROOM_BACK - BED_D; // -14
  const BED_MID = (ROOM_BACK + BED_BACK) / 2; // -10.5
  const bedFloor = new THREE.Mesh(
    new THREE.BoxGeometry(ROOM_HALF * 2, 0.2, BED_D),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.72 })
  );
  bedFloor.position.set(0, 0.1, BED_MID);
  bedFloor.receiveShadow = true;
  group.add(bedFloor);
  const bedCeil = new THREE.Mesh(
    new THREE.BoxGeometry(ROOM_HALF * 2 + 0.4, 0.24, BED_D),
    new THREE.MeshStandardMaterial({ map: ceilTex, roughness: 0.95, emissive: 0xd9c6a4, emissiveIntensity: 0.34 })
  );
  bedCeil.position.set(0, ROOM_H, BED_MID);
  group.add(bedCeil);
  const TR_UP = ROOM_H + 0.15;   // the upper floor's surface
  const TR_PAR = 1.05;           // terrace parapet height
  [-1, 1].forEach((sx) => {
    if (sx < 0) {
      // the west wall of this wing stops at the terrace parapet: above it the terrace is
      // open to the sky, which is what makes it a roof terrace and not a room
      const low = new THREE.Mesh(new THREE.BoxGeometry(wallT, TR_UP, BED_D), roomWallMat);
      low.position.set(sx * ROOM_HALF, TR_UP / 2, BED_MID);
      low.receiveShadow = true;
      group.add(low);
      const par = new THREE.Mesh(new THREE.BoxGeometry(wallT, TR_PAR, BED_D), roomWallMat);
      par.position.set(sx * ROOM_HALF, TR_UP + TR_PAR / 2, BED_MID);
      par.receiveShadow = true;
      group.add(par);
    } else {
      const w = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, BED_D), roomWallMat);
      w.position.set(sx * ROOM_HALF, H / 2, BED_MID);
      w.receiveShadow = true;
      group.add(w);
    }
    colliderLocal(sx * ROOM_HALF, BED_MID, wallT + 0.1, BED_D);
  });
  // the rear wall is full height behind her room, and only a parapet along the terrace
  const rearWallE = new THREE.Mesh(new THREE.BoxGeometry(ROOM_HALF - 0.6, H, wallT), roomWallMat);
  rearWallE.position.set((0.6 + ROOM_HALF) / 2, H / 2, BED_BACK);
  rearWallE.receiveShadow = true;
  group.add(rearWallE);
  const rearWallW = new THREE.Mesh(new THREE.BoxGeometry(ROOM_HALF + 0.6, TR_UP + TR_PAR, wallT), roomWallMat);
  rearWallW.position.set((-ROOM_HALF + 0.6) / 2, (TR_UP + TR_PAR) / 2, BED_BACK);
  rearWallW.receiveShadow = true;
  group.add(rearWallW);
  colliderLocal(0, BED_BACK, ROOM_HALF * 2, wallT + 0.1);
  // skirting all round, matching the living room
  [[0, ROOM_BACK - 0.19, ROOM_HALF * 2, 0.06], [0, BED_BACK + 0.19, ROOM_HALF * 2, 0.06]].forEach(([x, z, w, d]) => {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), skirtMat);
    sk.position.set(x, 0.07, z);
    group.add(sk);
  });
  [-1, 1].forEach((sx) => {
    const sk = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, BED_D), skirtMat);
    sk.position.set(sx * (ROOM_HALF - 0.19), 0.07, BED_MID);
    group.add(sk);
  });

  if (addInterior) {
    const a = toWorld(-ROOM_HALF, BED_BACK);
    const b = toWorld(ROOM_HALF, ROOM_BACK);
    addInterior(Math.min(a.x, b.x), Math.max(a.x, b.x), Math.min(a.z, b.z), Math.max(a.z, b.z), 3.9);
  }

  // the bed: frame, mattress, duvet turned back, two pillows, a headboard
  const bedWood = 0x6b4a2e;
  const bedGroup = new THREE.Group();
  bedGroup.position.set(-4.4, 0, BED_MID - 0.6);
  const bedFrame = box(2.0, 0.34, 2.3, bedWood);
  bedFrame.position.y = 0.2;
  bedGroup.add(bedFrame);
  const headboard = box(2.14, 1.05, 0.12, bedWood);
  headboard.position.set(0, 0.75, -1.16);
  bedGroup.add(headboard);
  const mattress = box(1.9, 0.24, 2.16, 0xf2ead8);
  mattress.position.y = 0.48;
  bedGroup.add(mattress);
  // the duvet drapes over the mattress and turns back at the pillows: one flat white box read
  // as a foam slab from the doorway
  const duvet = box(2.02, 0.2, 1.62, 0xc98a63);
  duvet.position.set(0, 0.62, 0.34);
  bedGroup.add(duvet);
  const duvetDrop = box(2.02, 0.3, 0.06, 0xb87a55);
  duvetDrop.position.set(0, 0.52, 1.16);
  bedGroup.add(duvetDrop);
  const duvetFold = box(1.98, 0.1, 0.34, 0xf7f1e4);
  duvetFold.position.set(0, 0.73, -0.5);
  bedGroup.add(duvetFold);
  const runner = box(2.04, 0.08, 0.5, 0x2f5d5a);
  runner.position.set(0, 0.73, 0.86);
  bedGroup.add(runner);
  [-0.46, 0.46].forEach((px) => {
    const pil = box(0.8, 0.22, 0.44, 0xf7f1e4);
    pil.position.set(px, 0.74, -0.92);
    pil.rotation.x = -0.3;
    bedGroup.add(pil);
  });
  const cushion = box(0.52, 0.3, 0.14, 0xb5724f);
  cushion.position.set(0.02, 0.79, -0.62);
  cushion.rotation.x = -0.22;
  bedGroup.add(cushion);
  [[-0.92, -1.05], [0.92, -1.05], [-0.92, 1.05], [0.92, 1.05]].forEach(([dx, dz]) => {
    const leg = box(0.12, 0.2, 0.12, 0x4a3220);
    leg.position.set(dx, 0.1, dz);
    bedGroup.add(leg);
  });
  group.add(bedGroup);
  colliderLocal(-4.4, BED_MID - 0.6, 2.1, 2.4);

  // nightstands and their lamps
  const nightMat = 0x7a5533;
  [[-6.05, -11.35], [-2.75, -11.35]].forEach(([nx, nz]) => {
    const stand = box(0.48, 0.52, 0.42, nightMat);
    stand.position.set(nx, 0.26, nz);
    group.add(stand);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), mat(0xb99a58, { metalness: 0.3, roughness: 0.5 }));
    knob.position.set(nx, 0.34, nz + 0.22);
    group.add(knob);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.04, 12), mat(0xb99a58, { metalness: 0.3, roughness: 0.5 }));
    base.position.set(nx, 0.54, nz);
    group.add(base);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 8), mat(0xb99a58, { metalness: 0.3, roughness: 0.5 }));
    stem.position.set(nx, 0.68, nz);
    group.add(stem);
    const shade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.17, 0.18, 16, 1, true),
      mat(0xf6e2bc, { side: THREE.DoubleSide, emissive: 0xffb347, emissiveIntensity: 0.25, roughness: 0.95 })
    );
    shade.position.set(nx, 0.86, nz);
    group.add(shade);
    colliderLocal(nx, nz, 0.5, 0.45);
  });

  // wardrobe on the right wall, doors and handles
  // against the west wall, doors facing the room. On the partition wall its back filled the
  // doorway sight line and the wardrobe read as a plain brown slab with no doors at all.
  const ward = new THREE.Group();
  ward.position.set(-ROOM_HALF + 0.42, 0, BED_MID - 1.6);
  const wardBody = box(0.72, 2.3, 2.2, 0x8a6238);
  wardBody.position.y = 1.15;
  ward.add(wardBody);
  [-0.54, 0.54].forEach((dz) => {
    const door = box(0.06, 2.14, 1.0, 0x9c7040);
    door.position.set(0.38, 1.15, dz);
    ward.add(door);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.16, 8), mat(0xb99a58, { metalness: 0.5, roughness: 0.4 }));
    handle.position.set(0.44, 1.15, dz + (dz < 0 ? 0.42 : -0.42));
    ward.add(handle);
  });
  const wardTop = box(0.8, 0.06, 2.26, 0x7a5533);
  wardTop.position.y = 2.33;
  ward.add(wardTop);
  group.add(ward);
  colliderLocal(-ROOM_HALF + 0.42, BED_MID - 1.6, 0.8, 2.3);

  // a rug under the bed and a bench at its foot
  const bedRug = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.03, 3.0), new THREE.MeshStandardMaterial({ color: 0x8a5a4a, roughness: 0.95 }));
  bedRug.position.set(-4.4, 0.225, BED_MID - 0.4);
  group.add(bedRug);
  const bench = box(1.5, 0.36, 0.46, 0x6b4a2e);
  bench.position.set(-4.4, 0.34, BED_MID + 1.15);
  group.add(bench);

  // light: a pendant over the bed and a warm fill for the room
  const bedLight = new THREE.PointLight(0xffdcb0, 13, 11, 2);
  bedLight.position.set(-4.4, ROOM_H - 0.6, BED_MID - 0.4);
  group.add(bedLight);
  const bedPendant = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 6), mat(0x3a3028));
  bedPendant.position.set(-4.4, ROOM_H - 0.3, BED_MID - 0.4);
  group.add(bedPendant);
  const bedShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.3, 0.26, 18, 1, true),
    mat(0xf6e2bc, { side: THREE.DoubleSide, emissive: 0xffb347, emissiveIntensity: 0.3, roughness: 0.95 })
  );
  bedShade.position.set(-4.4, ROOM_H - 0.62, BED_MID - 0.4);
  group.add(bedShade);

  // cornice round the bedroom ceiling, matching the living room
  [-1, 1].forEach((sx) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, BED_D - 0.1), corniceMat);
    c.position.set(sx * (ROOM_HALF - 0.07), ROOM_H - 0.22, BED_MID);
    group.add(c);
  });
  [BED_BACK + 0.07, ROOM_BACK - 0.07].forEach((cz) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(ROOM_HALF * 2 - 0.1, 0.16, 0.14), corniceMat);
    c.position.set(0, ROOM_H - 0.22, cz);
    group.add(c);
  });
  // two framed scenes on the rear wall over the headboard
  [[-6.3, 0.95, '#e6cfa4', '#f2dcb6', '#b98d5c'], [-2.5, 0.8, '#dfc39a', '#efd9b0', '#a97f52']].forEach(([px, sc, a, b, gr]) => {
    const fw = 0.9 * sc;
    const fh = 1.18 * sc;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(fw, fh, 0.06), mat(0xb08b3e, { metalness: 0.45, roughness: 0.45 }));
    frame.position.set(px, 2.05, BED_BACK + 0.21);
    group.add(frame);
    const canvas = new THREE.Mesh(
      new THREE.PlaneGeometry(fw - 0.14, fh - 0.14),
      new THREE.MeshStandardMaterial({ map: pictureTex(a, b, gr), roughness: 0.9 })
    );
    canvas.position.set(px, 2.05, BED_BACK + 0.245);
    group.add(canvas);
  });

  // ---------------------------------------------------------------- the kitchen
  // The rear wing is split in two: the bedroom takes the west half, the kitchen the east half,
  // with a partition between them. The doorway cut in the living room's back wall opens into
  // the kitchen, and the kitchen opens into the bedroom, so the house circulates.
  const KIT_X0 = 0.6; // the partition
  const KIT_X1 = ROOM_HALF;
  const KIT_Z0 = BED_BACK;
  const KIT_Z1 = ROOM_BACK;
  const KIT_CX = (KIT_X0 + KIT_X1) / 2;
  const KIT_CZ = (KIT_Z0 + KIT_Z1) / 2;
  const KIT_W = KIT_X1 - KIT_X0;
  const KIT_D = KIT_Z1 - KIT_Z0;
  const PART_DOOR_Z = KIT_CZ - 0.2;
  // the doorway into the kitchen was the narrowest opening in the house: 1.15 m clear,
  // which is 0.47 m of walkable width after the player's 0.34 m radius, and it read as a
  // slot beside the 1.9 m doors either side of it. 1.7 m matches a real interior door.
  const PART_DOOR_W = 1.7;
  // the partition, with the doorway through to the bedroom
  {
    const pz0 = PART_DOOR_Z - PART_DOOR_W / 2;
    const pz1 = PART_DOOR_Z + PART_DOOR_W / 2;
    for (const [z0, z1] of [[KIT_Z0, pz0], [pz1, KIT_Z1]]) {
      const d = z1 - z0;
      const seg = new THREE.Mesh(new THREE.BoxGeometry(wallT, H, d), roomWallMat);
      seg.position.set(KIT_X0, H / 2, (z0 + z1) / 2);
      seg.receiveShadow = true;
      group.add(seg);
      colliderLocal(KIT_X0, (z0 + z1) / 2, wallT + 0.1, d);
    }
    const over = new THREE.Mesh(new THREE.BoxGeometry(wallT, H - 2.3, PART_DOOR_W), roomWallMat);
    over.position.set(KIT_X0, (H + 2.3) / 2, PART_DOOR_Z);
    over.receiveShadow = true;
    group.add(over);
    const rev = mat(0xcbb18d, { roughness: 0.95 });
    [-1, 1].forEach((sz) => {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(wallT + 0.04, 2.3, 0.05), rev);
      jamb.position.set(KIT_X0, 1.15, PART_DOOR_Z + sz * (PART_DOOR_W / 2 - 0.025));
      group.add(jamb);
    });
    const head = new THREE.Mesh(new THREE.BoxGeometry(wallT + 0.04, 0.05, PART_DOOR_W), rev);
    head.position.set(KIT_X0, 2.275, PART_DOOR_Z);
    group.add(head);
  }
  // the counter run down the east wall: base cupboards, a stone top, a tiled splashback
  const cabMat = mat(0x7d5a3c, { roughness: 0.7 });
  const topMat = mat(0xd9d2c4, { roughness: 0.5 });
  const tileMat = mat(0xeae3d6, { roughness: 0.45 });
  const counterX = KIT_X1 - 0.35;
  const cabinets = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.82, 4.4), cabMat);
  cabinets.position.set(counterX, 0.41, KIT_CZ - 0.3);
  cabinets.castShadow = true;
  group.add(cabinets);
  const worktop = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.06, 4.5), topMat);
  worktop.position.set(counterX, 0.85, KIT_CZ - 0.3);
  worktop.receiveShadow = true;
  group.add(worktop);
  const splash = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.68, 4.4), tileMat);
  splash.position.set(KIT_X1 - 0.08, 1.225, KIT_CZ - 0.3);
  group.add(splash);
  {
    colliderLocal(counterX, KIT_CZ - 0.3, 0.7, 4.5);
  }
  for (let i = 0; i < 5; i++) {
    const dz = KIT_CZ - 2.4 + i * 0.9;
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.72, 0.8), mat(0x8a6544, { roughness: 0.6 }));
    door.position.set(counterX - 0.31, 0.43, dz);
    group.add(door);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.12), mat(0x3d3630, { metalness: 0.5, roughness: 0.4 }));
    handle.position.set(counterX - 0.34, 0.62, dz + 0.3);
    group.add(handle);
  }
  const basin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.5), mat(0xb9bec2, { metalness: 0.6, roughness: 0.35 }));
  basin.position.set(counterX, 0.83, KIT_CZ - 1.5);
  group.add(basin);
  const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 8), mat(0xc9ced2, { metalness: 0.7, roughness: 0.3 }));
  tap.position.set(KIT_X1 - 0.2, 0.98, KIT_CZ - 1.5);
  group.add(tap);
  const hob = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.55), mat(0x2e2c2a, { roughness: 0.4 }));
  hob.position.set(counterX, 0.88, KIT_CZ + 0.7);
  group.add(hob);
  for (const [bx, bz] of [[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]]) {
    const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.015, 12), mat(0x1b1a19, { roughness: 0.5 }));
    burner.position.set(counterX + bx, 0.905, KIT_CZ + 0.7 + bz);
    group.add(burner);
  }
  const kitHood = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.62), mat(0xc8ccd0, { metalness: 0.5, roughness: 0.4 }));
  kitHood.position.set(counterX, 1.9, KIT_CZ + 0.7);
  group.add(kitHood);
  // the chimney runs from the hood to the ceiling: the 0.55 m stub stopped in mid air and
  // read as a white box stuck to a bare wall
  const kitHoodTop = 1.98;
  const kitChimH = ROOM_H - kitHoodTop;
  const kitHoodPipe = new THREE.Mesh(new THREE.BoxGeometry(0.34, kitChimH, 0.34), mat(0xc8ccd0, { metalness: 0.5, roughness: 0.4 }));
  kitHoodPipe.position.set(counterX, kitHoodTop + kitChimH / 2, KIT_CZ + 0.7);
  group.add(kitHoodPipe);
  const kitHoodCrown = box(0.44, 0.07, 0.44, 0xb4b9bd);
  kitHoodCrown.position.set(counterX, ROOM_H - 0.035, KIT_CZ + 0.7);
  group.add(kitHoodCrown);
  const splashShelf = box(0.26, 0.05, 4.4, 0xbfa47c);
  splashShelf.position.set(KIT_X1 - 0.2, 1.6, KIT_CZ - 0.3);
  group.add(splashShelf);
  const splashShelf2 = box(0.22, 0.05, 3.2, 0xbfa47c);
  splashShelf2.position.set(KIT_X1 - 0.18, 2.02, KIT_CZ - 0.6);
  group.add(splashShelf2);
  [[0xe6ddd0, 0.16], [0x9fb8b0, 0.12], [0xc9a97c, 0.14], [0xc0483c, 0.11]].forEach(([col, h], k) => {
    const j2 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, h, 10), mat(col, { roughness: 0.5 }));
    j2.position.set(KIT_X1 - 0.18, 2.05 + h / 2, KIT_CZ - 1.5 + k * 0.3);
    group.add(j2);
  });
  const kfHerb = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 0.14, 10), mat(0xb5875a, { roughness: 0.9 }));
  kfHerb.position.set(KIT_X1 - 0.2, 1.7, KIT_CZ + 1.5);
  group.add(kfHerb);
  [[0, 0.3, 0], [0.07, 0.24, 0.05], [-0.06, 0.22, -0.04]].forEach(([dx, h, dz]) => {
    const lf = new THREE.Mesh(new THREE.ConeGeometry(0.07, h, 6), mat(0x4f7a46, { roughness: 0.9 }));
    lf.position.set(KIT_X1 - 0.2 + dx, 1.77 + h / 2, KIT_CZ + 1.5 + dz);
    group.add(lf);
  });
  [[0xe6ddd0, 0.12], [0x9fb8b0, 0.1], [0xc9a97c, 0.13]].forEach(([col, h], k) => {
    const j = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, h, 10), mat(col, { roughness: 0.5 }));
    j.position.set(KIT_X1 - 0.13, 1.62 + h / 2, KIT_CZ + 1.4 + k * 0.24);
    group.add(j);
  });
  const hobSplash = box(0.05, 0.52, 0.86, tileMat);
  hobSplash.position.set(KIT_X1 - 0.07, 1.72, KIT_CZ + 0.7);
  group.add(hobSplash);
  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.72, 1.9), cabMat);
  upper.position.set(KIT_X1 - 0.2, 1.85, KIT_CZ - 1.9);
  upper.castShadow = true;
  group.add(upper);
  for (let i = 0; i < 2; i++) {
    const ud = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.62, 0.9), mat(0x8a6544, { roughness: 0.6 }));
    ud.position.set(KIT_X1 - 0.38, 1.85, KIT_CZ - 2.35 + i * 0.92);
    group.add(ud);
  }
  const fridge = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.75, 0.72), mat(0xdfe4e6, { roughness: 0.35, metalness: 0.25 }));
  fridge.position.set(counterX, 0.88, KIT_CZ + 1.35);
  fridge.castShadow = true;
  group.add(fridge);
  const fridgeSplit = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.02, 0.74), mat(0xa9b0b4, { metalness: 0.4, roughness: 0.4 }));
  fridgeSplit.position.set(counterX, 1.12, KIT_CZ + 1.35);
  group.add(fridgeSplit);
  {
    colliderLocal(counterX, KIT_CZ + 1.35, 0.8, 0.8);
  }
  // the table and two chairs, under the pendant lamps
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.06, 0.85), mat(0x8b6440, { roughness: 0.55 }));
  tableTop.position.set(KIT_CX - 0.5, 0.74, KIT_CZ - 0.2);
  tableTop.castShadow = true;
  group.add(tableTop);
  for (const [lx, lz] of [[-0.42, -0.3], [0.42, -0.3], [-0.42, 0.3], [0.42, 0.3]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.06), mat(0x6f4f33, { roughness: 0.6 }));
    leg.position.set(KIT_CX - 0.5 + lx, 0.36, KIT_CZ - 0.2 + lz);
    group.add(leg);
  }
  {
    colliderLocal(KIT_CX - 0.5, KIT_CZ - 0.2, 1.1, 0.9);
  }
  [-1, 1].forEach((sz) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.42), mat(0x9a7550, { roughness: 0.6 }));
    seat.position.set(KIT_CX - 0.5, 0.45, KIT_CZ - 0.2 + sz * 0.72);
    group.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.45, 0.05), mat(0x9a7550, { roughness: 0.6 }));
    back.position.set(KIT_CX - 0.5, 0.68, KIT_CZ - 0.2 + sz * 0.93);
    group.add(back);
    [-1, 1].forEach((sx2) => {
      const cl = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.44, 0.04), mat(0x6f4f33, { roughness: 0.6 }));
      cl.position.set(KIT_CX - 0.5 + sx2 * 0.18, 0.22, KIT_CZ - 0.2 + sz * 0.72);
      group.add(cl);
    });
  });
  [-0.55, 0.35].forEach((dx) => {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.5, 6), mat(0x2b2620));
    cord.position.set(KIT_CX - 0.5 + dx, ROOM_H - 0.35, KIT_CZ - 0.2);
    group.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.16, 12, 1, true), mat(0xb8613a, { roughness: 0.6, side: THREE.DoubleSide }));
    shade.position.set(KIT_CX - 0.5 + dx, ROOM_H - 0.62, KIT_CZ - 0.2);
    group.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffd9a0, emissiveIntensity: 1.6 }));
    bulb.position.set(KIT_CX - 0.5 + dx, ROOM_H - 0.68, KIT_CZ - 0.2);
    group.add(bulb);
  });
  // the partition wall behind the table was bare; a clock, two prints, a shelf and a mug rail
  const kWallX = KIT_X0 + wallT / 2 + 0.03;
  const kClockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 18), mat(0xf4eee0, { roughness: 0.6 }));
  kClockFace.rotation.z = Math.PI / 2;
  kClockFace.position.set(kWallX, 2.28, KIT_CZ - 0.1);
  group.add(kClockFace);
  const kClockRim = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.03, 18), mat(0x4a3a2c));
  kClockRim.rotation.z = Math.PI / 2;
  kClockRim.position.set(kWallX - 0.01, 2.28, KIT_CZ - 0.1);
  group.add(kClockRim);
  [[-0.9, 0x2f5d5a], [0.75, 0x8d4a3c]].forEach(([dz, col]) => {
    const fr = box(0.03, 0.52, 0.4, 0xf2e8d2);
    fr.position.set(kWallX, 1.92, KIT_CZ - 0.1 + dz);
    group.add(fr);
    const art = box(0.02, 0.4, 0.3, col);
    art.position.set(kWallX + 0.01, 1.92, KIT_CZ - 0.1 + dz);
    group.add(art);
  });
  const kShelf = box(0.24, 0.04, 1.15, 0x8a6238);
  kShelf.position.set(kWallX + 0.1, 1.62, KIT_CZ + 1.75);
  group.add(kShelf);
  [[0x9fb8b0, 0.16], [0xd8c3a8, 0.13], [0x8d4a3c, 0.11], [0xc9a97c, 0.14]].forEach(([col, h], k) => {
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, h, 10), mat(col, { roughness: 0.4 }));
    jar.position.set(kWallX + 0.1, 1.64 + h / 2, KIT_CZ + 1.32 + k * 0.26);
    group.add(jar);
  });
  const kRail = box(0.03, 0.03, 0.8, 0xc8ccce);
  kRail.position.set(kWallX + 0.06, 1.78, KIT_CZ - 2.0);
  group.add(kRail);
  [0xe6ddd0, 0x9fb8b0, 0xe6ddd0].forEach((col, k) => {
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.1, 10), mat(col, { roughness: 0.5 }));
    mug.position.set(kWallX + 0.1, 1.7, KIT_CZ - 2.25 + k * 0.25);
    group.add(mug);
  });
  const fruitBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.11, 0.09, 14), mat(0xc9a97c, { roughness: 0.5 }));
  fruitBowl.position.set(counterX, 0.93, KIT_CZ - 0.6);
  group.add(fruitBowl);
  [0xd9a03c, 0x8d4a3c, 0xc0483c].forEach((col, k) => {
    const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), mat(col, { roughness: 0.5 }));
    fruit.position.set(counterX + (k - 1) * 0.07, 0.99, KIT_CZ - 0.6 + (k % 2) * 0.05);
    group.add(fruit);
  });
  const teaTowel = box(0.24, 0.32, 0.02, 0xe6ddd0);
  teaTowel.position.set(counterX - 0.33, 0.72, KIT_CZ - 2.1);
  group.add(teaTowel);
  // the front wall beside the door from the living room was bare: a print and a tall plant
  const kfPrint = box(0.9, 0.66, 0.03, 0xf2e8d2);
  kfPrint.position.set(4.9, 2.05, KIT_Z1 - 1.06);
  group.add(kfPrint);
  const kfArt = box(0.74, 0.5, 0.02, 0x4f7a46);
  kfArt.position.set(4.9, 2.05, KIT_Z1 - 1.07);
  {
    // the print had a flat colour panel inside it; give it a picture so it earns the wall
    const picC = document.createElement('canvas');
    picC.width = 148;
    picC.height = 100;
    const picG = picC.getContext('2d');
    const sky = picG.createLinearGradient(0, 0, 0, 66);
    sky.addColorStop(0, '#e2bd7d');
    sky.addColorStop(1, '#f7e8c4');
    picG.fillStyle = sky;
    picG.fillRect(0, 0, 148, 66);
    picG.fillStyle = '#d9a95c';
    picG.beginPath();
    picG.arc(108, 30, 12, 0, Math.PI * 2);
    picG.fill();
    picG.fillStyle = '#b98a4e';
    picG.beginPath();
    picG.moveTo(0, 70);
    picG.quadraticCurveTo(40, 52, 84, 68);
    picG.quadraticCurveTo(120, 78, 148, 62);
    picG.lineTo(148, 100);
    picG.lineTo(0, 100);
    picG.fill();
    picG.fillStyle = '#8d6a3c';
    picG.beginPath();
    picG.moveTo(0, 84);
    picG.quadraticCurveTo(52, 72, 100, 88);
    picG.quadraticCurveTo(128, 96, 148, 84);
    picG.lineTo(148, 100);
    picG.lineTo(0, 100);
    picG.fill();
    const picTex = new THREE.CanvasTexture(picC);
    picTex.colorSpace = THREE.SRGBColorSpace;
    kfArt.material = new THREE.MeshBasicMaterial({ map: picTex });
  }
  group.add(kfArt);
  // the wall either side of the print was still bare: a clock on one side, a jar shelf on the other
  {
    const kfWall = KIT_Z1 - 1.065;
    // a clock face at play distance is a white disc, and the bathroom already has a mirror: this is a
    // rail with pans on it, which reads as a kitchen from the doorway
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.92, 10), mat(0x8a6544, { roughness: 0.5, metalness: 0.5 }));
    rail.rotation.z = Math.PI / 2;
    rail.position.set(3.45, 2.3, kfWall + 0.05);
    group.add(rail);
    [-0.3, -0.02, 0.28].forEach((dx, i) => {
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 5, 10), mat(0x6b4b32, { roughness: 0.5, metalness: 0.5 }));
      hook.position.set(3.45 + dx, 2.27, kfWall + 0.05);
      group.add(hook);
      const panW = [0.26, 0.2, 0.16][i];
      const pan = new THREE.Mesh(new THREE.CylinderGeometry(panW / 2, panW / 2 * 0.86, 0.05, 16), mat(0x4a4a4e, { roughness: 0.45, metalness: 0.6 }));
      pan.rotation.x = Math.PI / 2;
      pan.position.set(3.45 + dx, 2.27 - 0.13 - panW / 2, kfWall + 0.075);
      group.add(pan);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.13, 0.03), mat(0x2e2a26, { roughness: 0.6 }));
      handle.position.set(3.45 + dx, 2.27 - 0.06, kfWall + 0.05);
      group.add(handle);
    });
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.045, 0.17), mat(0x8a6544, { roughness: 0.8 }));
    shelf.position.set(6.1, 1.62, kfWall + 0.085);
    group.add(shelf);
    [[6.1 - 0.32, 0.11, 0xd9c9a8], [6.1 - 0.04, 0.14, 0xc98f5a], [6.1 + 0.28, 0.09, 0xa85c46]].forEach(([jx, jh, jc]) => {
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, jh * 2, 12), mat(jc, { roughness: 0.5 }));
      jar.position.set(jx, 1.64 + jh, kfWall + 0.085);
      group.add(jar);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 12), mat(0x6b4b32, { roughness: 0.6 }));
      lid.position.set(jx, 1.64 + jh * 2 + 0.015, kfWall + 0.085);
      group.add(lid);
    });
  }
  const kfPot = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.3, 12), mat(0xb5875a, { roughness: 0.9 }));
  kfPot.position.set(2.5, 0.15, KIT_Z1 - 0.4);
  group.add(kfPot);
  [[0, 0.55, 0], [0.16, 0.44, 0.08], [-0.15, 0.42, -0.06], [0.05, 0.38, -0.16]].forEach(([dx, h, dz]) => {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.12, h, 7), mat(0x4f7a46, { roughness: 0.9 }));
    leaf.position.set(2.5 + dx, 0.3 + h / 2, KIT_Z1 - 0.4 + dz);
    group.add(leaf);
  });
  const kitLight = new THREE.PointLight(0xffdcb0, 10, 8, 2);
  kitLight.position.set(KIT_CX - 0.3, ROOM_H - 0.75, KIT_CZ - 0.2);
  group.add(kitLight);

  // ---------------------------------------------------------------- the bathroom
  // A corner taken out of the bedroom's north-east side: the bedroom was 8.6 m wide and had
  // nowhere to wash. Walls, then the fittings, then the light.
  const BA_X0 = -2.6, BA_X1 = 0.6, BA_Z0 = -9.8, BA_Z1 = -7.0;
  const BA_CX = (BA_X0 + BA_X1) / 2, BA_CZ = (BA_Z0 + BA_Z1) / 2;
  const tileWall = 0xe4e9e7;
  const baTile = tileTex(6, 6, 'rgb(226,232,230)', '#b9c2c0', 8);
  baTile.repeat.set((BA_X1 - BA_X0) / 1.2, (BA_Z1 - BA_Z0) / 1.2);
  const baFloor = new THREE.Mesh(
    new THREE.BoxGeometry(BA_X1 - BA_X0 + 0.26, 0.02, BA_Z1 - BA_Z0 + 0.26),
    new THREE.MeshStandardMaterial({ map: baTile, roughness: 0.55 })
  );
  baFloor.position.set(BA_CX, 0.215, BA_CZ);
  baFloor.receiveShadow = true;
  group.add(baFloor);
  // partition down the west side
  const baWest = box(0.1, ROOM_H, BA_Z1 - BA_Z0, tileWall);
  baWest.position.set(BA_X0 - 0.05, ROOM_H / 2, BA_CZ);
  group.add(baWest);
  // the south wall, with the door in it
  const baDoorW = 0.9, baDoorX = -0.6;
  [[BA_X0, baDoorX - baDoorW / 2], [baDoorX + baDoorW / 2, BA_X1]].forEach(([x0, x1]) => {
    const seg = box(x1 - x0, ROOM_H, 0.1, tileWall);
    seg.position.set((x0 + x1) / 2, ROOM_H / 2, BA_Z0 - 0.05);
    group.add(seg);
    colliderLocal((x0 + x1) / 2, BA_Z0 - 0.05, x1 - x0, 0.2);
  });
  const baHead = box(baDoorW, ROOM_H - 2.1, 0.1, tileWall);
  baHead.position.set(baDoorX, 2.1 + (ROOM_H - 2.1) / 2, BA_Z0 - 0.05);
  group.add(baHead);
  [-1, 1].forEach((sx) => {
    const jamb = box(0.07, 2.1, 0.15, 0xe8e2d6);
    jamb.position.set(baDoorX + sx * (baDoorW / 2), 1.05, BA_Z0 - 0.05);
    group.add(jamb);
  });
  colliderLocal(BA_X0 - 0.05, BA_CZ, 0.2, BA_Z1 - BA_Z0);
  addInterior(BA_X0, BA_X1, BA_Z0, BA_Z1, ROOM_H);

  // the wc, against the east wall
  const wcWhite = 0xf7f7f3;
  const wcBase = box(0.26, 0.36, 0.4, wcWhite);
  wcBase.position.set(0.36, 0.3, -8.9);
  group.add(wcBase);
  const wcBowl = box(0.36, 0.14, 0.44, wcWhite);
  wcBowl.position.set(0.34, 0.47, -8.9);
  group.add(wcBowl);
  const wcSeat = box(0.4, 0.05, 0.46, 0xffffff);
  wcSeat.position.set(0.34, 0.56, -8.9);
  group.add(wcSeat);
  const wcTank = box(0.16, 0.52, 0.42, wcWhite);
  wcTank.position.set(0.52, 0.62, -8.9);
  group.add(wcTank);
  const wcLid = box(0.2, 0.04, 0.44, 0xeceae4);
  wcLid.position.set(0.52, 0.9, -8.9);
  group.add(wcLid);
  const wcFlush = box(0.02, 0.14, 0.2, 0xc8ccce, { metalness: 0.6, roughness: 0.3 });
  wcFlush.position.set(0.44, 0.72, -8.9);
  group.add(wcFlush);
  const rollArm = box(0.1, 0.02, 0.02, 0xc8ccce, { metalness: 0.6, roughness: 0.3 });
  rollArm.position.set(0.4, 0.62, -8.55);
  group.add(rollArm);
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.1, 12), mat(0xf7f7f3, { roughness: 0.9 }));
  roll.rotation.x = Math.PI / 2;
  roll.position.set(0.34, 0.62, -8.55);
  group.add(roll);

  // basin on the south wall, with a mirror over it
  const vanCab = box(0.62, 0.48, 0.42, 0x8a6238);
  vanCab.position.set(-1.9, 0.52, -9.55);
  group.add(vanCab);
  const vanTop = box(0.68, 0.06, 0.46, 0xf2f0ea);
  vanTop.position.set(-1.9, 0.79, -9.55);
  group.add(vanTop);
  const basinBowl = box(0.44, 0.1, 0.3, 0xffffff);
  basinBowl.position.set(-1.9, 0.87, -9.55);
  group.add(basinBowl);
  const tapStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 10), mat(0xc8ccce, { metalness: 0.8, roughness: 0.25 }));
  tapStem.position.set(-1.9, 1.0, -9.72);
  group.add(tapStem);
  const tapSpout = box(0.05, 0.04, 0.16, 0xc8ccce, { metalness: 0.8, roughness: 0.25 });
  tapSpout.position.set(-1.9, 1.11, -9.64);
  group.add(tapSpout);
  // a mirror with no environment map renders black; this one is pale glass with a light
  // behind it, so it reads as a mirror instead of a blackboard
  const mirrorGlassMat = new THREE.MeshStandardMaterial({
    color: 0xe4f1f4, metalness: 0.45, roughness: 0.08, emissive: 0x9ec2c9, emissiveIntensity: 0.28,
  });
  const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.82, 0.04), mirrorGlassMat);
  mirror.position.set(-1.9, 1.78, -9.74);
  group.add(mirror);
  const mFrame = 0xbfa47c;
  const mfTop = box(0.72, 0.06, 0.06, mFrame);
  mfTop.position.set(-1.9, 2.22, -9.76);
  group.add(mfTop);
  const mfBot = box(0.72, 0.06, 0.06, mFrame);
  mfBot.position.set(-1.9, 1.34, -9.76);
  group.add(mfBot);
  [-1, 1].forEach((sx) => {
    const mfSide = box(0.06, 0.94, 0.06, mFrame);
    mfSide.position.set(-1.9 + sx * 0.33, 1.78, -9.76);
    group.add(mfSide);
  });
  const mLightBar = box(0.6, 0.05, 0.1, 0xf6efe0, { emissive: 0xffe9c4, emissiveIntensity: 0.9 });
  mLightBar.position.set(-1.9, 2.3, -9.7);
  group.add(mLightBar);
  const soap = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.13, 10), mat(0xd8c3a8, { roughness: 0.35 }));
  soap.position.set(-1.7, 0.98, -9.5);
  group.add(soap);
  const foldTowel = box(0.3, 0.06, 0.2, 0xf2ece0);
  foldTowel.position.set(-2.05, 0.85, -9.45);
  group.add(foldTowel);
  const baMat = box(0.9, 0.02, 0.6, 0xcfd8d6);
  baMat.position.set(-1.9, 0.235, -9.1);
  group.add(baMat);
  const baBin = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.34, 12), mat(0xdfe4e6, { roughness: 0.5 }));
  baBin.position.set(-1.35, 0.4, -9.5);
  group.add(baBin);

  // shower in the north-west corner: tray, two glass panels, head and tiles
  // the tray's edge used to sit on the tile line and showed a warm band underneath it:
  // the tray now starts below the floor slab, so its edge is closed all the way down
  const trayStep = box(1.16, 0.26, 1.06, 0xd8dedd);
  trayStep.position.set(-2.05, 0.23, -7.5);
  group.add(trayStep);
  const tray = box(1.1, 0.06, 1.0, 0xeef2f2);
  tray.position.set(-2.05, 0.37, -7.5);
  group.add(tray);
  const trayChrome = box(1.1, 0.02, 0.03, 0xc8ccce, { metalness: 0.8, roughness: 0.25 });
  trayChrome.position.set(-2.05, 0.4, -7.99);
  group.add(trayChrome);
  [[0x9fb8b0, 0.13], [0xe6ddd0, 0.1], [0xc0483c, 0.11]].forEach(([col, h], k) => {
    const bt = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, h, 8), mat(col, { roughness: 0.4 }));
    bt.position.set(-2.45, 1.42 + h / 2, -7.2 + k * 0.12);
    group.add(bt);
  });
  const sShelf = box(0.16, 0.03, 0.36, 0xeef2f2);
  sShelf.position.set(-2.45, 1.4, -7.26);
  group.add(sShelf);
  const sHandle = box(0.03, 0.28, 0.03, 0xc8ccce, { metalness: 0.8, roughness: 0.25 });
  sHandle.position.set(-1.47, 1.2, -7.95);
  group.add(sHandle);
  const showerTile = box(0.03, 1.9, 1.0, 0xcbdce0);
  showerTile.position.set(-2.56, 1.35, -7.5);
  group.add(showerTile);
  const sGlassA = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.9, 1.0), glassMat);
  sGlassA.position.set(-1.5, 1.15, -7.5);
  group.add(sGlassA);
  const sGlassB = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, 0.04), glassMat);
  sGlassB.position.set(-2.05, 1.15, -8.0);
  group.add(sGlassB);
  const sArm = box(0.3, 0.04, 0.04, 0xc8ccce, { metalness: 0.8, roughness: 0.25 });
  sArm.position.set(-2.42, 2.1, -7.5);
  group.add(sArm);
  const sHead = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.06, 14), mat(0xc8ccce, { metalness: 0.8, roughness: 0.25 }));
  sHead.position.set(-2.28, 2.06, -7.5);
  group.add(sHead);

  // towel rail and two towels
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.6, 8), mat(0xc8ccce, { metalness: 0.8, roughness: 0.25 }));
  rail.rotation.x = Math.PI / 2;
  rail.position.set(-2.5, 1.35, -8.9);
  group.add(rail);
  [0x9fb8b0, 0xd8c3a8].forEach((col, i) => {
    const towel = box(0.08, 0.5, 0.22, col);
    towel.position.set(-2.5, 1.1, -8.72 - i * 0.26);
    group.add(towel);
  });

  // light: a flush ceiling disc and a cool fill, so the room reads as a wet room
  const baDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 16), mat(0xfdf6e2, { emissive: 0xfff2d0, emissiveIntensity: 0.5 }));
  baDisc.position.set(BA_CX, ROOM_H - 0.04, BA_CZ);
  group.add(baDisc);
  const baLight = new THREE.PointLight(0xeaf2ff, 7, 6, 2);
  baLight.position.set(BA_CX, ROOM_H - 0.35, BA_CZ);
  group.add(baLight);

  // daylight: one window in the bedroom's west wall, one over the kitchen's worktop
  addSideWindow(1, BED_MID + 2.0, 2.2, 1.5, 1.95);
  addSideWindow(-1, KIT_CZ + 2.65, 1.4, 1.4, 1.95);

  // ---------------------------------------------------------------- upstairs
  // The shell is far taller than the rooms inside it, so the upper floor sits inside the
  // house rather than on top of it: a flight up the east side of the living room, Emy's room
  // over the kitchen, and the roof terrace over the bedroom.
  const UP_Y = ROOM_H + 0.15; // the upper floor's top surface
  const UP_TOP = 9.05;        // walls stop just under the outer roof
  const stairMat = 0x6b4a2e;
  const riserN = 14;
  const rise = (UP_Y - 0.2) / riserN;
  const going = (SW_Z0 - SW_Z1) / riserN;
  for (let i = 0; i < riserN; i++) {
    const tz = SW_Z0 - going * (i + 0.5);
    const ty = 0.2 + rise * (i + 1);
    const tread = box(1.5, 0.06, going + 0.04, stairMat);
    tread.position.set(SW_X + 0.75, ty, tz);
    group.add(tread);
    const ris = box(1.5, rise, 0.04, 0x5a3d26);
    ris.position.set(SW_X + 0.75, ty - rise / 2, tz + going / 2);
    group.add(ris);
  }
  // the flight built, not floating: closed sloped stringers both sides, a soffit under the
  // treads, a newel at the foot and head, and a balustrade down the open side. The old single
  // stringer was a level board at mid height, which read as a beam crossing the stairwell.
  const stRun = SW_Z0 - SW_Z1;
  const stRise = UP_Y - 0.2;
  const stLen = Math.hypot(stRun, stRise);
  const stAng = Math.atan2(stRise, stRun);
  const stMidZ = (SW_Z0 + SW_Z1) / 2;
  const stMidY = 0.2 + stRise / 2;
  [0.05, 1.45].forEach((dx) => {
    const str = box(0.1, 0.34, stLen, 0x4e3521);
    str.position.set(SW_X + dx, stMidY - 0.2, stMidZ);
    str.rotation.x = stAng;
    group.add(str);
  });
  const stSoffit = box(1.44, 0.05, stLen, 0x5a3d26);
  stSoffit.position.set(SW_X + 0.75, stMidY - 0.36, stMidZ);
  stSoffit.rotation.x = stAng;
  group.add(stSoffit);
  // a closed side board up the open side, so the treads sit inside something
  const stSide = box(0.05, 0.9, stLen, 0x6b4a2e);
  stSide.position.set(SW_X + 0.02, stMidY + 0.1, stMidZ);
  stSide.rotation.x = stAng;
  group.add(stSide);
  const newelFoot = box(0.13, 1.12, 0.13, 0x5a3d26);
  newelFoot.position.set(SW_X + 0.06, 0.2 + 0.56, SW_Z0 - 0.02);
  group.add(newelFoot);
  const newelTop = box(0.13, 1.12, 0.13, 0x5a3d26);
  newelTop.position.set(SW_X + 0.06, UP_Y + 0.56, SW_Z1 + 0.06);
  group.add(newelTop);
  const hand = box(0.07, 0.07, stLen, 0x8a6238);
  hand.position.set(SW_X + 0.06, stMidY + 1.0, stMidZ);
  hand.rotation.x = stAng;
  group.add(hand);
  for (let i = 1; i < riserN; i++) {
    const bz = SW_Z0 - going * (i + 0.5);
    const by = 0.2 + rise * (i + 1);
    const bal = box(0.035, 1.0, 0.035, 0x6b4a2e);
    bal.position.set(SW_X + 0.06, by + 0.5, bz);
    group.add(bal);
  }
  // a wall rail on the closed side, on two brackets
  const wallRail = box(0.05, 0.05, stLen - 0.5, 0x8a6238);
  wallRail.position.set(SW_X + 1.42, stMidY + 0.95, stMidZ);
  wallRail.rotation.x = stAng;
  group.add(wallRail);

  // the upper floor slab over the whole rear wing, plus the landing at the head of the stair
  const upSlab = box(ROOM_HALF * 2, 0.3, 7.0, 0xc9a97c);
  upSlab.position.set(0, UP_Y - 0.15, -10.5);
  upSlab.receiveShadow = true;
  group.add(upSlab);
  const landing = box(2.0, 0.3, 0.9, 0xc9a97c);
  landing.position.set(SW_X + 0.75, UP_Y - 0.15, -6.75);
  group.add(landing);
  // the flight had treads but no walkable surface under them: the player and Emy could see the
  // staircase and not climb it, because heightAt() only knows about registered walkables. The
  // ramp, the landing at the head and the upper floor are registered here.
  addWalkableRamp(toWorld, SW_X, SW_X + 1.5, SW_Z0, SW_Z1, 0.2, UP_Y, 'z');
  addWalkableFloor(toWorld, SW_X - 0.25, SW_X + 1.75, SW_Z1 - 0.85, SW_Z1 + 0.35, UP_Y);
  // the threshold of the bedroom door at the head of the flight. The landing sits against the
  // right wall and the door is 1.3 m to its left, so stepping off the top step towards the door
  // fell through the gap between them: the walk reached y 3.51 on the flight and dropped to 0
  // at the doorway. This strip is the door's own floor, inside the opening.
  addWalkableFloor(toWorld, 4.6, SW_X, SW_Z1 - 0.7, SW_Z1 + 0.05, UP_Y);
  addWalkableFloor(toWorld, -ROOM_HALF, ROOM_HALF, -14, -7.0, UP_Y);
  addInterior(-ROOM_HALF, ROOM_HALF, -14, -7, UP_TOP);

  // Emy's room: over the kitchen, door at the head of the stairs, window in the rear wall
  const ER_X0 = 0.6, ER_X1 = ROOM_HALF, ER_Z0 = -14, ER_Z1 = -7.0;
  const erWall = 0xe8dcc4;
  const erSouthA = box(ER_X1 - 7.5, UP_TOP - UP_Y, 0.12, erWall);
  erSouthA.position.set((7.5 + ER_X1) / 2, (UP_Y + UP_TOP) / 2, ER_Z1);
  group.add(erSouthA);
  const erSouthB = box(6.5 - ER_X0, UP_TOP - UP_Y, 0.12, erWall);
  erSouthB.position.set((ER_X0 + 6.5) / 2, (UP_Y + UP_TOP) / 2, ER_Z1);
  group.add(erSouthB);
  const erHead = box(1.0, UP_TOP - 7.0, 0.12, erWall);
  erHead.position.set(7.0, 7.0 + (UP_TOP - 7.0) / 2, ER_Z1);
  group.add(erHead);
  // The roof terrace lies west of this wall and its deck is registered walkable, but the wall
  // was built solid while the wall's own colliders stop either side of a 1.7 m doorway at
  // z -11.55..-9.85 - so the door was there in the collider field and missing from the mesh,
  // and the only way onto the terrace was to walk through the wall. Cut the opening the
  // colliders already leave, and move the wall shelves off it (they stood in the doorway).
  const ER_DZ0 = -11.55, ER_DZ1 = -9.85, ER_DTOP = UP_Y + 2.2;
  const erWestA = box(0.12, UP_TOP - UP_Y, ER_DZ0 - ER_Z0, erWall);
  erWestA.position.set(ER_X0, (UP_Y + UP_TOP) / 2, (ER_Z0 + ER_DZ0) / 2);
  group.add(erWestA);
  const erWestB = box(0.12, UP_TOP - UP_Y, ER_Z1 - ER_DZ1, erWall);
  erWestB.position.set(ER_X0, (UP_Y + UP_TOP) / 2, (ER_DZ1 + ER_Z1) / 2);
  group.add(erWestB);
  const erWestHead = box(0.12, UP_TOP - ER_DTOP, ER_DZ1 - ER_DZ0, erWall);
  erWestHead.position.set(ER_X0, (ER_DTOP + UP_TOP) / 2, (ER_DZ0 + ER_DZ1) / 2);
  group.add(erWestHead);
  [ER_DZ0, ER_DZ1].forEach((z) => {
    const jamb = box(0.16, 2.24, 0.08, 0xd8c8a8);
    jamb.position.set(ER_X0, UP_Y + 1.12, z);
    group.add(jamb);
  });
  const erLintel = box(0.16, 0.08, ER_DZ1 - ER_DZ0 + 0.16, 0xd8c8a8);
  erLintel.position.set(ER_X0, ER_DTOP + 0.04, (ER_DZ0 + ER_DZ1) / 2);
  group.add(erLintel);

  const erFloor = new THREE.Mesh(
    new THREE.BoxGeometry(ER_X1 - ER_X0, 0.06, 7.0),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.75 })
  );
  erFloor.position.set((ER_X0 + ER_X1) / 2, UP_Y + 0.03, -10.5);
  group.add(erFloor);

  // the window in the rear wall, over the kitchen's own window
  const erWinW = 1.9, erWinH = 1.5, erWinY = 6.0;
  const erPlate = new THREE.Mesh(new THREE.PlaneGeometry(erWinW, erWinH), new THREE.MeshBasicMaterial({ map: viewTex }));
  erPlate.position.set((ER_X0 + ER_X1) / 2 + 0.6, erWinY, ER_Z0 + 0.22);
  group.add(erPlate);
  const erGlass = new THREE.Mesh(new THREE.BoxGeometry(erWinW, erWinH, 0.05), glassMat);
  erGlass.position.set((ER_X0 + ER_X1) / 2 + 0.6, erWinY, ER_Z0 + 0.26);
  group.add(erGlass);
  [[-1, 0], [1, 0]].forEach(([sx]) => {
    const jamb = box(0.1, erWinH + 0.2, 0.12, 0xbfa47c);
    jamb.position.set((ER_X0 + ER_X1) / 2 + 0.6 + sx * (erWinW / 2 + 0.05), erWinY, ER_Z0 + 0.3);
    group.add(jamb);
  });
  [[0, -1], [0, 1]].forEach(([, sy]) => {
    const bar = box(erWinW + 0.3, 0.1, 0.12, 0xbfa47c);
    bar.position.set((ER_X0 + ER_X1) / 2 + 0.6, erWinY + sy * (erWinH / 2 + 0.05), ER_Z0 + 0.3);
    group.add(bar);
  });
  const erSill = box(erWinW + 0.3, 0.08, 0.26, 0xf2e8d2);
  erSill.position.set((ER_X0 + ER_X1) / 2 + 0.6, erWinY - erWinH / 2 - 0.05, ER_Z0 + 0.32);
  group.add(erSill);

  // her bed, desk, wardrobe and rug, on a group lifted to the upper floor
  const erG = new THREE.Group();
  erG.position.y = UP_Y + 0.06;
  group.add(erG);
  const erBed = new THREE.Group();
  erBed.position.set(6.4, 0, -12.6);
  const erFrame = box(1.25, 0.3, 2.1, 0x8a6238);
  erFrame.position.y = 0.18;
  erBed.add(erFrame);
  const erMatt = box(1.15, 0.22, 1.98, 0xf7f1e4);
  erMatt.position.y = 0.44;
  erBed.add(erMatt);
  const erDuvet = box(1.2, 0.14, 1.5, 0xd8a0a8);
  erDuvet.position.set(0, 0.55, 0.2);
  erBed.add(erDuvet);
  const erPillow = box(0.7, 0.16, 0.36, 0xfdf8ee);
  erPillow.position.set(0, 0.6, -0.78);
  erPillow.rotation.x = -0.25;
  erBed.add(erPillow);
  const erHeadboard = box(1.35, 0.9, 0.1, 0x8a6238);
  erHeadboard.position.set(0, 0.6, -1.05);
  erBed.add(erHeadboard);
  erG.add(erBed);
  const erDesk = box(1.5, 0.06, 0.6, 0x7a5533);
  erDesk.position.set(2.0, 0.75, -13.55);
  erG.add(erDesk);
  [[-0.65, -0.22], [0.65, -0.22], [-0.65, 0.22], [0.65, 0.22]].forEach(([dx, dz]) => {
    const leg = box(0.07, 0.72, 0.07, 0x5a3d26);
    leg.position.set(2.0 + dx, 0.38, -13.55 + dz);
    erG.add(leg);
  });
  const erChair = box(0.46, 0.06, 0.46, 0x9c7040);
  erChair.position.set(2.0, 0.46, -12.9);
  erG.add(erChair);
  const erChairBack = box(0.46, 0.5, 0.06, 0x9c7040);
  erChairBack.position.set(2.0, 0.72, -12.68);
  erG.add(erChairBack);
  const erWard = box(1.1, 2.0, 0.6, 0x9c7040);
  erWard.position.set(1.3, 1.0, -7.6);
  erG.add(erWard);
  const erRug = box(2.4, 0.03, 1.8, 0xb98d7a);
  erRug.position.set(4.4, 0.03, -10.6);
  erG.add(erRug);
  // her room dressed: a second pillow and a throw on the bed, a bedside table with a lamp,
  // legs under the chair, things on the desk, doors and knobs on the wardrobe, a shelf of
  // books and a poster on the wall, and curtains at the window
  const erPillow2 = box(0.6, 0.14, 0.32, 0xf3e6d6);
  erPillow2.position.set(0.1, 0.58, -0.72);
  erPillow2.rotation.x = -0.22;
  erG.add(erPillow2);
  const erThrow = box(1.24, 0.1, 0.42, 0x2f5d5a);
  erThrow.position.set(6.4, 0.62, -11.75);
  erG.add(erThrow);
  const erBedSkirt = box(1.28, 0.12, 2.12, 0x7a5533);
  erBedSkirt.position.set(6.4, 0.09, -12.6);
  erG.add(erBedSkirt);
  const erSide = box(0.44, 0.5, 0.44, 0x8a6238);
  erSide.position.set(7.6, 0.25, -11.9);
  erG.add(erSide);
  const erLampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.2, 10), mat(0xbfa47c, { metalness: 0.3, roughness: 0.5 }));
  erLampBase.position.set(7.6, 0.6, -11.9);
  erG.add(erLampBase);
  const erLampShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.16, 0.18, 14, 1, true),
    mat(0xf6e2bc, { side: THREE.DoubleSide, emissive: 0xffcf94, emissiveIntensity: 0.55 })
  );
  erLampShade.position.set(7.6, 0.8, -11.9);
  erG.add(erLampShade);
  [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]].forEach(([dx, dz]) => {
    const leg = box(0.045, 0.44, 0.045, 0x5a3d26);
    leg.position.set(2.0 + dx, 0.22, -12.9 + dz);
    erG.add(leg);
  });
  const dLampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.05, 12), mat(0x2f5d5a));
  dLampBase.position.set(1.45, 0.8, -13.6);
  erG.add(dLampBase);
  const dLampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 8), mat(0x2f5d5a));
  dLampArm.position.set(1.45, 1.0, -13.6);
  erG.add(dLampArm);
  const dLampHead = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.16, 12, 1, true), mat(0x2f5d5a, { side: THREE.DoubleSide }));
  dLampHead.position.set(1.45, 1.2, -13.55);
  dLampHead.rotation.x = 0.5;
  erG.add(dLampHead);
  [[0x8d4a3c, 0.06], [0x2f5d5a, 0.05], [0xc9a97c, 0.04]].forEach(([c, dy], k) => {
    const bk = box(0.24, 0.045, 0.17, c);
    bk.position.set(2.35, 0.79 + dy + k * 0.045, -13.62);
    erG.add(bk);
  });
  const erCup = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.11, 10), mat(0xc0483c));
  erCup.position.set(2.62, 0.83, -13.45);
  erG.add(erCup);
  const erNote = box(0.22, 0.02, 0.28, 0xf2e8d2);
  erNote.position.set(1.95, 0.79, -13.35);
  erNote.rotation.y = 0.2;
  erG.add(erNote);
  [-1, 1].forEach((sx) => {
    const dr = box(0.52, 1.9, 0.03, 0x8a6238);
    dr.position.set(1.3 + sx * 0.28, 1.0, -7.6 + 0.31);
    erG.add(dr);
    const kn = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), mat(0xb99a58, { metalness: 0.3, roughness: 0.5 }));
    kn.position.set(1.3 + sx * 0.06, 1.0, -7.6 + 0.35);
    erG.add(kn);
  });
  const sh1 = box(0.22, 0.04, 1.3, 0x8a6238);
  sh1.position.set(0.74, 1.5, -12.4);
  erG.add(sh1);
  const sh2 = box(0.22, 0.04, 1.3, 0x8a6238);
  sh2.position.set(0.74, 2.05, -12.4);
  erG.add(sh2);
  const erBookCols = [0x8d4a3c, 0x2f5d5a, 0xc9a97c, 0x4f7a46, 0x6b4a2e, 0xb5724f, 0x3d5a6b];
  erBookCols.forEach((c, k) => {
    const h = 0.2 + (k % 3) * 0.05;
    const bk = box(0.16, h, 0.055, c);
    bk.position.set(0.74, 1.52 + h / 2, -12.95 + k * 0.16);
    erG.add(bk);
  });
  [0x3d5a6b, 0x8d4a3c, 0xc9a97c].forEach((c, k) => {
    const bk = box(0.15, 0.18, 0.05, c);
    bk.position.set(0.74, 2.07 + 0.09, -12.2 + k * 0.15);
    erG.add(bk);
  });
  const poster = box(0.03, 0.82, 0.62, 0xf2e8d2);
  poster.position.set(0.68, 2.5, -8.9);
  erG.add(poster);
  const posterArt = box(0.02, 0.62, 0.44, 0xc0483c);
  posterArt.position.set(0.7, 2.5, -8.9);
  erG.add(posterArt);
  [-1, 1].forEach((sx) => {
    const cu = box(0.34, 1.9, 0.06, 0xf2e8d2);
    cu.position.set(4.65 + sx * 1.19, 5.9, -13.72);
    erG.add(cu);
  });
  const erRail = box(2.7, 0.05, 0.05, 0x5a3d26);
  erRail.position.set(4.65, 6.88, -13.72);
  erG.add(erRail);
  const erBasket = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.26, 12), mat(0xb5875a, { roughness: 0.98 }));
  erBasket.position.set(2.4, 0.13, -7.9);
  erG.add(erBasket);

  // the rear corner read bare: a print over the headboard, a small frame, a plant, a floor
  // lamp, a rug by the bed, fairy lights and slippers
  // the rear wall faces +z, so the frames are wide in x and thin in z: built the other way
  // round they showed as white slivers edge-on
  const erPrint = box(1.1, 0.78, 0.03, 0xf2e8d2);
  erPrint.position.set(6.4, 2.55, -13.93);
  erG.add(erPrint);
  const erPrintArt = box(0.94, 0.62, 0.02, 0x3d5a6b);
  erPrintArt.position.set(6.4, 2.55, -13.91);
  erG.add(erPrintArt);
  const erSun = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 16), mat(0xe0a952, { roughness: 0.6 }));
  erSun.rotation.x = Math.PI / 2;
  erSun.position.set(6.55, 2.62, -13.9);
  erG.add(erSun);
  const erHill = box(0.9, 0.26, 0.02, 0x4f7a46);
  erHill.position.set(6.4, 2.36, -13.9);
  erG.add(erHill);
  const erSmall = box(0.5, 0.4, 0.03, 0xf2e8d2);
  erSmall.position.set(4.5, 2.3, -13.93);
  erG.add(erSmall);
  const erSmallArt = box(0.38, 0.28, 0.02, 0x8d4a3c);
  erSmallArt.position.set(4.5, 2.3, -13.91);
  erG.add(erSmallArt);
  // and a round mirror on the west wall over the desk end, which was bare above it
  const erMirror = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.34, 0.04, 20),
    new THREE.MeshStandardMaterial({ color: 0xe4f1f4, metalness: 0.4, roughness: 0.1, emissive: 0x9ec2c9, emissiveIntensity: 0.25 })
  );
  erMirror.rotation.z = Math.PI / 2;
  erMirror.position.set(0.68, 2.0, -12.6);
  erG.add(erMirror);
  const erMirrorRim = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.02, 8, 20), mat(0xbfa47c, { roughness: 0.5 }));
  erMirrorRim.rotation.y = Math.PI / 2;
  erMirrorRim.position.set(0.66, 2.0, -12.6);
  erG.add(erMirrorRim);
  const erPot = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.34, 12), mat(0xb5875a, { roughness: 0.9 }));
  erPot.position.set(7.45, 0.17, -13.4);
  erG.add(erPot);
  [[0, 0.62, 0], [0.18, 0.5, 0.1], [-0.17, 0.48, -0.08], [0.06, 0.44, -0.18], [-0.1, 0.42, 0.16]].forEach(([dx, h, dz]) => {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.13, h, 7), mat(0x4f7a46, { roughness: 0.9 }));
    leaf.position.set(7.45 + dx, 0.34 + h / 2, -13.4 + dz);
    erG.add(leaf);
  });
  const erFloorBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.03, 14), mat(0x3a3028));
  erFloorBase.position.set(3.1, 0.015, -13.55);
  erG.add(erFloorBase);
  const erFloorPole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.5, 8), mat(0x3a3028));
  erFloorPole.position.set(3.1, 0.78, -13.55);
  erG.add(erFloorPole);
  const erFloorShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.22, 0.26, 14, 1, true),
    mat(0xf6e2bc, { side: THREE.DoubleSide, emissive: 0xffcf94, emissiveIntensity: 0.5 })
  );
  erFloorShade.position.set(3.1, 1.62, -13.55);
  erG.add(erFloorShade);
  const erRug2 = box(1.7, 0.02, 1.15, 0xc9a3a0);
  erRug2.position.set(6.3, 0.012, -11.15);
  erG.add(erRug2);
  for (let k = 0; k < 11; k++) {
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 5), new THREE.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xffc873, emissiveIntensity: 1.4 }));
    fl.position.set(4.4 + k * 0.3, 2.95 - Math.sin(k / 2) * 0.06, -13.94);
    erG.add(fl);
  }
  [[5.5, -11.95], [5.68, -12.05]].forEach(([sx2, sz2]) => {
    const slip = box(0.11, 0.05, 0.24, 0xd8a0a8);
    slip.position.set(sx2, 0.03, sz2);
    erG.add(slip);
  });
  // a small armchair that reads as a chair: seat, back, two arms and four legs
  const erSeat = box(0.62, 0.14, 0.6, 0xb98d7a);
  erSeat.position.set(2.9, 0.42, -8.6);
  erG.add(erSeat);
  const erSeatBack = box(0.62, 0.5, 0.12, 0xb98d7a);
  erSeatBack.position.set(2.9, 0.7, -8.36);
  erG.add(erSeatBack);
  [-1, 1].forEach((sx3) => {
    const arm = box(0.1, 0.18, 0.56, 0xa87c6b);
    arm.position.set(2.9 + sx3 * 0.3, 0.55, -8.6);
    erG.add(arm);
  });
  [[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.22], [0.24, 0.22]].forEach(([dx, dz]) => {
    const lg = box(0.05, 0.34, 0.05, 0x6b4a2e);
    lg.position.set(2.9 + dx, 0.17, -8.6 + dz);
    erG.add(lg);
  });
  const erCushion = box(0.4, 0.1, 0.34, 0xe6ddd0);
  erCushion.position.set(2.9, 0.5, -8.58);
  erG.add(erCushion);
  // the wardrobe's visible side: panel lines and a top rail, so it is not a bare slab
  [0.76, 1.84].forEach((wx) => {
    [-0.36, 0, 0.36].forEach((dz) => {
      const panel = box(0.02, 1.9, 0.02, 0x8a6238);
      panel.position.set(wx, 1.05, -7.6 + dz);
      erG.add(panel);
    });
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), mat(0xc9a45c, { metalness: 0.6, roughness: 0.4 }));
    knob.position.set(wx + (wx > 1.3 ? 0.03 : -0.03), 1.05, -7.42);
    erG.add(knob);
  });
  const wardRail = box(0.06, 0.06, 0.5, 0x7a5533);
  wardRail.position.set(1.3, 2.03, -7.6);
  erG.add(wardRail);
  const erLight = new THREE.PointLight(0xffe6c0, 9, 8, 2);
  erLight.position.set(4.4, 7.9, -10.5);
  group.add(erLight);
  const erShade = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.24, 16, 1, true), mat(0xf6e2bc, { side: THREE.DoubleSide, emissive: 0xffb347, emissiveIntensity: 0.3, roughness: 0.95 }));
  erShade.position.set(4.4, 8.05, -10.5);
  group.add(erShade);
  const erCord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9, 6), mat(0x3a3028));
  erCord.position.set(4.4, 8.6, -10.5);
  group.add(erCord);

  // ---------------------------------------------------------------- the roof terrace
  // Open to the sky now that the roof is cut away: a tiled deck on the slab, a parapet round
  // the two open edges, two chairs and a table, and pots along the parapet.
  const deckTex = tileTex(7, 7, 'rgb(206,168,124)', '#9c7a52', 12);
  deckTex.repeat.set((ER_X0 - TR_X0) / 2.1, (TR_Z1 - TR_Z0) / 2.1);
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(ER_X0 - TR_X0 - 0.1, 0.04, TR_Z1 - TR_Z0 - 0.1),
    new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.8 })
  );
  deck.position.set((TR_X0 + ER_X0) / 2, UP_Y + 0.02, (TR_Z0 + TR_Z1) / 2);
  deck.receiveShadow = true;
  group.add(deck);
  const coping = (w, d, x, z) => {
    const m = box(w, 0.08, d, 0xe8d8b4);
    m.position.set(x, UP_Y + TR_PAR + 0.04, z);
    group.add(m);
  };
  coping(0.5, TR_Z1 - TR_Z0, TR_X0 + 0.08, (TR_Z0 + TR_Z1) / 2);
  coping(ER_X0 - TR_X0, 0.5, (TR_X0 + ER_X0) / 2, TR_Z0 + 0.08);

  [[-5.6, -9.0], [-4.4, -9.0]].forEach(([cx, cz]) => {
    const seat = box(0.6, 0.08, 0.6, 0x9c7040);
    seat.position.set(cx, UP_Y + 0.46, cz);
    group.add(seat);
    const cush = box(0.52, 0.06, 0.52, 0x8d4a3c);
    cush.position.set(cx, UP_Y + 0.52, cz);
    group.add(cush);
    const back = box(0.6, 0.5, 0.07, 0x9c7040);
    back.position.set(cx, UP_Y + 0.72, cz - 0.3);
    group.add(back);
    [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]].forEach(([dx, dz]) => {
      const leg = box(0.05, 0.46, 0.05, 0x5a3d26);
      leg.position.set(cx + dx, UP_Y + 0.23, cz + dz);
      group.add(leg);
    });
  });
  const tTop = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 18), mat(0x9c7040));
  tTop.position.set(-5.0, UP_Y + 0.56, -9.9);
  group.add(tTop);
  const tLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.55, 10), mat(0x5a3d26));
  tLeg.position.set(-5.0, UP_Y + 0.28, -9.9);
  group.add(tLeg);
  const tCup = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.09, 12), mat(0xf2e8d2));
  tCup.position.set(-4.9, UP_Y + 0.63, -9.85);
  group.add(tCup);

  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.23, 0.44, 14), mat(0xb5724f));
  pot.position.set(-7.0, UP_Y + 0.22, -13.2);
  group.add(pot);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.7, 8), mat(0x6b4a2e));
  trunk.position.set(-7.0, UP_Y + 0.78, -13.2);
  group.add(trunk);
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9;
    const leaf = box(0.46, 0.05, 0.16, 0x4f7a46);
    leaf.position.set(-7.0 + Math.cos(a) * 0.2, UP_Y + 1.06 + (i % 3) * 0.12, -13.2 + Math.sin(a) * 0.2);
    leaf.rotation.y = a;
    leaf.rotation.z = 0.35;
    group.add(leaf);
  }
  [[-7.55, -8.4], [-7.55, -11.2]].forEach(([px, pz]) => {
    const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.24, 12), mat(0xb5724f));
    p2.position.set(px, UP_Y + TR_PAR + 0.12, pz);
    group.add(p2);
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), mat(0x4f7a46));
    bush.position.set(px, UP_Y + TR_PAR + 0.34, pz);
    group.add(bush);
    for (let k = 0; k < 4; k++) {
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), mat(0xc0483c));
      fl.position.set(px + Math.cos(k * 1.6) * 0.12, UP_Y + TR_PAR + 0.4 + (k % 2) * 0.06, pz + Math.sin(k * 1.6) * 0.12);
      group.add(fl);
    }
  });

  // ---------------------------------------------------------------- the entry hall
  // The door opens straight into the living room, which left the first three metres of the
  // house as bare boards. This is the hall: a runner from the threshold, a console and mirror
  // on the west wall, a bench and a coat stand by the door, and its own warm light.
  const HALL_CX = (DOOR.x0 + DOOR.x1) / 2;
  const HALL_Z = ROOM_FRONT - 0.1;
  const runnerTex = (() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#8d4a3c';
    g.fillRect(0, 0, 128, 256);
    for (let y = 0; y < 256; y += 32) {
      g.fillStyle = 'rgba(232,214,180,0.85)';
      g.fillRect(10, y + 6, 108, 5);
      g.fillStyle = 'rgba(46,74,72,0.8)';
      g.fillRect(10, y + 17, 108, 4);
    }
    g.strokeStyle = 'rgba(240,226,196,0.9)';
    g.lineWidth = 5;
    g.strokeRect(6, 6, 116, 244);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const hallRunner = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.05, 3.4),
    new THREE.MeshStandardMaterial({ map: runnerTex, roughness: 0.96 })
  );
  hallRunner.position.set(HALL_CX, 0.245, HALL_Z - 1.9);
  group.add(hallRunner);

  const conX = -ROOM_HALF + 0.42;
  const conZ = HALL_Z - 3.3;
  const conTop = box(0.4, 0.07, 1.7, 0x7d5a38);
  conTop.position.set(conX, 0.86, conZ);
  group.add(conTop);
  [[-1, -0.75], [-1, 0.75], [1, -0.75], [1, 0.75]].forEach(([sx, sz]) => {
    const leg = box(0.07, 0.83, 0.07, 0x5a3d26);
    leg.position.set(conX + sx * 0.14, 0.415, conZ + sz);
    group.add(leg);
  });
  const conShelf = box(0.34, 0.05, 1.5, 0x7d5a38);
  conShelf.position.set(conX, 0.3, conZ);
  group.add(conShelf);
  const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.16, 0.24, 12), mat(0xb5875a, { roughness: 0.98 }));
  basket.position.set(conX, 0.45, conZ - 0.45);
  group.add(basket);
  const hallBowl = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), mat(0x9fb0a8, { roughness: 0.4 }));
  hallBowl.position.set(conX, 0.97, conZ + 0.5);
  group.add(hallBowl);
  const hallLampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.3, 12), mat(0xbfa47c, { metalness: 0.3, roughness: 0.5 }));
  hallLampBase.position.set(conX, 1.05, conZ - 0.3);
  group.add(hallLampBase);
  const hallShade = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.24, 14, 1, true), mat(0xf2e4c6, { side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0.25 }));
  hallShade.position.set(conX, 1.32, conZ - 0.3);
  group.add(hallShade);
  colliderLocal(conX, conZ, 0.5, 1.8);

  const hallMirror = box(0.04, 1.1, 0.72, 0xd7e6ea, { metalness: 0.88, roughness: 0.1 });
  hallMirror.position.set(-ROOM_HALF + 0.2, 1.85, conZ);
  group.add(hallMirror);
  const hmFrame = box(0.05, 1.22, 0.84, 0xb08b3e, { metalness: 0.4, roughness: 0.5 });
  hmFrame.position.set(-ROOM_HALF + 0.18, 1.85, conZ);
  group.add(hmFrame);

  const benchX = DOOR.x1 + 1.0;
  const shoeBench = box(1.2, 0.09, 0.4, 0x9c7040);
  shoeBench.position.set(benchX, 0.44, HALL_Z - 0.28);
  group.add(shoeBench);
  [[-0.5, -1], [0.5, -1], [-0.5, 1], [0.5, 1]].forEach(([sx, sz]) => {
    const leg = box(0.07, 0.42, 0.07, 0x5a3d26);
    leg.position.set(benchX + sx, 0.21, HALL_Z - 0.28 + sz * 0.13);
    group.add(leg);
  });
  [[-0.22, 0x6b4a2e], [0.16, 0x6b4a2e]].forEach(([dx, c]) => {
    const sole = box(0.12, 0.03, 0.3, c);
    sole.position.set(benchX + dx, 0.24, HALL_Z - 0.3);
    group.add(sole);
  });
  colliderLocal(benchX, HALL_Z - 0.28, 1.3, 0.5);

  const csX = -ROOM_HALF + 0.6;
  const csZ = HALL_Z - 0.7;
  const csPole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.78, 10), mat(0x4a3120));
  csPole.position.set(csX, 0.89, csZ);
  group.add(csPole);
  const csBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.05, 14), mat(0x4a3120));
  csBase.position.set(csX, 0.03, csZ);
  group.add(csBase);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const peg = box(0.07, 0.07, 0.3, 0x4a3120);
    peg.position.set(csX + Math.cos(a) * 0.13, 1.62, csZ + Math.sin(a) * 0.13);
    peg.rotation.y = -a;
    group.add(peg);
  }
  const scarf = box(0.16, 0.72, 0.05, 0x8d4a3c);
  scarf.position.set(csX + 0.24, 1.28, csZ + 0.04);
  group.add(scarf);
  colliderLocal(csX, csZ, 0.5, 0.5);

  const hallLight = new THREE.PointLight(0xffd7a2, 16, 9, 2);
  hallLight.position.set(HALL_CX, ROOM_H - 0.7, HALL_Z - 1.7);
  group.add(hallLight);
  const hallCord = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.55, 6), mat(0x3a3028));
  hallCord.position.set(HALL_CX, ROOM_H - 0.28, HALL_Z - 1.7);
  group.add(hallCord);
  const hallPendant = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.2, 0.2, 14, 1, true),
    mat(0xf2e4c6, { side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0.5 })
  );
  hallPendant.position.set(HALL_CX, ROOM_H - 0.62, HALL_Z - 1.7);
  group.add(hallPendant);

  // ---- static geometry merge -------------------------------------------------------
  // The villa is built from many small boxes; every one of them is a draw call. Anything that
  // is painted (its own texture), transparent, or animated keeps its own mesh; everything else
  // is baked into one mesh per material.
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const buckets = new Map();
  const drop = [];
  group.traverse((o) => {
    if (!o.isMesh || !o.geometry || o.userData.keepMesh) return;
    const m = o.material;
    if (!m || Array.isArray(m) || m.map || m.transparent || m.uniforms) return;
    if (!o.geometry.getAttribute('uv') || !o.geometry.getAttribute('normal')) return;
    if (!buckets.has(m.uuid)) buckets.set(m.uuid, { mat: m, geos: [], meshes: [] });
    const g = o.geometry.clone();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    buckets.get(m.uuid).geos.push(g);
    buckets.get(m.uuid).meshes.push(o);
  });
  let merged = 0;
  buckets.forEach(({ mat: m, geos, meshes }) => {
    if (geos.length < 2) { geos.forEach((g) => g.dispose()); return; }
    // a bucket that will not merge must keep its original meshes: dropping them here deleted
    // whole materials' worth of furniture from the house (the kitchen went missing this way)
    const geom = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!geom) return;
    const mesh = new THREE.Mesh(geom, m);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    merged += meshes.length;
    meshes.forEach((o) => drop.push(o));
  });
  drop.forEach((o) => { if (o.parent) o.parent.remove(o); });
  group.userData.mergedFrom = merged;

  return { fan, roomLight };
}
