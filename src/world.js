import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PLACES } from './data/places.js';
import { buildCairoFacade } from './facade.js';
import { buildVilla } from './villa.js';
import { signTexture, windowTexture, sideWindowTexture, plasterTexture, sandTexture, stoneTexture, pavingTexture } from './signs.js';
import { PLATE_TONE } from './data/tones.js';
import { CAP_TINT, TILE_TONE } from './data/capTones.js';

export const S = 1.0; // map units -> 3D metres
export const FACADE_ASPECT = 4 / 5; // painted facade plate, width / height
export const PLATE_H_MAX = 10; // a painted street-level band, taller blocks carry plaster above it
// the plates are painted street scenes: a strip of sky at the top and pavement at the bottom.
// the wall starts where the building starts, so both strips are cropped off and the painting
// runs edge to edge on the front, with no border around it
export const PLATE_CROP_TOP = 0.15;
export const PLATE_CROP_BOTTOM = 0.22;
export const PLATE_ASPECT = 0.8 / (1 - PLATE_CROP_TOP - PLATE_CROP_BOTTOM); // visible width / height
// how tall the painted street level really is: a shop entrance in these paintings is about
// two thirds of the band, so a 3.4 m band puts the door at about 2.2 m, right for a 1.7 m
// avatar standing beside it. the building is not sized by the plate, the plate is sized by
// the street, and any front wider than the painting is filled with the building's own plaster
export const PLATE_BAND_H = 3.8; // the cafe's painted door measures 1.89 m at 3.4, so 3.8 puts it at a real 2.1 m

// upper storeys: each tile paints three Cairo floors, cornice at its top edge and a string
// course at its bottom edge, so a stack reads as floor bands. The ground floor stays the
// painted plate, so the building grows upwards from the band and never stretches the shop.
export const STOREY_FLOOR = 3.1; // one painted floor in metres
export const STOREY_FLOORS_PER_TILE = 3;
export const STOREY_TILE = {
  cinema: 'stone3', gem: 'stone3', uni: 'stone3', train: 'stone3', tower: 'stone3', ashrafco: 'stone3',
  dorm: 'apart70', flat: 'apart70', station: 'apart70', rest: 'apart70',
  cafe: 'plaster3', mosque: 'plaster3', villa: 'plaster3', bday: 'plaster3',
  mall: 'modern3', airport: 'modern3', nile: 'nileside',
};
// rooftop caps: 3:2 paintings of a Cairo parapet with sky above it. the bottom 18% carries
// part of the storey below the parapet, so it is cropped before the cap goes on
export const ROOF_CAP = {
  cinema: 'roof_cairo', gem: 'roof_cairo', mosque: 'roof_cairo', uni: 'roof_cairo',
  dorm: 'roof_cairo', ashrafco: 'roof_cairo', villa: 'roof_cairo', cafe: 'roof_cairo',
  rest: 'roof_cairo', bday: 'roof_cairo', tower: 'roof_cairo', wed: 'roof_cairo',
  flat: 'roof_cairo', train: 'roof_cairo',
  mall: 'roof_modern', airport: 'roof_modern',
  park: 'roof_cairo', nile: 'roof_cairo', party: 'roof_cairo',
};
// the cap image runs, bottom to top: the storey under the parapet, the parapet itself, then
// water tanks, dishes and laundry against sky. only the parapet and the clutter are used, so
// no painted sky ends up hanging above a real roof
export const CAP_V_FROM = 0.46;
export const CAP_V_TO = 0.86;

const texLoader = new THREE.TextureLoader();
let pendingTex = 0;
let readyResolve;
const ready = new Promise((res) => { readyResolve = res; });

function loadPlate(url, onLoad) {
  pendingTex += 1;
  const t = texLoader.load(url, () => {
    pendingTex -= 1;
    if (onLoad) onLoad(t);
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

// ?debugbox=1 records every box with its size, colour and call site, so a piece of merged
// furniture can be traced back to the line that built it instead of guessed at from its colour.
const DBG_BOX = typeof location !== 'undefined' && /(^|[?&])debugbox=1/.test(location.search);
function box(w, h, d, color, extra) {
  if (DBG_BOX) {
    (window.__boxLog = window.__boxLog || []).push({
      w: +w.toFixed(2), h: +h.toFixed(2), d: +d.toFixed(2), c: color,
      s: (new Error().stack || '').split('\n').slice(2, 4).join(' | '),
    });
  }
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
  pyramids: { w: 38, d: 28, h: 0, color: PALETTE.sand, kind: 'pyramids', open: true, plot: 42 },
  mosque: { w: 16, d: 16, h: 9, color: 0xeadfc4, kind: 'mosque' },
  uni: { w: 20, d: 14, h: 10, color: 0xe0cba8, kind: 'arches' },
  dorm: { w: 14, d: 12, h: 18, color: 0xd9c6a6, kind: 'tower', style: 'dorm' },
  ashrafco: { w: 14, d: 12, h: 7, color: 0xc9bba6, kind: 'warehouse' },
  // the villa is the one house on the row with a plot: a wide front, set back behind a
  // walled courtyard with a gate, trees and the pool, so you walk in rather than stand at a door
  villa: { w: 24, d: 15, h: 9.5, color: 0xf0e2c8, kind: 'villa', slot: 24, setback: 12.5 },
  cafe: { w: 12, d: 10, h: 6, color: 0xd9a97a, kind: 'cafe' },
  // the park is a real gateway building now: its painted front is the entrance arch, scaled
  // up off the shopfront band so the arch and its sign read at park-gate size
  park: { w: 34, d: 16, h: 6.1, kind: 'fair', band: 1.6, plot: 38 },
  mall: { w: 18, d: 14, h: 12, color: 0xe6d6bc, kind: 'mall' },
  // the marina front is sized off its plate, the way the park gate is: the jetty painting is
  // the whole front at its own 4:5 shape, no storey tile stacked above it and no wide lot
  // leaving it standing back across a plaza
  nile: { w: 34, d: 16, h: 6.1, kind: 'nile', band: 1.6, plot: 38 },
  // the party is a real building now: its painted front is the entrance, same pipeline as
  // the park gate and the marina
  party: { w: 26, d: 16, h: 7.5, kind: 'party', band: 1.6 },
  rest: { w: 14, d: 12, h: 7, color: 0xdcb894, kind: 'generic', style: 'rest' },
  zoo: { w: 24, d: 18, h: 5, color: 0xd6c6a4, kind: 'zoo', open: true, plot: 26 },
  station: { w: 16, d: 14, h: 6, color: 0xcfc6b4, kind: 'gas', open: true, plot: 20 },
  bday: { w: 13, d: 11, h: 7, color: 0xe8cdb4, kind: 'generic', style: 'bday' },
  tower: { w: 12, d: 12, h: 11, color: 0xe0d2b6, kind: 'cairoTower' },
  wed: { w: 20, d: 16, h: 5, color: 0xe6d6b8, kind: 'garden', open: true, plot: 22 },
  flat: { w: 13, d: 11, h: 14, color: 0xd8c8ac, kind: 'tower', style: 'flats' },
  train: { w: 24, d: 16, h: 11, color: 0xe2d3b6, kind: 'hall' },
  airport: { w: 28, d: 18, h: 11, color: 0xded2c0, kind: 'hall', style: 'airport' },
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
  pool.name = 'lamppool';
  glass.name = 'lampglass';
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

// one shared texture for every lit doorway: dark at the head, warm at the sill, so an opening
// reads as a way in from the far end of the street instead of a painted rectangle
let doorGlowTex = null;
function doorwayGlow() {
  if (doorGlowTex) return doorGlowTex;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, '#241a12');
  grad.addColorStop(0.42, '#523218');
  grad.addColorStop(0.78, '#a06a34');
  grad.addColorStop(1, '#d69a52');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 128);
  doorGlowTex = new THREE.CanvasTexture(c);
  doorGlowTex.colorSpace = THREE.SRGBColorSpace;
  return doorGlowTex;
}

export function buildWorld(scene) {
  const colliders = [];
  // rooms that are walked into rather than opened with a button. The camera needs their
  // bounds, or inside the villa it floats back through the wall and above the ceiling.
  const interiors = [];
  const addInterior = (minX, maxX, minZ, maxZ, ceilY) => interiors.push({ minX, maxX, minZ, maxZ, ceilY });
  const walkables = [];
  const places = new Map();
  const animated = [];

  // ground
  // the ground runs well past the skyline ring, so the distant city stands on sand and not on
  // the edge of the world
  const groundTex = sandTexture().clone();
  groundTex.needsUpdate = true;
  groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping;
  groundTex.repeat.set(78, 78);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(1760, 1760),
    new THREE.MeshStandardMaterial({ color: PALETTE.sand, map: groundTex, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.name = 'ground';
  ground.receiveShadow = true;
  scene.add(ground);

  const addCollider = (cx, cz, w, d, y0, y1) => {
    const c = { minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2 };
    // which line built this box. Debugging a stop in the world means naming the wall, and the
    // villa is rotated a quarter turn, so the footprint alone cannot tell two walls apart.
    try {
      const st = new Error().stack || '';
      c.src = st.split('\n').slice(2, 5).map((l) => (l.match(/[^/]+\.js:\d+/) || [''])[0]).filter(Boolean).join(' < ');
    } catch (e) { c.src = ''; }
    // a collider with a vertical span only stops the player on that level: a first-floor parapet
    // must not wall off the courtyard underneath it
    if (y0 !== undefined) { c.y0 = y0; c.y1 = y1 === undefined ? y0 + 4 : y1; }
    colliders.push(c);
  };

  // A walkable surface in the street world: a flat floor, or a ramp that climbs along one world
  // axis. Places register them in local coordinates and toWorld() puts them in the world frame.
  const addWalkableFloor = (toWorld, lx0, lx1, lz0, lz1, y) => {
    const a = toWorld(lx0, lz0);
    const b = toWorld(lx1, lz1);
    walkables.push({
      minX: Math.min(a.x, b.x), maxX: Math.max(a.x, b.x),
      minZ: Math.min(a.z, b.z), maxZ: Math.max(a.z, b.z), h: y,
    });
  };
  // the ramp runs from local (lx0,lz0) at height yA to (lx1,lz1) at height yB
  const addWalkableRamp = (toWorld, lx0, lx1, lz0, lz1, yA, yB, axis) => {
    const a = toWorld(lx0, lz0);
    const b = toWorld(lx1, lz1);
    const w = {
      minX: Math.min(a.x, b.x), maxX: Math.max(a.x, b.x),
      minZ: Math.min(a.z, b.z), maxZ: Math.max(a.z, b.z),
      h: Math.max(yA, yB),
    };
    // the flight can be rotated with its place, so the world axis is whichever one it actually
    // runs along; the low end is the one at the smaller coordinate on that axis
    const ax = Math.abs(b.x - a.x) >= Math.abs(b.z - a.z) ? 'x' : 'z';
    let y0 = yA, y1 = yB;
    if (ax === 'z' ? b.z < a.z : b.x < a.x) { y0 = yB; y1 = yA; }
    w.ramp = { axis: ax, y0, y1 };
    walkables.push(w);
  };

  // ---------------------------------------------------------------- the city plan
  // A town, not a strip. Three streets one way, three the other, blocks between them, and the
  // places spread across those blocks: to get anywhere you cross a street and turn a corner.
  const ROAD_HALF = 5.2;
  const WALK = 3.0;
  const GAP = 2.4;
  const DEFAULT_CFG = { w: 14, d: 12, h: 8, color: PALETTE.wall, kind: 'generic' };
  // how much street frontage an item takes: a wide slot for a house with a plot, the whole lot
  // for a garden or a pyramid field, otherwise the width of its painted front
  const widthOf = (pl, cf) =>
    cf.plot || cf.slot || (cf.h > 0 && pl.facade ? Math.min(cf.h, PLATE_BAND_H) * PLATE_ASPECT : cf.w);

  const HZ = [-44, 0, 44]; // streets running east-west
  const VX = [-50, 0, 50]; // streets running north-south
  // the ring: one continuous road round the whole town, its legs RING_X / RING_Z out from the
  // middle, with filleted corners of RING_R. The arterials run out to meet it, so every street
  // ends at the ring instead of stopping in the sand.
  const RING_X = 134;
  const RING_Z = 126;
  const RING_R = 18;
  const EDGE_X = RING_X - ROAD_HALF; // where an east-west arterial meets the ring's inner face
  const EDGE_Z = RING_Z - ROAD_HALF;
  const CORNER = 6.5; // a frontage stops short of its corner, so two rows never collide

  const layout = new Map();
  const doors = []; // world position of every doorway, so street furniture keeps off them
  const frontages = [];

  // one side of one street. Places stand along it with their fronts on the pavement line:
  // side +1 is the side the buildings stand on (east of a north-south street, north of an
  // east-west one), side -1 the other.
  const addFrontage = (kind, street, side, from, to, placeIds) =>
    frontages.push({ kind, street, side, from, to, placeIds });

  // the four blocks of the old town, each with its own places on each side
  addFrontage('h', HZ[0], 1, VX[0] + CORNER, VX[1] - CORNER, ['mosque', 'cinema']);
  addFrontage('h', HZ[0], 1, VX[1] + CORNER, VX[2] - CORNER, ['gem']);
  // the north edge of town is the open ground: the pyramids stand out there on their own
  addFrontage('h', HZ[0], -1, -118, 118, ['pyramids']);
  addFrontage('h', HZ[1], -1, VX[0] + CORNER, VX[1] - CORNER, ['cafe', 'party']);
  addFrontage('h', HZ[1], -1, VX[1] + CORNER, VX[2] - CORNER, ['mall']);
  addFrontage('h', HZ[1], 1, VX[0] + CORNER, VX[1] - CORNER, ['rest', 'bday']);
  addFrontage('h', HZ[1], 1, VX[1] + CORNER, VX[2] - CORNER, ['station']);
  addFrontage('h', HZ[2], -1, VX[0] + CORNER, VX[1] - CORNER, ['wed']);
  addFrontage('h', HZ[2], -1, VX[1] + CORNER, VX[2] - CORNER, ['zoo']);
  // the villa gets its own ground: the plot needs 36 m of depth for the gate, the courtyard, the
  // pool and the house, and no block inside the grid has that much clear behind its street. It
  // stands on the west side of the same street, south of the fairground, walled in on its own.
  addFrontage('v', VX[0], -1, HZ[0] + CORNER, -18, ['villa']);
  addFrontage('v', VX[0], 1, HZ[1] + CORNER, HZ[2] - CORNER, ['tower']);
  // the west edge is the fairground, on its own long frontage
  addFrontage('v', VX[0], -1, -EDGE_Z + 24, EDGE_Z - 24, ['park']);
  addFrontage('v', VX[1], -1, HZ[0] + CORNER, HZ[1] - CORNER, ['uni']);
  addFrontage('v', VX[1], 1, HZ[0] + CORNER, HZ[1] - CORNER, ['dorm', 'ashrafco']);
  addFrontage('v', VX[1], -1, HZ[1] + CORNER, HZ[2] - CORNER, ['flat']);
  // the east edge is the river bank, with the marina on it
  addFrontage('v', VX[2], 1, -EDGE_Z + 24, EDGE_Z - 24, ['nile']);
  addFrontage('v', VX[2], -1, HZ[0] + CORNER, HZ[1] - CORNER, ['train']);
  addFrontage('v', VX[2], -1, HZ[1] + CORNER, HZ[2] - CORNER, ['airport']);

  const cfgOf = (id) => CFG[id] || DEFAULT_CFG;
  const placeById = new Map(PLACES.map((pl) => [pl.id, pl]));
  // where a building stands along a frontage, and which way it faces
  const onFrontage = (f, along, depth, setback = 0) => {
    const off = ROAD_HALF + WALK + setback + depth / 2;
    if (f.kind === 'h') {
      return { x: along, z: f.street + f.side * off, facing: f.side > 0 ? Math.PI : 0 };
    }
    return { x: f.street + f.side * off, z: along, facing: f.side > 0 ? -Math.PI / 2 : Math.PI / 2 };
  };

  for (const f of frontages) {
    const items = f.placeIds.map((id) => {
      const pl = placeById.get(id);
      const cf = cfgOf(id);
      return { pl, cf, w: widthOf(pl, cf) };
    });
    const total = items.reduce((sum, it) => sum + it.w, 0) + GAP * Math.max(0, items.length - 1);
    let s = (f.from + f.to) / 2 - total / 2;
    f.span = [s, s + total];
    for (const it of items) {
      const spot = onFrontage(f, s + it.w / 2, it.cf.d, it.cf.setback || 0);
      layout.set(it.pl.id, spot);
      s += it.w + GAP;
    }
  }

  for (const p of PLACES) {
    const cfg = CFG[p.id] || DEFAULT_CFG;
    const spot = layout.get(p.id) || { x: p.x * S, z: p.z * S, facing: 0 };
    const cx = spot.x;
    const cz = spot.z;
    const facing = spot.facing;
    const cosF = Math.cos(facing);
    const sinF = Math.sin(facing);
    // local offsets inside a rotated group still need world coordinates for colliders
    const toWorld = (lx, lz) => ({ x: cx + lx * cosF + lz * sinF, z: cz - lx * sinF + lz * cosF });
    const group = new THREE.Group();
    group.position.set(cx, 0.12, cz);
    group.rotation.y = facing;
    scene.add(group);

    // the villa is one continuous space, so it is built whole: painted front with the gate cut
    // out of it, the courtyard, the house and the living room behind it. nothing else in the
    // world is entered by a button any more, and this is the pattern the rest will follow.
    if (p.id === 'villa') {
      buildVilla({ group, addCollider, toWorld, addInterior, addWalkableFloor, addWalkableRamp });
      const gate = toWorld(0, 22.5);
      // the gate and the water behind it are the whole front: keep the pavement props out of
      // the sight line. The plot is 24 m wide, so the whole frontage is reserved
      doors.push({ x: gate.x, z: gate.z, gap: 10 });
      places.set(p.id, { place: p, center: { x: cx, z: cz }, entrance: { x: gate.x, z: gate.z }, group });
      continue;
    }

    // stone plaza pad
    const padW = cfg.w + 6;
    const padD = cfg.d + 6;
    const padTex = pavingTexture().clone();
    padTex.needsUpdate = true;
    padTex.wrapS = padTex.wrapT = THREE.RepeatWrapping;
    padTex.repeat.set(padW / 2.4, padD / 2.4); // a slab about 60 cm across
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(padW, 0.12, padD),
      new THREE.MeshStandardMaterial({ color: 0xc2ac8a, map: padTex, roughness: 1 })
    );
    pad.position.set(cx, 0.06, cz);
    pad.rotation.y = facing;
    scene.add(pad);
    const padQ = Math.abs(Math.sin(facing)) > 0.5;
    const padX = padQ ? padD : padW;
    const padZ = padQ ? padW : padD;
    walkables.push({ minX: cx - padX / 2, maxX: cx + padX / 2, minZ: cz - padZ / 2, maxZ: cz + padZ / 2, h: 0.12 });

    // kerb edge
    const kerb = new THREE.Mesh(new THREE.BoxGeometry(padW + 0.4, 0.18, padD + 0.4), mat(0xb8a47c));
    kerb.position.set(cx, 0.09, cz);
    kerb.rotation.y = facing;
    kerb.renderOrder = -1;
    scene.add(kerb);

    const d = cfg.d;
    const tileId = p.facade ? STOREY_TILE[p.id] : null;
    const tileH = tileId ? STOREY_FLOOR * STOREY_FLOORS_PER_TILE : 0;
    // enough tiles to reach the height the place already had, and never fewer than one
    const nTiles = tileId ? Math.max(1, Math.min(3, Math.round((cfg.h - PLATE_BAND_H) / tileH))) : 0;
    const h = tileId ? PLATE_BAND_H + nTiles * tileH + 0.5 : cfg.h;
    // no painted street face anywhere: every place gets a built front. The approved paintings
    // stay in art/ as the colour and proportion reference, and the far skyline ring keeps its
    // painted backdrop, but nothing a player stands in front of is a picture.
    const facadeTex = null;
    const tileTex = tileId ? loadPlate(import.meta.env.BASE_URL + 'art/storeys/' + tileId + '.webp') : null;
    const capId = p.facade ? ROOF_CAP[p.id] : null;
    const capTex = capId ? loadPlate(import.meta.env.BASE_URL + 'art/storeys/' + capId + '.webp') : null;
    // the painting fills the street-level band of the front, edge to edge at its own 4:5 shape;
    // above that band a tall block goes on in plaster with real windows, so a shopfront never becomes a tower
    const bandH = PLATE_BAND_H * (cfg.band || 1);
    const plateH = facadeTex ? Math.min(h, bandH) : 0;
    const w = cfg.slot || cfg.w;
    const plateW = Math.min(w, plateH * PLATE_ASPECT || w);
    if (facadeTex) {
      // show only the painted building: no sky strip, no painted pavement
      facadeTex.wrapS = facadeTex.wrapT = THREE.ClampToEdgeWrapping;
      facadeTex.repeat.set(1, 1 - PLATE_CROP_TOP - PLATE_CROP_BOTTOM);
      facadeTex.offset.set(0, PLATE_CROP_BOTTOM);
    }

    // the fair is a walled plot with an open gate, not a 34 m wall across the street: it is
    // built by the fair block below, so it gets no generic body and no plot-wide collider
    const openPlot = p.id === 'park' || p.id === 'villa';

    if (h > 0 && !openPlot) {
      if (facadeTex) {
        // the approved painted facade carries the Arabic name and the whole shopfront
        const plasterTex = plasterTexture().clone();
        plasterTex.needsUpdate = true;
        plasterTex.wrapS = plasterTex.wrapT = THREE.RepeatWrapping;
        plasterTex.repeat.set(Math.max(1, d / 9), Math.max(1, h / 9));
        const baseTone = PLATE_TONE[p.id] || 0xf0e0c2;
        // widen the spread: every plate's plaster sat in one narrow cream band, so a row of
        // flanks read as a single flat wall. each building skews its own tone a little further
        const skew = [0, 0.16, 0.3, 0.09, 0.22][p.id.length % 5];
        const sideTone = new THREE.Color(baseTone).lerp(new THREE.Color(0x7a5f42), skew).getHex();
        // the parapet is the same plaster as the wall it stands on, so the roof stops reading
        // as a strip of picture laid on a box
        const capTone = sideTone; // the parapet is the wall's own plaster, no lighter ribbon
        const side = new THREE.MeshStandardMaterial({ color: sideTone, map: plasterTex, roughness: 0.95 });
        const roof = mat(0x9a7f5c);
        const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, roof, side, side, side]);
        body.position.y = h / 2;
        body.castShadow = true;
        body.receiveShadow = true;
        group.add(body);

        // the painting itself: edge to edge across the front, its sky strip at the top of the band
        const plate = new THREE.Mesh(
          new THREE.PlaneGeometry(plateW, plateH),
          new THREE.MeshBasicMaterial({ map: facadeTex, toneMapped: false })
        );
        plate.position.set(0, plateH / 2, d / 2 + 0.01);
        group.add(plate);

        // the wall meets the pavement in a shadow, not in a line: a soft dark band along the
        // base of the front, which is what stops a painted plate reading as pasted on the ground
        const contact = new THREE.Mesh(
          new THREE.PlaneGeometry(plateW, 0.34),
          new THREE.MeshBasicMaterial({ color: 0x2a2018, transparent: true, opacity: 0.24, depthWrite: false, toneMapped: false })
        );
        contact.position.set(0, 0.17, d / 2 + 0.022);
        group.add(contact);

        // a stone quoin at each corner only, the way a real front returns into its neighbour
        [-1, 1].forEach((sx) => {
          for (let qy = 0.7; qy < h - 0.3; qy += 1.3) {
            const q = box(0.28, 1.05, 0.3, 0xd9c29b);
            q.position.set(sx * (w / 2 - 0.04), qy, d / 2 - 0.15);
            group.add(q);
          }
        });

        // a plinth and a cornice line give the flank storeys, so a long side wall is not one slab
        const flankPlinth = box(w + 0.2, 0.8, d + 0.2, new THREE.Color(sideTone).multiplyScalar(0.82).getHex());
        flankPlinth.position.y = 0.4;
        group.add(flankPlinth);
        // the flank cornice stops at the corner, so it never draws a pale line across the front
        [-1, 1].forEach((sx) => {
          const fc = box(0.32, 0.3, d + 0.34, capTone);
          fc.position.set(sx * (w / 2 + 0.05), h - 0.15, 0);
          group.add(fc);
        });

        // side walls are what a player sees most of on a narrow street, so they get real
        // openings: a stone surround, a window set back inside it, a sill, shutters on some,
        // an AC unit on a few, a downpipe at the corner and a damp stain low on the wall.
        const rows = h > 12 ? 5 : 4;
        const cols = Math.max(2, Math.round(d / 2.7));
        const STONE = 0xe4d2ae;
        const SHUTTERS = [0x6f7f6c, 0x8a5f42, 0x5f6f7a, 0x9a7a4e];
        [-1, 1].forEach((sx) => {
          for (let r = 0; r < rows; r++) {
            const wy = 2.4 + r * ((h - 3.4) / Math.max(1, rows - 1));
            for (let c = 0; c < cols; c++) {
              const wz = -d / 2 + (d / (cols + 1)) * (c + 1);
              const kind = (r * 3 + c) % 5;
              // the stone surround stands proud of the wall; the glass sits inside it, so the
              // opening reads as a hole in the wall rather than a picture stuck on it
              const surround = box(0.12, 1.66, 1.26, STONE);
              surround.position.set(sx * (w / 2 + 0.06), wy, wz);
              group.add(surround);
              const glassMat = new THREE.MeshStandardMaterial({
                map: sideWindowTexture(kind === 0 ? 'shutters' : kind === 1 ? 'mashrabiya' : 'plain'),
                color: 0x9a9a96, roughness: 0.45, metalness: 0.1,
              });
              const glass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 1.0), glassMat);
              glass.position.set(sx * (w / 2 + 0.035), wy, wz);
              group.add(glass);
              const sill = box(0.34, 0.12, 1.42, 0xd8c49c);
              sill.position.set(sx * (w / 2 + 0.1), wy - 0.9, wz);
              group.add(sill);
              if (kind === 2 || kind === 3) {
                const shutMat = SHUTTERS[(r + c) % SHUTTERS.length];
                [-1, 1].forEach((sdz) => {
                  const sh = box(0.07, 1.4, 0.44, shutMat);
                  sh.position.set(sx * (w / 2 + 0.1), wy, wz + sdz * 0.42);
                  group.add(sh);
                });
              }
              if (kind === 4) {
                const ac = box(0.4, 0.42, 0.66, 0xd6d3ca);
                ac.position.set(sx * (w / 2 + 0.26), wy - 0.58, wz);
                group.add(ac);
                const grille = box(0.03, 0.34, 0.58, 0x8f8c84);
                grille.position.set(sx * (w / 2 + 0.47), wy - 0.58, wz);
                group.add(grille);
              }
            }
          }
          // a downpipe down the corner, and a damp stain low on the wall
          const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, h, 6), mat(0x8d8478));
          pipe.position.set(sx * (w / 2 + 0.1), h / 2, d / 2 - 0.3);
          group.add(pipe);
          const stain = box(0.02, 2.2 + (h % 1.7), 1.5, 0x6b5540, { transparent: true, opacity: 0.1 });
          stain.position.set(sx * (w / 2 + 0.02), 1.2, -d / 2 + 1.6);
          group.add(stain);
        });

        // the painted upper floors: the tile is the wall, cropped to the front's width so the
        // ground floor keeps the scale the door set, and every painted floor stays 3.1 m
        if (tileTex) {
          const natW = tileH * 0.8;
          const uFrac = Math.min(1, plateW / natW);
          for (let ti = 0; ti < nTiles; ti++) {
            // every second copy is mirrored, so the laundry and the shutters do not repeat
            const tex = ti === 0 ? tileTex : tileTex.clone();
            tex.needsUpdate = true;
            tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
            const mirrored = ti % 2 === 1;
            tex.repeat.set(mirrored ? -uFrac : uFrac, 1);
            tex.offset.set(mirrored ? (1 + uFrac) / 2 : (1 - uFrac) / 2, 0);
            const upper = new THREE.Mesh(
              new THREE.PlaneGeometry(plateW, tileH),
              new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })
            );
            upper.position.set(0, plateH + tileH * (ti + 0.5), d / 2 + 0.012 + ti * 0.002);
            group.add(upper);
          }
        }

        // floors above the painted band, so a tall block reads as a building and not a stretched shop
        if (!tileTex && h > plateH + 1.4) {
          const fCols = Math.max(2, Math.round(w / 2.2));
          for (let fy = plateH + 1.5; fy + 1.2 < h; fy += 3.0) {
            for (let c = 0; c < fCols; c++) {
              const wx = -w / 2 + (w / (fCols + 1)) * (c + 1);
              const variant = (Math.round(fy) + c) % 3 === 1 ? 'shutters' : 'plain';
              const winTex = sideWindowTexture(variant);
              const winMat = new THREE.MeshStandardMaterial({ map: winTex, roughness: 0.55, metalness: 0.05 });
              const win = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.55, 0.1), winMat);
              win.position.set(wx, fy, d / 2 + 0.05);
              group.add(win);
              const sill = box(1.35, 0.12, 0.3, 0xe8d4ae);
              sill.position.set(wx, fy - 0.84, d / 2 + 0.09);
              group.add(sill);
            }
          }
        }

        // the painted rooftop cap, sitting on the roofline as a band across the front
        if (capTex) {
          capTex.wrapS = capTex.wrapT = THREE.ClampToEdgeWrapping;
          const vSpan = CAP_V_TO - CAP_V_FROM;
          capTex.repeat.set(1, vSpan);
          capTex.offset.set(0, CAP_V_FROM);
          const capAspect = 1.5 / vSpan;
          const capH = plateW / capAspect;
          // the painted parapet is multiplied by a per-building factor measured off that
          // building's own graded tile, so the cap lands on the tone of the front under it
          const capPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(plateW, capH),
            new THREE.MeshStandardMaterial({ map: capTex, color: CAP_TINT[p.id] || 0xffffff, roughness: 1, metalness: 0 })
          );
          capPlane.position.set(0, h - 0.1 + capH / 2, d / 2 + 0.02);
          group.add(capPlane);
        }

        // no ring box at the roofline: the wall meets the painted cap directly, so the
        // parapet is the building's own plaster and the only thing above it is the clutter
        // the roof slab stays, but set back behind the cap plane so it never draws a line
        // across the front
        const roofSlab = box(w - 0.24, 0.25, d - 0.24, 0x8b6f4d);
        roofSlab.position.y = h + 0.45;
        group.add(roofSlab);

        const stoop = box(plateW + 1.2, 0.3, 1.6, 0xdcc9a4);
        stoop.position.set(0, 0.15, d / 2 + 0.7);
        group.add(stoop);
        const shadowLine = box(plateW + 1.2, 0.06, 1.65, 0x8d7350);
        shadowLine.position.set(0, 0.03, d / 2 + 0.7);
        group.add(shadowLine);
      } else {
        // no painted plate: plaster walls and a built front, not a window grid
        const plasterTex = plasterTexture().clone();
        plasterTex.needsUpdate = true;
        plasterTex.wrapS = plasterTex.wrapT = THREE.RepeatWrapping;
        plasterTex.repeat.set(Math.max(1, w / 9), Math.max(1, h / 9));
        const wallMat = new THREE.MeshStandardMaterial({ color: cfg.color, map: plasterTex, roughness: 0.95 });
        const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
        body.position.y = h / 2;
        body.castShadow = true;
        body.receiveShadow = true;
        group.add(body);
        const cornice = box(w + 0.6, 0.5, d + 0.6, 0xf3e6c8);
        cornice.position.y = h + 0.2;
        group.add(cornice);
        const seedNum = [...p.id].reduce((a, c) => a + c.charCodeAt(0), 7);
        buildCairoFacade(group, { w, h, d, kind: cfg.kind, seed: seedNum, mat });
      }
      // ---- the street level of a painted front
      // A painted plate is flat: from a few paces down the pavement it greys into a smear with
      // nothing for the eye to catch, and every block reads like the last one. So each front
      // gets a built base in front of it - a stone plinth and pilasters that break the wall into
      // bays. It sits 30 cm proud of the plate and covers none of it, and it stays in the stone
      // family the plates are painted in, so it reads as relief rather than as a new colour.
      if (p.facade && h > 0 && !openPlot) {
        const STONE_T = [0xe6d3ac, 0xdfc9a0, 0xe9d9b6, 0xd8c49b, 0xe3cfae, 0xd2bd93];
        const sd = [...p.id].reduce((a, c) => a + c.charCodeAt(0), 3);
        const stone = STONE_T[sd % STONE_T.length];
        const zf = d / 2;
        const geos = [];
        const bx = (bw, bh, bd, x, y, z) => {
          const g = new THREE.BoxGeometry(bw, bh, bd);
          g.translate(x, y, z);
          geos.push(g);
        };
        bx(w + 0.18, 0.46, 0.34, 0, 0.23, zf + 0.17);
        const bays = Math.max(2, Math.round(w / 4.4));
        for (let i = 0; i <= bays; i++) {
          bx(0.42, 3.9, 0.30, -w / 2 + (w / bays) * i, 2.35, zf + 0.15);
        }
        const mesh = new THREE.Mesh(mergeGeometries(geos, false), mat(stone));
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);

        // and its hanging sign, out over the pavement where it can be read walking along the
        // wall instead of face on. It goes at the end of the front away from the door.
        const BG2 = ['#FFF6E2', '#F6E3C8', '#E8F0E6', '#F7E0E4', '#E6ECF6', '#FBF0D2'];
        const FG2 = ['#2B1B3A', '#3A2418', '#1E3A2B', '#3A1E2B', '#1E2B3A', '#3A2E1E'];
        const blade = new THREE.Mesh(
          new THREE.PlaneGeometry(1.05, 0.62),
          new THREE.MeshBasicMaterial({
            map: signTexture(p.name, { w: 256, h: 96, bg: BG2[sd % BG2.length], fg: FG2[sd % FG2.length] }),
            side: THREE.DoubleSide,
            toneMapped: false,
          })
        );
        blade.position.set(-w * 0.36, 3.42, zf + 0.72);
        blade.rotation.y = Math.PI / 2;
        group.add(blade);
        // the doorway: jambs, a lintel and a step standing proud of the plate, with a warm
        // opening behind them. This is how he tells from down the street which fronts he can
        // walk into, so every place that has an inside gets one.
        const dg = [];
        const dbox = (bw, bh, bd, x, y, z) => {
          const g = new THREE.BoxGeometry(bw, bh, bd);
          g.translate(x, y, z);
          dg.push(g);
        };
        dbox(2.9, 0.2, 1.25, 0, 0.1, zf + 0.62);
        dbox(0.3, 3.2, 0.42, -1.25, 1.6, zf + 0.2);
        dbox(0.3, 3.2, 0.42, 1.25, 1.6, zf + 0.2);
        dbox(2.9, 0.42, 0.46, 0, 3.3, zf + 0.21);
        const porch = new THREE.Mesh(mergeGeometries(dg, false), mat(stone));
        porch.castShadow = true;
        porch.receiveShadow = true;
        group.add(porch);
        const open = new THREE.Mesh(
          new THREE.PlaneGeometry(2.2, 2.86),
          new THREE.MeshBasicMaterial({ map: doorwayGlow(), side: THREE.DoubleSide, toneMapped: false })
        );
        open.position.set(0, 1.55, zf + 0.44);
        group.add(open);

        // the bracket is one merged mesh, not two boxes: on a phone every extra draw call counts
        const armGeo = new THREE.BoxGeometry(0.07, 0.07, 1.3);
        armGeo.translate(-w * 0.36, 3.78, zf + 0.68);
        const dropGeo = new THREE.BoxGeometry(0.05, 0.18, 0.05);
        dropGeo.translate(-w * 0.36, 3.62, zf + 1.28);
        const bracket = new THREE.Mesh(mergeGeometries([armGeo, dropGeo], false), mat(0x3a3026));
        group.add(bracket);
      }

      // a building on a north-south street stands a quarter turn from the ones on an east-west
      // street, so its footprint is the same rectangle with width and depth swapped
      const quarter = Math.abs(Math.sin(facing)) > 0.5;
      if (!openPlot) addCollider(cx, cz, quarter ? d : w, quarter ? w : d);
    }

    // open ground (the pyramids, the fair, the marina, the party) has no front to paint,
    // so it gets a low entrance pavilion at the edge of the lot: a visitor walks up to it,
    // and the painted plate with its name is on the front
    // A place with no built block height is a data hole, not a licence to draw a picture: shout
    // about it in the console and in window.__worldWarnings so a check can fail on it.
    if (h === 0) {
      const msg = `[world] place "${p.id}" has no built block height (h = 0) - the built-front path was skipped`;
      try { (window.__worldWarnings = window.__worldWarnings || []).push(msg); } catch (e) { /* headless */ }
      console.warn(msg);
    }
    if (h === 0 && p.facade) {
      // Open ground gets a real gatehouse, not a painted one: two battered stone pylons with a
      // lintel between them and a passage you can see the dark through. The painting is gone
      // from the wall job entirely - a player standing here is looking at built stone.
      const ph = 5.4;
      const pd = 5;
      const pw = 9.6;
      const OPEN_W = 3.0;
      const OPEN_H = 3.4;
      const front = cz > 0 ? Math.PI : 0;
      const gate = new THREE.Group();
      gate.position.set(cx, 0.12, cz - Math.sign(cz) * (d / 2 + 3.2));
      gate.rotation.y = front;
      scene.add(gate);

      const stoneTex = plasterTexture().clone();
      stoneTex.needsUpdate = true;
      stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
      stoneTex.repeat.set(6, 3);
      // plain dressed sandstone: the noisy plaster map read as brickwork at this scale, and a
      // pylon is smooth stone, so the texture only tints it very lightly
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0xdccaa6, roughness: 0.95 });
      const stoneDark = mat(0xc2ab84);
      const stoneTop = mat(0x9a7f5c);

      // the two pylons, battered: each is a stack of three blocks that steps in as it rises
      const sideW = (pw - OPEN_W) / 2;
      [-1, 1].forEach((sx) => {
        const cx2 = sx * (OPEN_W + sideW) / 2;
        for (let i = 0; i < 3; i += 1) {
          const sh = ph / 3;
          const inset = i * 0.14;
          const seg = new THREE.Mesh(
            new THREE.BoxGeometry(sideW - inset * 2, sh, pd - inset * 2),
            [stoneMat, stoneMat, stoneTop, stoneMat, stoneMat, stoneMat]
          );
          seg.position.set(cx2, sh * (i + 0.5), 0);
          seg.castShadow = true;
          seg.receiveShadow = true;
          gate.add(seg);
          const band = box(sideW - inset * 2 + 0.12, 0.12, pd - inset * 2 + 0.12, 0xc9b48c);
          band.position.set(cx2, sh * (i + 1), 0);
          gate.add(band);
        }
      });

      // the lintel over the passage, and the cornice above it
      const lintelH = ph - OPEN_H;
      const lintel = new THREE.Mesh(
        new THREE.BoxGeometry(OPEN_W + 0.5, lintelH, pd - 0.5),
        [stoneMat, stoneMat, stoneTop, stoneMat, stoneMat, stoneMat]
      );
      lintel.position.set(0, OPEN_H + lintelH / 2, 0);
      lintel.castShadow = true;
      gate.add(lintel);
      const cornice = box(pw + 0.5, 0.26, pd + 0.5, 0xd9c4a0);
      cornice.position.y = ph + 0.13;
      gate.add(cornice);
      const cavetto = box(pw + 0.16, 0.2, pd + 0.16, 0xc9b48c);
      cavetto.position.y = ph + 0.36;
      gate.add(cavetto);

      // the passage itself: jambs with depth, a soffit, and the dark behind so the opening
      // reads as a way through and not as a dark panel
      [-1, 1].forEach((sx) => {
        const jamb = box(0.34, OPEN_H, pd + 0.1, stoneDark);
        jamb.position.set(sx * (OPEN_W / 2 + 0.17), OPEN_H / 2, 0);
        gate.add(jamb);
      });
      const soffit = box(OPEN_W + 0.7, 0.3, pd + 0.1, stoneDark);
      soffit.position.set(0, OPEN_H + 0.15, 0);
      gate.add(soffit);
      // the passage is a tunnel, and every surface of it is unlit near-black: a way through has
      // to read as shadow, not as a lit panel. MeshBasicMaterial so no light in the scene can
      // brighten it back up.
      const darkMat = new THREE.MeshBasicMaterial({ color: 0x120d09 });
      const darkBox = (dw, dh, dd, dx, dy, dz) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(dw, dh, dd), darkMat);
        m.position.set(dx, dy, dz);
        gate.add(m);
      };
      darkBox(OPEN_W - 0.06, OPEN_H - 0.06, 0.3, 0, (OPEN_H - 0.06) / 2, -pd / 2 - 0.1); // back
      darkBox(0.18, OPEN_H, pd + 0.2, -(OPEN_W / 2 - 0.09), OPEN_H / 2, 0);              // left wall
      darkBox(0.18, OPEN_H, pd + 0.2, OPEN_W / 2 - 0.09, OPEN_H / 2, 0);                 // right wall
      darkBox(OPEN_W, 0.18, pd + 0.2, 0, OPEN_H - 0.09, 0);                              // ceiling
      darkBox(OPEN_W, 0.1, pd + 0.2, 0, 0.05, 0);                                        // floor in shadow
      const backWall = box(pw, ph, 0.4, 0x1b1410);
      backWall.position.set(0, ph / 2, -pd / 2 - 1.8);
      gate.add(backWall);

      // a stone threshold at the mouth only, so the floor inside stays in shadow
      const floor2 = box(OPEN_W + 0.4, 0.12, 1.2, 0xcdb894);
      floor2.position.set(0, 0.06, pd / 2 - 0.3);
      gate.add(floor2);
      [-1, 1].forEach((i2) => {
        const st = box(OPEN_W + 1.2 - i2 * 0.4, 0.14, 0.7, 0xdcc9a4);
        st.position.set(0, 0.07 - i2 * 0.02, pd / 2 + 0.6 + i2 * 0.6);
        gate.add(st);
      });

      // carved bands on the pylon faces, the way a real pylon is dressed
      [-1, 1].forEach((sx) => {
        for (let b2 = 0; b2 < 3; b2 += 1) {
          const carve = box(sideW - 0.9, 0.1, 0.06, 0xb9a179);
          carve.position.set(sx * (OPEN_W + sideW) / 2, 1.2 + b2 * 1.5, pd / 2 - 0.02);
          gate.add(carve);
        }
      });
      addCollider(gate.position.x, gate.position.z, Math.abs(Math.sin(facing)) > 0.5 ? pd : pw, Math.abs(Math.sin(facing)) > 0.5 ? pw : pd);
    }

    if (!facadeTex && !openPlot) {
      // sign on the front face (the painted plates already carry their name)
      // a shop nameplate, not a billboard: a 6.5 m plate filled the phone screen at street level
      const signW = Math.min(w * 0.2, 2.6);
      const sign = signPanel(p.name, signW, signW * 0.26);
      sign.position.set(0, h > 0 ? Math.min(h * 0.62, h - 1.6) : 2.2, d / 2 + 0.22);
      group.add(sign);
      const signBack = box(signW + 0.3, signW * 0.26 + 0.3, 0.12, PALETTE.ink);
      signBack.position.set(0, sign.position.y, d / 2 + 0.06);
      group.add(signBack);
      if (h === 0) {
        // on open ground the sign stands on two posts, the way the marina sign does,
        // instead of hanging in the air over the sand
        [-1, 1].forEach((sx) => {
          const post = box(0.1, sign.position.y, 0.1, 0x8a6a44);
          post.position.set(sx * (signW / 2 - 0.08), sign.position.y / 2, d / 2 + 0.2);
          group.add(post);
        });
      }
    }

    // the villa's courtyard is its plot, not a stand-in for a painted front: it has to run
    // whether or not the house carries a plate
    if (!facadeTex || cfg.kind === 'villa') switch (cfg.kind) {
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
        // A portico, not a row of poles: the columns stand on a stylobate, carry an architrave
        // and a frieze, and the whole thing is roofed back to the wall with a gable over it.
        // Standing on the pavement you read a temple front, which is what the museum is.
        for (let i = 0; i < 4; i++) {
          const step = box(w * 0.9 - i * 1.6, 0.3, 1.4, 0xf0e3c6);
          step.position.set(0, 0.15 + i * 0.3, d / 2 + 1.6 - i * 1.2);
          group.add(step);
        }
        const pz = d / 2 + 0.9;
        const pH = h * 0.62;                       // column height
        const y0 = 2.1;                            // top of the stylobate
        const stylo = box(w * 0.88, y0, 3.2, 0xeee0c2);
        stylo.position.set(0, y0 / 2, pz);
        group.add(stylo);
        const colX = (i) => -w * 0.36 + i * (w * 0.72) / 5;
        for (let i = 0; i < 6; i++) {
          const x = colX(i);
          const base = box(1.26, 0.3, 1.26, 0xf0e3c6);
          base.position.set(x, y0 + 0.15, pz);
          group.add(base);
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.52, pH, 12), mat(0xf2e6ca));
          col.position.set(x, y0 + 0.3 + pH / 2, pz);
          col.castShadow = true;
          group.add(col);
          const cap = box(1.18, 0.34, 1.18, 0xf0e3c6);
          cap.position.set(x, y0 + 0.3 + pH + 0.17, pz);
          group.add(cap);
        }
        const topY = y0 + 0.3 + pH + 0.34;
        // architrave, frieze and cornice: three standing bands, each proud of the one below
        const arch = box(w * 0.84, 0.62, 1.5, 0xf4e8cc);
        arch.position.set(0, topY + 0.31, pz);
        group.add(arch);
        const frieze = box(w * 0.82, 0.5, 1.34, 0xe6d5b2);
        frieze.position.set(0, topY + 0.87, pz);
        group.add(frieze);
        const cor = box(w * 0.9, 0.24, 1.74, 0xf4e8cc);
        cor.position.set(0, topY + 1.24, pz);
        group.add(cor);
        // the portico roof runs back to the wall, so the columns hold something up
        const proof = box(w * 0.88, 0.36, 3.4, 0xefe2c4);
        proof.position.set(0, topY + 1.54, d / 2 + 0.1);
        group.add(proof);
        // the gable: a solid attic and two slopes on top of it
        const attic = box(w * 0.86, 1.5, 3.0, 0xf4e8cc);
        attic.position.set(0, topY + 2.47, d / 2 + 0.2);
        group.add(attic);
        [-1, 1].forEach((s) => {
          const slope = new THREE.Mesh(new THREE.BoxGeometry(w * 0.5, 0.26, 3.1), mat(0xe6d5b2));
          slope.position.set(s * w * 0.2, topY + 3.5, d / 2 + 0.2);
          slope.rotation.z = s * -0.34;
          group.add(slope);
        });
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
        // A mosque has to be a mosque from the pavement, not from a drone. The dome comes
        // forward over the frontage on a drum, the two minarets stand at the front corners of
        // the block where a player sees them flanking the door, and the entrance is a portal
        // with a stone frame and a deep arch, not a window bay.
        const drum = new THREE.Mesh(new THREE.CylinderGeometry(4.3, 4.5, 2.6, 16), mat(0xefe3c8));
        drum.position.set(0, h + 1.3, -1.2);
        drum.castShadow = true;
        group.add(drum);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(4.45, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xe9dcc0));
        dome.position.set(0, h + 2.6, -1.2);
        dome.castShadow = true;
        group.add(dome);
        const finial = new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.8, 8), mat(PALETTE.gold));
        finial.position.set(0, h + 2.6 + 4.6, -1.2);
        group.add(finial);
        const mz = d / 2 - 0.1;
        [-1, 1].forEach((s) => {
          const mx = s * (w / 2 - 0.4);
          const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.82, 17.5, 10), mat(0xece0c4));
          shaft.position.set(mx, 8.75, mz);
          shaft.castShadow = true;
          group.add(shaft);
          const balcony = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.42, 12), mat(0xe4d4b2));
          balcony.position.set(mx, 11.6, mz);
          group.add(balcony);
          const cap = new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.2, 10), mat(PALETTE.gold));
          cap.position.set(mx, 18.6, mz);
          group.add(cap);
        });
        // the portal: a framed opening standing proud of the plaster, with a dark reveal
        const pw = 3.8;
        const ph = 4.6;                       // height of the straight jambs
        const springY = ph;                   // where the arch springs
        const r = pw / 2;
        const fz = d / 2 + 0.34;
        // the surround: jambs and spandrel, with the arched head cut out of it by the void below
        const surround = box(pw + 1.6, springY + 0.6, 0.66, 0xe8d9b8);
        surround.position.set(0, (springY + 0.6) / 2, fz);
        group.add(surround);
        const spandrel = box(pw + 1.6, 1.6, 0.66, 0xe8d9b8);
        spandrel.position.set(0, springY + r + 0.8, fz);
        group.add(spandrel);
        // the void: jambs and a semicircular head, both as dark panels set back inside
        const voidJamb = box(pw, springY, 0.42, 0x1b2620);
        voidJamb.position.set(0, springY / 2, fz + 0.3);
        group.add(voidJamb);
        // the arch head as real voussoirs, each a block turned to the radius: a ring of stone
        // over the opening with the dark of the door behind it
        const NV = 9;
        for (let v = 0; v < NV; v++) {
          const a = Math.PI * (v + 0.5) / NV;      // 0 = east, PI = west
          const vo = box(0.62, 0.7, 0.6, v % 2 ? 0xe8d9b8 : 0xf0e3c6);
          vo.position.set(Math.cos(a) * (r + 0.3), springY + Math.sin(a) * (r + 0.3), fz + 0.3);
          vo.rotation.z = a - Math.PI / 2;
          group.add(vo);
        }
        // the dark inside the arch, as a fan of thin panels so the head reads as a hole
        const NV2 = 9;
        for (let v = 0; v < NV2; v++) {
          const a = Math.PI * (v + 0.5) / NV2;
          const panel = box(0.7, 0.66, 0.2, 0x1b2620);
          panel.position.set(Math.cos(a) * (r - 0.1), springY + Math.sin(a) * (r - 0.1), fz + 0.42);
          panel.rotation.z = a - Math.PI / 2;
          group.add(panel);
        }
        const keystone = box(0.8, 1.0, 0.72, 0xf0e3c6);
        keystone.position.set(0, springY + r + 0.5, fz + 0.32);
        group.add(keystone);
        // a stone step at the threshold
        const thresh = box(pw + 1.8, 0.24, 1.2, 0xdcc9a4);
        thresh.position.set(0, 0.12, fz + 0.7);
        group.add(thresh);
        break;
      }
      case 'arches': {
        // the university's arcade: piers carrying a real entablature and a parapet, with the
        // wall of the hall set behind them and an arched opening in the middle of it
        const az = d / 2 + 1.0;
        const aH = h * 0.66;
        for (let i = 0; i < 5; i++) {
          const x = -w * 0.36 + i * (w * 0.72) / 4;
          const pier = box(1.05, aH, 1.05, 0xf2e6ca);
          pier.position.set(x, aH / 2, az);
          group.add(pier);
          const cap = box(1.34, 0.26, 1.34, 0xe8d9b8);
          cap.position.set(x, aH + 0.13, az);
          group.add(cap);
        }
        const wall = box(w * 0.82, aH, 0.42, 0xe9dcc0);
        wall.position.set(0, aH / 2, az - 0.72);
        group.add(wall);
        const door = box(3.4, 3.2, 0.5, 0x2a2018);
        door.position.set(0, 1.6, az - 0.66);
        group.add(door);
        const frame = box(4.2, 0.5, 0.6, 0xe8d9b8);
        frame.position.set(0, 3.45, az - 0.66);
        group.add(frame);
        // entablature spanning the piers, then a cornice and a parapet
        const ent = box(w * 0.84, 0.72, 1.4, 0xf4e8cc);
        ent.position.set(0, aH + 0.62, az);
        group.add(ent);
        const corn = box(w * 0.9, 0.26, 1.7, 0xe8d9b8);
        corn.position.set(0, aH + 1.11, az);
        group.add(corn);
        const par = box(w * 0.84, 0.85, 0.5, 0xf2e6ca);
        par.position.set(0, aH + 1.66, az);
        group.add(par);
        break;
      }
      case 'cairoTower': {
        // the shaft was buried inside a 40 m box, so from the street the tower was a block.
        // The block is now its podium; the shaft rises clear of it and the pod sits above the
        // rooftops, which is the only way a tower reads from the pavement.
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 3.4, 34, 14), mat(0xe6d9bd));
        shaft.position.y = 17;
        shaft.castShadow = true;
        group.add(shaft);
        // a ring of piers round the foot, so the base is not a bare cylinder on the pavement
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const leg = box(0.7, 6.4, 0.7, 0xf0e4c8);
          leg.position.set(Math.cos(a) * 3.6, 3.2, Math.sin(a) * 3.6);
          group.add(leg);
        }
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.4, 0.6, 16), mat(0xf0e4c8));
        ring.position.y = 6.6;
        group.add(ring);
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 3.5, 3.4, 16), mat(0xf0e4c8));
        pod.position.y = 29;
        pod.castShadow = true;
        group.add(pod);
        const podRing = new THREE.Mesh(new THREE.CylinderGeometry(5.0, 5.0, 0.35, 16), mat(0xd9c9a6));
        podRing.position.y = 31;
        group.add(podRing);
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.1, 9, 8), mat(PALETTE.gold));
        top.position.y = 36;
        group.add(top);
        break;
      }
      case 'warehouse': {
        // a factory: a gate with a sliding leaf, a loading dock under its own canopy, and the
        // chimney that tells you what the place is from the far end of the street
        const wz = d / 2;
        const gx = 2.6;
        [-1, 1].forEach((sx) => {
          const pier = box(1.0, 3.6, 1.2, 0xd8c9a8);
          pier.position.set(gx + sx * 2.9, 1.8, wz + 0.5);
          group.add(pier);
        });
        const lintel = box(6.8, 0.5, 1.2, 0xd8c9a8);
        lintel.position.set(gx, 3.85, wz + 0.5);
        group.add(lintel);
        const leaf = box(5.0, 2.9, 1.2, 0x3f5a44);
        leaf.position.set(gx, 1.45, wz + 0.3);
        group.add(leaf);
        const rib = box(4.8, 0.12, 1.3, 0x2f4433);
        rib.position.set(gx, 2.25, wz + 0.3);
        group.add(rib);
        // the loading dock, left of the gate, with a roller shutter and a canopy over it
        const dx = -4.3;
        const dock = box(4.0, 1.0, 2.4, 0xcbb894);
        dock.position.set(dx, 0.5, wz + 1.2);
        group.add(dock);
        const shutter = box(3.4, 3.0, 1.2, 0x9aa3a0);
        shutter.position.set(dx, 2.5, wz + 0.3);
        group.add(shutter);
        const dcan = box(4.4, 0.26, 2.2, 0xe2d3b6);
        dcan.position.set(dx, 4.3, wz + 1.4);
        group.add(dcan);
        [-1, 1].forEach((sx) => {
          const post = box(0.22, 4.2, 0.22, 0x8a7a5c);
          post.position.set(dx + sx * 1.9, 2.1, wz + 2.2);
          group.add(post);
        });
        const chim = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.25, 12, 12), mat(0xb9a488));
        chim.position.set(-w * 0.28, 6, -d * 0.2);
        chim.castShadow = true;
        group.add(chim);
        const chimBand = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.5, 12), mat(0x8f7f66));
        chimBand.position.set(-w * 0.28, 11.6, -d * 0.2);
        group.add(chimBand);
        break;
      }
      case 'villa': {
        // the villa's plot: a walled courtyard in front of the house, entered through a gate on
        // the pavement line, with trees, a path to the door and the pool beside it. The house
        // itself is the generic body, set back behind all this.
        const set = cfg.setback || 0;
        const frontZ = d / 2 + set; // the pavement line
        const stone = 0xd8c9a8;
        const pale = 0xe8dcc0;
        const lowWall = 1.15;

        // paving over the whole courtyard, and a paler path from the gate to the door
        const yard = box(w - 0.8, 0.12, set - 0.6, stone);
        yard.position.set(0, 0.06, d / 2 + set / 2);
        group.add(yard);
        const path = box(3.2, 0.14, set - 0.4, pale);
        path.position.set(0, 0.08, d / 2 + set / 2);
        group.add(path);

        // the front garden wall, low enough to see the pool and the trees over it, with a gate
        const gateHalf = 2.4;
        const segW = (w - 2 * gateHalf) / 2;
        [-1, 1].forEach((sx) => {
          const seg = box(segW, lowWall, 0.45, pale);
          seg.position.set(sx * (gateHalf + segW / 2), lowWall / 2, frontZ - 0.3);
          group.add(seg);
          const cop = box(segW + 0.16, 0.14, 0.62, 0xdccdaf);
          cop.position.set(sx * (gateHalf + segW / 2), lowWall + 0.07, frontZ - 0.3);
          group.add(cop);
          const wallW = toWorld(sx * (gateHalf + segW / 2), frontZ - 0.3);
          addCollider(wallW.x, wallW.z, segW, 0.5);

          // gate pier
          const pier = box(0.9, 2.7, 0.9, pale);
          pier.position.set(sx * gateHalf, 1.35, frontZ - 0.3);
          group.add(pier);
          const cap = box(1.1, 0.16, 1.1, 0xdccdaf);
          cap.position.set(sx * gateHalf, 2.76, frontZ - 0.3);
          group.add(cap);
          const ball = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat(0xe6d8ba));
          ball.position.set(sx * gateHalf, 3.0, frontZ - 0.3);
          group.add(ball);
          const pierW = toWorld(sx * gateHalf, frontZ - 0.3);
          addCollider(pierW.x, pierW.z, 1.0, 1.0);

          // the iron gate, standing open into the courtyard
          const leaf = new THREE.Group();
          leaf.position.set(sx * gateHalf, 0, frontZ - 0.35);
          leaf.rotation.y = sx * 1.15;
          for (let b = 0; b < 5; b++) {
            const bar = box(0.05, 2.1, 0.05, 0x2b2a30);
            bar.position.set(sx * (0.25 + b * 0.32), 1.1, 0);
            leaf.add(bar);
          }
          [0.25, 2.05].forEach((y) => {
            const rail = box(1.7, 0.06, 0.05, 0x2b2a30);
            rail.position.set(sx * 1.05, y, 0);
            leaf.add(rail);
          });
          group.add(leaf);

          // side wall down the plot, so the courtyard is enclosed
          const side = box(0.45, 1.7, set, pale);
          side.position.set(sx * (w / 2 - 0.25), 0.85, d / 2 + set / 2);
          group.add(side);
          const sideCop = box(0.6, 0.14, set, 0xdccdaf);
          sideCop.position.set(sx * (w / 2 - 0.25), 1.75, d / 2 + set / 2);
          group.add(sideCop);
          const sideW = toWorld(sx * (w / 2 - 0.25), d / 2 + set / 2);
          addCollider(sideW.x, sideW.z, 0.55, set);
        });

        // the pool, beside the path, with a stone rim you walk around
        const pool = new THREE.Group();
        pool.position.set(6.6, 0, d / 2 + set * 0.55);
        const water = box(6.2, 0.1, 4.0, 0x5fb0d2, { roughness: 0.15, metalness: 0.15 });
        water.position.y = 0.05;
        pool.add(water);
        [[0, 2.2, 6.6, 0.4], [0, -2.2, 6.6, 0.4], [3.3, 0, 0.4, 4.4], [-3.3, 0, 0.4, 4.4]].forEach(([x, z, pw, pd]) => {
          const rim = box(pw, 0.34, pd, 0xe4d7ba);
          rim.position.set(x, 0.17, z);
          pool.add(rim);
        });
        group.add(pool);
        const poolW = toWorld(6.6, d / 2 + set * 0.55);
        addCollider(poolW.x, poolW.z, 6.8, 4.6);

        // trees in the courtyard: two either side of the path
        [[-6.6, 0.45], [6.4, 0.85], [-7.6, 0.85]].forEach(([lx, tz]) => {
          const tw = toWorld(lx, d / 2 + set * tz);
          streetTree(tw.x, tw.z, 5.0);
        });

        // a lamp on the house wall beside the door
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), mat(0xffe3b0, { emissive: 0xffb347, emissiveIntensity: 1.2 }));
        const doorLamp = toWorld(2.6, d / 2 + 0.4);
        lamp.position.set(2.6, 2.9, d / 2 + 0.3);
        group.add(lamp);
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
        // the painted front is the park's own entrance arch now, so the stand-in props are
        // gone: no giant wheel, no flat black sign lying on the sand. nothing stands in the
        // lot behind the gate.
        break;
      }
      case 'nile': {
        // the embankment edge: a stone parapet with its coping, broken by steps down to the
        // water, with lamps along it. The painted plate is the marina behind; without the edge
        // in front of it the river had no bank and the frontage read as a flat picture
        const nz = d / 2;
        const gap = 2.8;
        const segW = (w - gap) / 2;
        [-1, 1].forEach((sx) => {
          const cxL = sx * (gap / 2 + segW / 2);
          const wall = box(segW, 1.05, 0.55, 0xcfc0a2);
          wall.position.set(cxL, 0.52, nz + 0.9);
          group.add(wall);
          const cop = box(segW + 0.2, 0.18, 0.8, 0xe8dcc0);
          cop.position.set(cxL, 1.14, nz + 0.9);
          group.add(cop);
          // the parapet is solid: he must not walk off the edge into the river
          const a = toWorld(cxL - segW / 2, nz + 0.9);
          const b = toWorld(cxL + segW / 2, nz + 0.9);
          addCollider((a.x + b.x) / 2, (a.z + b.z) / 2, Math.abs(b.x - a.x) + 0.9, Math.abs(b.z - a.z) + 0.9, 0, 1.25);
        });
        for (let i = 0; i < 3; i++) {
          const st = box(gap, 0.16, 0.8, 0xd8c9a8);
          st.position.set(0, 0.08 + i * 0.16, nz + 1.0 + i * 0.7);
          group.add(st);
        }
        [-1, 1].forEach((sx) => {
          [0.3, 0.74].forEach((f) => {
            const px = sx * (gap / 2 + segW * f);
            const post = box(0.16, 3.2, 0.16, 0x2b1b3a);
            post.position.set(px, 1.6, nz + 1.35);
            group.add(post);
            const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat(0xffd98a, { emissive: 0xffb35c, emissiveIntensity: 0.9 }));
            head.position.set(px, 3.35, nz + 1.35);
            group.add(head);
          });
        });
        break;
      }
      case 'stage': {
        // stand-in stage props are gone: the painted party front is the entrance now
        break;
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
        const stageC = toWorld(0, 0);
        addCollider(stageC.x, stageC.z, 14, 9);
        break;
      }
      case 'zoo': {
        const wallMat = mat(0xcdbb98);
        [[0, -9, 24, 0.4], [0, 9, 24, 0.4], [-12, 0, 0.4, 18], [12, 0, 0.4, 18]].forEach(([x, z, ww, dd]) => {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(ww || 0.4, 1.2, dd || 0.4), wallMat);
          wall.position.set(x, 0.6, z);
          group.add(wall);
        });
        // a gate you walk through, a ticket window beside it, and cage fronts you can see into
        const zz = d / 2;
        [-1, 1].forEach((sx) => {
          const pier = box(1.2, 4.2, 1.2, 0xd8c9a8);
          pier.position.set(sx * 3.0, 2.1, zz + 0.6);
          group.add(pier);
          const cap = box(1.5, 0.24, 1.5, 0xe8dcc0);
          cap.position.set(sx * 3.0, 4.3, zz + 0.6);
          group.add(cap);
        });
        const beam = box(7.2, 0.7, 1.2, 0xd8c9a8);
        beam.position.set(0, 4.7, zz + 0.6);
        group.add(beam);
        const plate = box(5.0, 0.9, 0.5, 0x2b1b3a);
        plate.position.set(0, 5.5, zz + 0.6);
        group.add(plate);
        const plateTrim = box(5.1, 0.09, 0.56, 0xe2b25f);
        plateTrim.position.set(0, 5.05, zz + 0.6);
        group.add(plateTrim);
        const kiosk = box(2.0, 2.4, 1.6, 0xe2d3b6);
        kiosk.position.set(6.4, 1.2, zz + 0.9);
        group.add(kiosk);
        const kwin = box(1.3, 0.8, 0.14, 0x2a2018);
        kwin.position.set(6.4, 1.55, zz + 1.72);
        group.add(kwin);
        const kroof = box(2.4, 0.18, 1.9, 0xcdbb98);
        kroof.position.set(6.4, 2.48, zz + 0.9);
        group.add(kroof);
        // three cages down the wall on the left: a dark inside behind a screen of bars
        [-10.0, -7.2, -4.6].forEach((cx) => {
          const back = box(2.2, 2.2, 0.5, 0x1d1a16);
          back.position.set(cx, 1.1, zz + 0.35);
          group.add(back);
          for (let b = 0; b < 7; b++) {
            const bar = box(0.07, 2.2, 0.07, 0x4a4a4a);
            bar.position.set(cx - 0.99 + b * 0.33, 1.1, zz + 0.66);
            group.add(bar);
          }
          const rail = box(2.3, 0.12, 0.12, 0x4a4a4a);
          rail.position.set(cx, 2.24, zz + 0.66);
          group.add(rail);
          const sill = box(2.3, 0.2, 0.5, 0xcdbb98);
          sill.position.set(cx, 0.1, zz + 0.55);
          group.add(sill);
        });
        break;
      }
      case 'gas': {
        // the canopy and the pumps stood at the middle of the block, behind the frontage, so a
        // player only ever saw a shop with a petrol sign. The forecourt goes in front of the
        // wall, where a station actually has it.
        // The forecourt used to stand 3.5 m out from the wall, which put its pumps on the
        // pavement and hung its canopy band over the road: at the السوق block it swallowed the
        // bus shelter whole, and its pink pumps read as a wall inside the stop. A street front
        // has a 3 m pavement, so the canopy is a shallow portico tight to the wall and the
        // painted facade behind it carries the forecourt.
        const fz = d / 2 + 0.55;
        const can = box(11, 0.42, 1.3, 0xf2e6ca);
        can.position.set(0, 4.5, fz);
        group.add(can);
        const band = box(11.1, 0.62, 0.3, 0xc94f6d);
        band.position.set(0, 5.0, fz + 0.66);
        group.add(band);
        [[-4.6, -0.45], [4.6, -0.45], [-4.6, 0.45], [4.6, 0.45]].forEach(([x, z]) => {
          const col = box(0.26, 4.3, 0.26, 0xe8d9b8);
          col.position.set(x, 2.15, fz + z);
          group.add(col);
        });
        [-2.2, 2.2].forEach((x) => {
          const pump = box(0.9, 1.7, 0.6, 0xd65c80);
          pump.position.set(x, 0.85, fz);
          group.add(pump);
          const head = box(1.1, 0.3, 0.78, 0xf2e6ca);
          head.position.set(x, 1.86, fz);
          group.add(head);
        });
        const totem = box(0.9, 4.2, 0.5, 0x2b1b3a);
        totem.position.set(-(w / 2 - 1.0), 2.1, fz + 0.6);
        group.add(totem);
        const totemFace = box(0.68, 1.5, 0.08, 0xe2b25f);
        totemFace.position.set(-(w / 2 - 1.0), 3.2, fz + 0.86);
        group.add(totemFace);
        break;
      }
      case 'garden': {
        // a wedding hall: a lit arch at the door, a carpet run up to it under a marquee, and
        // lanterns on the piers
        const gz = d / 2;
        const carpet = box(3.2, 0.06, 5.6, 0x8e2b3a);
        carpet.position.set(0, 0.05, gz + 3.0);
        group.add(carpet);
        [-1, 1].forEach((sx) => {
          const pier = box(0.9, 3.4, 0.9, 0xf0e3c6);
          pier.position.set(sx * 2.6, 1.7, gz + 1.0);
          group.add(pier);
          const lan = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), mat(0xffd98a, { emissive: 0xffb35c, emissiveIntensity: 1.1 }));
          lan.position.set(sx * 2.6, 3.7, gz + 1.0);
          group.add(lan);
        });
        const arch = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.16, 6, 18, Math.PI), mat(0xffd98a, { emissive: 0xffb35c, emissiveIntensity: 0.8 }));
        arch.position.set(0, 3.3, gz + 1.0);
        group.add(arch);
        const marq = box(8.0, 0.28, 4.6, 0xf6ecd8);
        marq.position.set(0, 4.4, gz + 2.6);
        group.add(marq);
        const band = box(8.1, 0.4, 0.3, 0xc94f6d);
        band.position.set(0, 4.15, gz + 4.85);
        group.add(band);
        [[-3.4, 0.6], [3.4, 0.6], [-3.4, 4.5], [3.4, 4.5]].forEach(([px, pz]) => {
          const post = box(0.2, 4.3, 0.2, 0xe8d9b8);
          post.position.set(px, 2.15, gz + pz);
          group.add(post);
        });
        break;
      }
      case 'generic': {
        if (cfg.style === 'rest') {
          // a rest house: a deep veranda on posts with a rail, and a table and chairs out on it
          const vz = d / 2 + 1.6;
          const roof = box(w * 0.86, 0.24, 3.4, 0xe8dcc0);
          roof.position.set(0, 3.4, vz);
          group.add(roof);
          const trim = box(w * 0.88, 0.16, 0.3, 0xb08a52);
          trim.position.set(0, 3.24, vz + 1.72);
          group.add(trim);
          [-1, 1].forEach((sx) => {
            const post = box(0.24, 3.3, 0.24, 0xf0e3c6);
            post.position.set(sx * (w * 0.4), 1.65, vz + 1.4);
            group.add(post);
            const rail = box(w * 0.3, 0.9, 0.12, 0xd9c9a6);
            rail.position.set(sx * (w * 0.24), 0.95, vz + 1.5);
            group.add(rail);
            const cap = box(w * 0.32, 0.1, 0.2, 0xe8d9b8);
            cap.position.set(sx * (w * 0.24), 1.42, vz + 1.5);
            group.add(cap);
          });
          const table = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 12), mat(0xf6ecd8));
          table.position.set(-1.6, 0.75, vz + 0.4);
          group.add(table);
          const tleg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.75, 8), mat(0x8a7a5c));
          tleg.position.set(-1.6, 0.37, vz + 0.4);
          group.add(tleg);
          [-1, 1].forEach((sx) => {
            const seat = box(0.5, 0.08, 0.5, 0xf6ecd8);
            seat.position.set(-1.6 + sx * 1.15, 0.45, vz + 0.4);
            group.add(seat);
            const back = box(0.5, 0.5, 0.08, 0xf6ecd8);
            back.position.set(-1.6 + sx * 1.15, 0.72, vz + 0.4 + sx * 0.2);
            group.add(back);
          });
        } else if (cfg.style === 'bday') {
          // a birthday place: a striped awning, bunting on a slack line, balloons at the door
          const bz = d / 2 + 1.0;
          const aw = Math.min(w - 1.2, 9);
          const awning = box(aw, 0.26, 2.4, 0xe8dcc0);
          awning.position.set(0, 3.5, bz + 0.5);
          group.add(awning);
          const stripes = 6;
          for (let i = 0; i < stripes; i++) {
            const st = box(aw / stripes, 0.3, 2.42, i % 2 ? 0xd65c80 : 0xf6ecd8);
            st.position.set(-aw / 2 + (aw / stripes) * (i + 0.5), 3.5, bz + 0.5);
            group.add(st);
          }
          for (let i = 0; i < 9; i++) {
            const flag = box(0.42, 0.42, 0.06, [0xd65c80, 0xffd98a, 0x6fa8d6][i % 3]);
            flag.position.set(-aw / 2 + 0.5 + i * ((aw - 1) / 8), 2.95 - Math.abs(i - 4) * 0.07, bz + 1.55);
            flag.rotation.z = Math.PI / 4;
            group.add(flag);
          }
          [[-3.2, 2.9, 0], [-2.3, 3.25, 1], [3.0, 3.0, 0], [3.8, 2.7, 1]].forEach(([bx, by, k], i) => {
            const b = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), mat([0xd65c80, 0xffd98a, 0x6fa8d6, 0xc98ad6][i % 4]));
            b.position.set(bx, by, bz + 1.1 + k * 0.25);
            group.add(b);
            const str = box(0.03, by - 1.9, 0.03, 0x8a7a5c);
            str.position.set(bx, (by + 1.9) / 2 - 0.15, bz + 1.1 + k * 0.25);
            group.add(str);
          });
        }
        break;
      }
      case 'tower': {
        const balc = (y, xs) => {
          xs.forEach((bx) => {
            const slab = box(2.6, 0.16, 1.1, 0xe8dcc0);
            slab.position.set(bx, y, d / 2 + 0.5);
            group.add(slab);
            const rail = box(2.6, 0.09, 0.12, 0x8a7a5c);
            rail.position.set(bx, y + 0.95, d / 2 + 1.0);
            group.add(rail);
            [-1.1, -0.35, 0.35, 1.1].forEach((ox) => {
              const bar = box(0.07, 0.95, 0.07, 0x8a7a5c);
              bar.position.set(bx + ox, y + 0.5, d / 2 + 1.0);
              group.add(bar);
            });
          });
        };
        if (cfg.style === 'dorm') {
          // a dormitory: an entrance porch with its name board, balcony rows above
          const pz = d / 2 + 0.9;
          [-1, 1].forEach((sx) => {
            const pier = box(0.8, 3.7, 1.0, 0xefe2c4);
            pier.position.set(sx * 2.4, 1.85, pz);
            group.add(pier);
          });
          const can = box(6.4, 0.34, 2.6, 0xf4e8cc);
          can.position.set(0, 3.85, pz + 0.2);
          group.add(can);
          const board = box(5.6, 0.9, 0.5, 0x2b1b3a);
          board.position.set(0, 4.6, pz + 0.1);
          group.add(board);
          const btrim = box(5.7, 0.09, 0.56, 0xe2b25f);
          btrim.position.set(0, 4.2, pz + 0.1);
          group.add(btrim);
          balc(6.6, [-3.4, 3.4]);
          balc(9.6, [-3.4, 3.4]);
          balc(12.6, [-3.4, 3.4]);
        } else {
          // flats: balconies all the way up, each with its own rail, and a canopy at the door
          const can = box(3.6, 0.22, 1.5, 0xf0e3c6);
          can.position.set(0, 2.95, d / 2 + 1.1);
          group.add(can);
          [4.4, 7.4, 10.4].forEach((y) => balc(y, [-2.6, 2.6]));
          [[-1.3, 6.1], [4.0, 9.1]].forEach(([ax, ay]) => {
            const ac = box(0.8, 0.55, 0.5, 0xd8d2c4);
            ac.position.set(ax, ay, d / 2 + 0.35);
            group.add(ac);
          });
        }
        break;
      }
      case 'mall': {
        // a mall says so with glass and a fascia band, not with an awning over a doorway
        const gw = Math.min(w - 1.4, 13);
        const gz = d / 2 + 0.06;
        const glass = box(gw, 3.6, 0.12, 0x1d2a33);
        glass.position.set(0, 2.3, gz);
        group.add(glass);
        const bays = Math.max(3, Math.round(gw / 1.4));
        for (let m = 1; m < bays; m++) {
          const mull = box(0.12, 3.6, 0.26, 0x3a2c1e);
          mull.position.set(-gw / 2 + (gw / bays) * m, 2.3, gz + 0.06);
          group.add(mull);
        }
        const transom = box(gw, 0.14, 0.26, 0x3a2c1e);
        transom.position.set(0, 3.3, gz + 0.06);
        group.add(transom);
        const riser = box(gw, 0.5, 0.3, 0xc2a87e);
        riser.position.set(0, 0.25, gz + 0.04);
        group.add(riser);
        // the fascia band, deep and standing proud, with the name across it
        const fascia = box(w * 0.94, 1.1, 0.4, 0x2b1b3a);
        fascia.position.set(0, 4.75, gz + 0.14);
        group.add(fascia);
        const trim = box(w * 0.94, 0.1, 0.3, 0xe2b25f);
        trim.position.set(0, 4.2, gz + 0.1);
        group.add(trim);
        // a flat canopy over the doors, carried on two columns out on the pavement
        const can = box(gw + 1.6, 0.24, 3.0, 0xf0e3c6);
        can.position.set(0, 4.0, d / 2 + 1.5);
        group.add(can);
        [-1, 1].forEach((sx) => {
          const col = box(0.26, 3.9, 0.26, 0xe8d9b8);
          col.position.set(sx * (gw / 2 + 0.3), 1.95, d / 2 + 2.6);
          group.add(col);
        });
        break;
      }
      case 'hall': {
        // the vault used to sit at 0.8h in the middle of the block, so from the pavement there
        // was no vault at all - just another painted wall. Raised onto the roof line it crowns
        // the frontage and is the first thing you see coming down the street.
        const vr = 5.2;
        const roof = new THREE.Mesh(new THREE.CylinderGeometry(vr, vr, w * 0.86, 18, 1, true, 0, Math.PI), mat(0xe8dcc0, { side: THREE.DoubleSide }));
        roof.rotation.z = Math.PI / 2;
        roof.position.set(0, h - 0.4, 0);
        group.add(roof);
        [-1, 1].forEach((s) => {
          const end = new THREE.Mesh(new THREE.CircleGeometry(vr, 18, 0, Math.PI), mat(0xe8dcc0));
          end.rotation.y = (s * Math.PI) / 2;
          end.position.set((s * w * 0.86) / 2, h - 0.4, 0);
          group.add(end);
        });
        if (cfg.style === 'airport') {
          // a terminal says so with the tower on the skyline behind the vault
          const tx = w * 0.34;
          const tz = -d * 0.2;
          const shaft = box(3.4, h + 7.6, 3.4, 0xe4d8c2);
          shaft.position.set(tx, (h + 7.6) / 2, tz);
          group.add(shaft);
          const collar = box(4.4, 0.5, 4.4, 0xd8c9ad);
          collar.position.set(tx, h + 7.6, tz);
          group.add(collar);
          const cab = box(5.4, 2.6, 5.4, 0x2f4a55);
          cab.position.set(tx, h + 9.2, tz);
          group.add(cab);
          const cabLip = box(6.0, 0.34, 6.0, 0xe8dcc0);
          cabLip.position.set(tx, h + 10.6, tz);
          group.add(cabLip);
          const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.2, 8), mat(0x8c8377));
          mast.position.set(tx, h + 12.4, tz);
          group.add(mast);
        } else {
          // a station says so with the clock over the doors and a canopy on iron columns
          const clockRim = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.34, 20), mat(0x2b1b3a));
          clockRim.rotation.x = Math.PI / 2;
          clockRim.position.set(0, h * 0.62, d / 2 + 0.16);
          group.add(clockRim);
          const face = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.12, 20), mat(0xf7f0dc));
          face.rotation.x = Math.PI / 2;
          face.position.set(0, h * 0.62, d / 2 + 0.34);
          group.add(face);
          const hand = box(0.1, 0.86, 0.08, 0x2b1b3a);
          hand.position.set(0, h * 0.62 + 0.3, d / 2 + 0.42);
          group.add(hand);
          const can = box(w * 0.72, 0.26, 3.4, 0xe8dcc0);
          can.position.set(0, 4.5, d / 2 + 1.5);
          group.add(can);
          [-1, 1].forEach((sx) => {
            const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 4.4, 10), mat(0x3a3a3f));
            col.position.set(sx * (w * 0.36 - 0.5), 2.2, d / 2 + 2.6);
            group.add(col);
          });
        }
        break;
      }
      default:
        break;
    }

    // nothing may stand in front of a painted front: the university had a blank box 0.4 m
    // outside its plate, and that wall was the whole stop. A thin slab sitting entirely on the
    // street side of the plate is deleted, not moved - the plate is the wall.
    {
      let plateZ = null;
      const slabs = [];
      group.traverse((o) => {
        if (!o.isMesh || !o.geometry) return;
        const g = o.geometry;
        const pp = g.parameters || {};
        if (g.type === 'PlaneGeometry' && o.material && o.material.map) {
          const z = o.position.z;
          plateZ = plateZ === null || Math.abs(z) > Math.abs(plateZ) ? z : plateZ;
        } else if (g.type === 'BoxGeometry' && pp.depth < 0.8 && pp.height > 2.5 && pp.width > 2.5) {
          slabs.push(o);
        }
      });
      if (plateZ !== null) {
        for (const b of slabs) {
          const half = b.geometry.parameters.depth / 2;
          const outside = plateZ > 0
            ? b.position.z - half >= plateZ - 0.02
            : b.position.z + half <= plateZ + 0.02;
          if (outside) b.visible = false;
        }
      }
    }

    // (palms and lamps are placed along the street itself, not per building)
    const entranceLocal = toWorld(0, d / 2 + 2.5);
    const entrance = { x: entranceLocal.x, z: entranceLocal.z };
    if (h > 0) doors.push({ x: entrance.x, z: entrance.z, gap: 3.6 });
    places.set(p.id, { place: p, center: { x: cx, z: cz }, entrance, group });
  }

  // ---------------------------------------------------------------- the streets
  // a road surface for every street, kerbs down both sides, a raised walk in front of every
  // facade. The north-south streets are laid between the east-west ones, so no two slabs share
  // a coplanar top face and the crossings do not flicker.
  function roadSlab(x0, x1, z0, z1) {
    const w = x1 - x0;
    const dd = z1 - z0;
    const tex = stoneTexture().clone();
    tex.needsUpdate = true;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(Math.max(1, w / 4), Math.max(1, dd / 4));
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.12, dd),
      new THREE.MeshStandardMaterial({ color: 0x9a9083, map: tex, roughness: 1 })
    );
    m.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2);
    m.receiveShadow = true;
    scene.add(m);
    walkables.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, h: 0.06 });
  }
  const KERB_LEN = 1.15;
  function kerbRun(ax, az, bx, bz) {
    const horiz = Math.abs(bx - ax) >= Math.abs(bz - az);
    const len = horiz ? Math.abs(bx - ax) : Math.abs(bz - az);
    if (len < 0.5) return;
    const sx = Math.min(ax, bx);
    const sz = Math.min(az, bz);
    const geos = [];
    for (let t = 0; t < len; t += KERB_LEN + 0.06) {
      const seg = Math.min(KERB_LEN, len - t);
      const g = horiz
        ? new THREE.BoxGeometry(seg, 0.2, 0.36)
        : new THREE.BoxGeometry(0.36, 0.2, seg);
      g.translate(horiz ? sx + t + seg / 2 : ax, 0.1, horiz ? az : sz + t + seg / 2);
      geos.push(g);
    }
    const line = new THREE.Mesh(mergeGeometries(geos, false), mat(0xc3b79a));
    line.receiveShadow = true;
    line.castShadow = true;
    scene.add(line);
  }

  for (const z of HZ) roadSlab(-EDGE_X, EDGE_X, z - ROAD_HALF, z + ROAD_HALF);
  for (const x of VX) {
    const stops = [-EDGE_Z, ...HZ.flatMap((h) => [h - ROAD_HALF, h + ROAD_HALF]), EDGE_Z];
    for (let i = 0; i < stops.length; i += 2) {
      const z0 = stops[i];
      const z1 = stops[i + 1];
      if (z1 - z0 > 1) roadSlab(x - ROAD_HALF, x + ROAD_HALF, z0, z1);
    }
  }
  // the inside of every block is a paved courtyard, not bare sand: a town block is a yard
  // ringed by buildings, and a yard of desert would read as a hole in the town
  for (let i = 0; i < HZ.length - 1; i++) {
    for (let j = 0; j < VX.length - 1; j++) {
      const x0 = VX[j] + ROAD_HALF + WALK;
      const x1 = VX[j + 1] - ROAD_HALF - WALK;
      const z0 = HZ[i] + ROAD_HALF + WALK;
      const z1 = HZ[i + 1] - ROAD_HALF - WALK;
      const tex = pavingTexture().clone();
      tex.needsUpdate = true;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set((x1 - x0) / 2.4, (z1 - z0) / 2.4);
      const yard = new THREE.Mesh(
        new THREE.BoxGeometry(x1 - x0, 0.115, z1 - z0),
        new THREE.MeshStandardMaterial({ color: 0xc9b48f, map: tex, roughness: 1 })
      );
      yard.position.set((x0 + x1) / 2, 0.0575, (z0 + z1) / 2);
      yard.receiveShadow = true;
      scene.add(yard);
      walkables.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, h: 0.115 });
    }
  }

  // ---------------------------------------------------------------- road paint
  // A street with no paint on it reads as a paved yard. Centre dashes, a gutter line down each
  // kerb and a zebra at every junction are what make a frame read as a town road, and they cost
  // two merged meshes for the whole map.
  {
    const MARK_Y = 0.066;
    const paintG = [];
    const gutterG = [];
    const flat = (arr, w, d, x, z) => {
      const g = new THREE.BoxGeometry(w, 0.012, d);
      g.translate(x, MARK_Y, z);
      arr.push(g);
    };
    const DASH = 2.2;
    const STEP = 4.6;
    // a run of gutter, split so it never draws a line across a junction mouth
    const gutterRun = (horizontal, at, from, to, cuts) => {
      const stops = [from, ...cuts.flatMap((c) => [c - ROAD_HALF, c + ROAD_HALF]), to];
      for (let i = 0; i < stops.length; i += 2) {
        const a = Math.max(from, stops[i]);
        const b = Math.min(to, stops[i + 1]);
        if (b - a < 0.4) continue;
        if (horizontal) flat(gutterG, b - a, 0.3, (a + b) / 2, at);
        else flat(gutterG, 0.3, b - a, at, (a + b) / 2);
      }
    };
    for (const z of HZ) {
      for (let x = -EDGE_X; x < EDGE_X; x += STEP) {
        if (VX.some((v) => Math.abs(v - x) < ROAD_HALF + 2.4)) continue;
        flat(paintG, DASH, 0.15, x + DASH / 2, z);
      }
      // gutter lines where the asphalt meets the kerb
      gutterRun(true, z - ROAD_HALF + 0.15, -EDGE_X, EDGE_X, VX);
      gutterRun(true, z + ROAD_HALF - 0.15, -EDGE_X, EDGE_X, VX);
    }
    for (const x of VX) {
      for (let z = -EDGE_Z; z < EDGE_Z; z += STEP) {
        if (HZ.some((h) => Math.abs(h - z) < ROAD_HALF + 2.4)) continue;
        flat(paintG, 0.15, DASH, x, z + DASH / 2);
      }
      gutterRun(false, x - ROAD_HALF + 0.15, -EDGE_Z, EDGE_Z, HZ);
      gutterRun(false, x + ROAD_HALF - 0.15, -EDGE_Z, EDGE_Z, HZ);
    }
    // zebra crossings, set back from each junction on all four approaches
    const BAR = 0.62;
    const GAP = 0.58;
    const SPAN = 3.4;
    for (const z of HZ) {
      for (const x of VX) {
        for (const sx of [-1, 1]) {
          const cx = x + sx * (ROAD_HALF + 2.6);
          for (let t = -ROAD_HALF + 0.5; t < ROAD_HALF - 0.4; t += BAR + GAP) {
            flat(paintG, SPAN, BAR, cx, z + t);
          }
        }
        for (const sz of [-1, 1]) {
          const cz = z + sz * (ROAD_HALF + 2.6);
          for (let t = -ROAD_HALF + 0.5; t < ROAD_HALF - 0.4; t += BAR + GAP) {
            flat(paintG, BAR, SPAN, x + t, cz);
          }
        }
      }
    }
    const paint = new THREE.Mesh(
      mergeGeometries(paintG, false),
      new THREE.MeshStandardMaterial({ color: 0xe4dac0, roughness: 0.95 })
    );
    paint.receiveShadow = true;
    scene.add(paint);
    const gutter = new THREE.Mesh(
      mergeGeometries(gutterG, false),
      new THREE.MeshStandardMaterial({ color: 0x736c60, roughness: 1 })
    );
    gutter.receiveShadow = true;
    scene.add(gutter);
  }

  // kerbs: a run down each side of each street, broken at every crossing
  for (const z of HZ) {
    const stops = [-EDGE_X, ...VX.flatMap((v) => [v - ROAD_HALF - 0.7, v + ROAD_HALF + 0.7]), EDGE_X];
    for (let i = 0; i < stops.length; i += 2) {
      const x0 = stops[i];
      const x1 = stops[i + 1];
      if (x1 - x0 < 1.5) continue;
      [-1, 1].forEach((side) => kerbRun(x0, z + side * (ROAD_HALF + 0.18), x1, z + side * (ROAD_HALF + 0.18)));
    }
  }
  for (const x of VX) {
    const stops = [-EDGE_Z, ...HZ.flatMap((h) => [h - ROAD_HALF - 0.7, h + ROAD_HALF + 0.7]), EDGE_Z];
    for (let i = 0; i < stops.length; i += 2) {
      const z0 = stops[i];
      const z1 = stops[i + 1];
      if (z1 - z0 < 1.5) continue;
      [-1, 1].forEach((side) => kerbRun(x + side * (ROAD_HALF + 0.18), z0, x + side * (ROAD_HALF + 0.18), z1));
    }
  }

  // ---------------------------------------------------------------- the pavement
  // The strip between the kerb and the shopfronts was bare ground: the road was tiled and the
  // walk he stands on every day was sand. A Cairo pavement is interlocking pavers laid to the
  // kerb, so every street gets one, in the same pavers as the courtyards, with the UVs baked so
  // a paver is the same size on every band and the whole town costs one draw call.
  {
    const PAVE_TOP = 0.15;
    const tex = pavingTexture().clone();
    tex.needsUpdate = true;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 1);
    const geos = [];
    const band = (x0, x1, z0, z1) => {
      const w = x1 - x0;
      const dd = z1 - z0;
      if (w < 0.5 || dd < 0.5) return;
      const g = new THREE.BoxGeometry(w, PAVE_TOP, dd);
      g.translate((x0 + x1) / 2, PAVE_TOP / 2, (z0 + z1) / 2);
      const uv = g.attributes.uv;
      const su = Math.max(1, w / 2.4);
      const sv = Math.max(1, dd / 2.4);
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
      uv.needsUpdate = true;
      geos.push(g);
      walkables.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, h: PAVE_TOP });
    };
    // east-west streets: a band down each side, broken where a north-south road crosses it
    for (const z of HZ) {
      const cuts = VX.flatMap((v) => [v - ROAD_HALF, v + ROAD_HALF]);
      const stops = [-EDGE_X, ...cuts, EDGE_X];
      for (let i = 0; i < stops.length; i += 2) {
        band(stops[i], stops[i + 1], z + ROAD_HALF, z + ROAD_HALF + WALK);
        band(stops[i], stops[i + 1], z - ROAD_HALF - WALK, z - ROAD_HALF);
      }
    }
    // north-south streets: between the east-west bands, so no two slabs share a top face
    for (const x of VX) {
      const stops = [-EDGE_Z, ...HZ.flatMap((h) => [h + ROAD_HALF + WALK, h - ROAD_HALF - WALK]).sort((a, b) => a - b), EDGE_Z];
      for (let i = 0; i < stops.length; i += 2) {
        band(x + ROAD_HALF, x + ROAD_HALF + WALK, stops[i], stops[i + 1]);
        band(x - ROAD_HALF - WALK, x - ROAD_HALF, stops[i], stops[i + 1]);
      }
    }
    const pave = new THREE.Mesh(
      mergeGeometries(geos, false),
      new THREE.MeshStandardMaterial({ color: 0xc2ac8a, map: tex, roughness: 1 })
    );
    pave.receiveShadow = true;
    scene.add(pave);
  }

  // ---------------------------------------------------------------- the ring and the radials
  // A ring road closing round the whole town, and radials branching off it into the districts so
  // he can drive a loop and then take a turning into the streets. Every arterial now runs out and
  // dies into the ring instead of stopping in the sand.
  const RAD_HALF = 3.8;
  {
    const arcTexBase = stoneTexture();
    const ringArc = (sx, sz) => {
      const start = sx === 1 ? (sz === 1 ? -Math.PI / 2 : 0) : (sz === 1 ? Math.PI : Math.PI / 2);
      const g = new THREE.RingGeometry(RING_R - ROAD_HALF, RING_R + ROAD_HALF, 20, 1, start, Math.PI / 2);
      g.rotateX(-Math.PI / 2);
      const tex = arcTexBase.clone();
      tex.needsUpdate = true;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(6, 2.4);
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x9a9083, map: tex, roughness: 1 }));
      m.position.set(sx * (RING_X - RING_R), 0, sz * (RING_Z - RING_R));
      m.receiveShadow = true;
      scene.add(m);
      const c = { x: sx * (RING_X - RING_R), z: sz * (RING_Z - RING_R) };
      walkables.push({ minX: c.x - RING_R - ROAD_HALF, maxX: c.x + RING_R + ROAD_HALF, minZ: c.z - RING_R - ROAD_HALF, maxZ: c.z + RING_R + ROAD_HALF, h: 0.06 });
    };
    // the four straight legs, stopping where each fillet begins
    roadSlab(-(RING_X - RING_R), RING_X - RING_R, -RING_Z - ROAD_HALF, -RING_Z + ROAD_HALF);
    roadSlab(-(RING_X - RING_R), RING_X - RING_R, RING_Z - ROAD_HALF, RING_Z + ROAD_HALF);
    roadSlab(-RING_X - ROAD_HALF, -RING_X + ROAD_HALF, -(RING_Z - RING_R), RING_Z - RING_R);
    roadSlab(RING_X - ROAD_HALF, RING_X + ROAD_HALF, -(RING_Z - RING_R), RING_Z - RING_R);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) ringArc(sx, sz);

    // kerbs round the outside and the inside of the ring
    const kIn = RING_X - RING_R + 0.6;
    const kOut = RING_X - RING_R - 0.6;
    [-1, 1].forEach((sz) => {
      kerbRun(-kIn, sz * (RING_Z - ROAD_HALF - 0.18), kIn, sz * (RING_Z - ROAD_HALF - 0.18));
      kerbRun(-kOut, sz * (RING_Z + ROAD_HALF + 0.18), kOut, sz * (RING_Z + ROAD_HALF + 0.18));
    });
    const kVIn = RING_Z - RING_R + 0.6;
    const kVOut = RING_Z - RING_R - 0.6;
    [-1, 1].forEach((sx) => {
      kerbRun(sx * (RING_X - ROAD_HALF - 0.18), -kVIn, sx * (RING_X - ROAD_HALF - 0.18), kVIn);
      kerbRun(sx * (RING_X + ROAD_HALF + 0.18), -kVOut, sx * (RING_X + ROAD_HALF + 0.18), kVOut);
    });

    // the radials: two off each side of the ring, running in to the outermost arterial
    const radials = [];
    for (const sx of [-1, 1]) {
      const a = sx * (VX[2] + ROAD_HALF);
      const b = sx * EDGE_X;
      for (const z of [-22, 22]) {
        radials.push([Math.min(a, b), Math.max(a, b), z - RAD_HALF, z + RAD_HALF]);
      }
    }
    for (const sz of [-1, 1]) {
      const a = sz * (HZ[2] + ROAD_HALF);
      const b = sz * EDGE_Z;
      for (const x of [-25, 25]) {
        radials.push([x - RAD_HALF, x + RAD_HALF, Math.min(a, b), Math.max(a, b)]);
      }
    }
    for (const r of radials) {
      roadSlab(r[0], r[1], r[2], r[3]);
      kerbRun(r[0], r[2] - 0.18, r[1], r[2] - 0.18);
      kerbRun(r[0], r[3] + 0.18, r[1], r[3] + 0.18);
    }

    // paint: a centre line down the ring and the radials, and a gutter line at every kerb
    const PG = [];
    const GG = [];
    const flatP = (arr, w, d, x, z) => {
      const g = new THREE.BoxGeometry(w, 0.012, d);
      g.translate(x, 0.066, z);
      arr.push(g);
    };
    const DASH = 2.4;
    const STEP = 5.0;
    for (let x = -(RING_X - RING_R); x < RING_X - RING_R; x += STEP) {
      const skip = VX.some((v) => Math.abs(v - x) < ROAD_HALF + 2.2);
      if (!skip) {
        flatP(PG, DASH, 0.15, x + DASH / 2, -RING_Z);
        flatP(PG, DASH, 0.15, x + DASH / 2, RING_Z);
      }
    }
    for (let z = -(RING_Z - RING_R); z < RING_Z - RING_R; z += STEP) {
      const skip = HZ.some((h) => Math.abs(h - z) < ROAD_HALF + 2.2);
      if (!skip) {
        flatP(PG, 0.15, DASH, -RING_X, z + DASH / 2);
        flatP(PG, 0.15, DASH, RING_X, z + DASH / 2);
      }
    }
    for (const r of radials) {
      const horiz = r[1] - r[0] > r[3] - r[2];
      if (horiz) {
        for (let x = r[0] + 1; x < r[1] - 1; x += STEP) flatP(PG, DASH, 0.15, x + DASH / 2, (r[2] + r[3]) / 2);
        flatP(GG, r[1] - r[0], 0.28, (r[0] + r[1]) / 2, r[2] + 0.14);
        flatP(GG, r[1] - r[0], 0.28, (r[0] + r[1]) / 2, r[3] - 0.14);
      } else {
        for (let z = r[2] + 1; z < r[3] - 1; z += STEP) flatP(PG, 0.15, DASH, (r[0] + r[1]) / 2, z + DASH / 2);
        flatP(GG, 0.28, r[3] - r[2], r[0] + 0.14, (r[2] + r[3]) / 2);
        flatP(GG, 0.28, r[3] - r[2], r[1] - 0.14, (r[2] + r[3]) / 2);
      }
    }
    const pm = new THREE.Mesh(mergeGeometries(PG, false), new THREE.MeshStandardMaterial({ color: 0xe4dac0, roughness: 0.95 }));
    pm.receiveShadow = true;
    scene.add(pm);
    const gm = new THREE.Mesh(mergeGeometries(GG, false), new THREE.MeshStandardMaterial({ color: 0x736c60, roughness: 1 }));
    gm.receiveShadow = true;
    scene.add(gm);
  }

  // ---------------------------------------------------------------- the tunnel
  // On the north leg of the ring, where the road runs out toward the pyramids, it dives under a
  // sandstone ridge. Both portals are built: piers, lintel, cornice, wing walls, a dark lining and
  // lamps inside, so you drive into a hole in the rock and come out the other side.
  {
    const TCX = 30;
    const TZ = -RING_Z;
    const TLEN = 46;
    const THW = ROAD_HALF;
    const TH = 5.4;
    const x0 = TCX - TLEN / 2;
    const x1 = TCX + TLEN / 2;
    const rockA = mat(0xd8c19b);
    const rockB = mat(0xc2a87e);
    const stoneP = mat(0xe4d0a8);
    const add = (geo, m) => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      return mesh;
    };
    // the ridge itself: three stepped masses, so the silhouette reads as rock and not a building
    const mouthHalf = THW + 0.45;
    add(new THREE.BoxGeometry(TLEN, 9, 30 - mouthHalf).translate((x0 + x1) / 2, 4.5, TZ - (30 + mouthHalf) / 2), rockA);
    add(new THREE.BoxGeometry(TLEN, 9, 30 - mouthHalf).translate((x0 + x1) / 2, 4.5, TZ + (30 + mouthHalf) / 2), rockA);
    add(new THREE.BoxGeometry(TLEN, 9 - TH, mouthHalf * 2).translate((x0 + x1) / 2, (9 + TH) / 2, TZ), rockA);
    add(new THREE.BoxGeometry(TLEN - 6, 5, 44).translate((x0 + x1) / 2, 11.5, TZ), rockA);
    add(new THREE.BoxGeometry(TLEN - 16, 3.5, 26).translate((x0 + x1) / 2, 15.75, TZ), rockB);
    for (let i = 0; i < 4; i += 1) {
      add(new THREE.BoxGeometry(TLEN - 4, 0.5, 45 - i * 3).translate((x0 + x1) / 2, 9.6 + i * 1.2, TZ), rockB);
    }
    // boulders at the shoulders, so the ends do not stop square
    [[-1, 24], [1, 24], [-1, -26], [1, -26], [-1, 14], [1, -14]].forEach(([sx, dz], i) => {
      const r = 3.2 + (i % 3) * 0.9;
      const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), i % 2 ? rockB : rockA);
      b.position.set((x0 + x1) / 2 + sx * (TLEN / 2 + 1.2), r * 0.55, TZ + dz);
      b.scale.set(1, 0.8, 1.1);
      b.castShadow = true;
      b.receiveShadow = true;
      scene.add(b);
    });
    // the portals
    [x0, x1].forEach((px, idx) => {
      const dir = idx === 0 ? -1 : 1;
      add(new THREE.BoxGeometry(2.2, 9.4, 3.4).translate(px, 4.7, TZ - THW - 1.7), stoneP);
      add(new THREE.BoxGeometry(2.2, 9.4, 3.4).translate(px, 4.7, TZ + THW + 1.7), stoneP);
      add(new THREE.BoxGeometry(2.2, 3.2, THW * 2 + 6.8).translate(px, TH + 1.6, TZ), stoneP);
      add(new THREE.BoxGeometry(2.8, 0.9, THW * 2 + 9.2).translate(px, TH + 3.65, TZ), rockB);
      add(new THREE.BoxGeometry(2.4, 0.62, THW * 2 + 6.2).translate(px, TH + 0.62, TZ), rockB);
      // wing walls running back into the ridge
      [-1, 1].forEach((sz) => {
        const w = new THREE.BoxGeometry(9, 7.4, 0.9);
        w.rotateY(sz * dir * 0.5);
        w.translate(px + dir * 3.6, 3.7, TZ + sz * (THW + 4.2));
        add(w, rockA);
      });
    });
    // the dark inside: side walls, a ceiling and a floor shadow band, unlit so it stays dark
    // dark enough to read as a bore, light enough that the walls and the ceiling have a shape
    // instead of being a black void with lamps floating in it
    const dark = new THREE.MeshBasicMaterial({ color: 0x2e2620, side: THREE.DoubleSide });
    const darkGeo = [
      new THREE.BoxGeometry(TLEN, TH, 0.4).translate((x0 + x1) / 2, TH / 2, TZ - THW - 0.2),
      new THREE.BoxGeometry(TLEN, TH, 0.4).translate((x0 + x1) / 2, TH / 2, TZ + THW + 0.2),
      new THREE.BoxGeometry(TLEN, 0.4, THW * 2 + 0.8).translate((x0 + x1) / 2, TH + 0.2, TZ),
    ];
    const inner = new THREE.Mesh(mergeGeometries(darkGeo, false), dark);
    scene.add(inner);
    // lamps down both walls, and a lit band on the road so the tunnel reads as used
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffb35c, emissiveIntensity: 1.3, roughness: 0.4 });
    const lampGeo = [];
    for (let x = x0 + 5; x < x1 - 3; x += 7.5) {
      [-1, 1].forEach((sz) => {
        lampGeo.push(new THREE.BoxGeometry(0.5, 0.16, 0.5).translate(x, TH - 0.9, TZ + sz * (THW - 0.1)));
      });
    }
    scene.add(new THREE.Mesh(mergeGeometries(lampGeo, false), lampMat));
    // the carriageway inside is out of the sun: without this the road stayed bright tan all the
    // way through and the bore read as a painted black wall over a sunlit street
    const shade = new THREE.Mesh(
      new THREE.BoxGeometry(TLEN - 2, 0.02, THW * 2),
      new THREE.MeshBasicMaterial({ color: 0x2a231c, transparent: true, opacity: 0.82 })
    );
    shade.position.set((x0 + x1) / 2, 0.075, TZ);
    scene.add(shade);
    // the rock is solid: he cannot walk into it from the sides, but the carriageway stays open
    addCollider((x0 + x1) / 2, TZ - (THW + 14), TLEN, 28, 0, 12);
    addCollider((x0 + x1) / 2, TZ + (THW + 14), TLEN, 28, 0, 12);
    addCollider((x0 + x1) / 2, TZ - (THW + 0.4), TLEN, 0.8, 0, TH);
    addCollider((x0 + x1) / 2, TZ + (THW + 0.4), TLEN, 0.8, 0, TH);
  }

  // a tiled window grid for the plain blocks that carry the street past the last place:
  // whichever face you see down the avenue now carries openings instead of bare plaster
  let farTex = null;
  function farFacadeTexture() {
    if (farTex) return farTex;
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#dcc7a6';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 220; i++) {
      g.fillStyle = 'rgba(' + (130 + Math.random() * 45 | 0) + ',' + (108 + Math.random() * 40 | 0) + ',' + (84 + Math.random() * 34 | 0) + ',0.09)';
      g.fillRect(Math.random() * 256, Math.random() * 256, 24 + Math.random() * 46, 16 + Math.random() * 34);
    }
    for (let r = 0; r < 3; r++) {
      for (let col = 0; col < 3; col++) {
        const x = 24 + col * 84;
        const y = 20 + r * 84;
        g.fillStyle = '#cdb691';
        g.fillRect(x - 7, y - 7, 62, 72);
        g.fillStyle = '#241d18';
        g.fillRect(x, y, 48, 58);
        g.fillStyle = 'rgba(255,206,150,0.20)';
        g.fillRect(x, y, 48, 18);
        g.fillStyle = '#b59a76';
        g.fillRect(x - 11, y + 58, 70, 8);
        if ((r + col) % 2 === 0) {
          g.fillStyle = '#6d5a45';
          g.fillRect(x + 48, y, 14, 58);
        }
      }
    }
    farTex = new THREE.CanvasTexture(c);
    farTex.wrapS = farTex.wrapT = THREE.RepeatWrapping;
    farTex.colorSpace = THREE.SRGBColorSpace;
    farTex.anisotropy = 4;
    return farTex;
  }

  // a texture shown n times across a face, cloned only once its image is in hand, and cached
  // so 60 dressed blocks share a handful of GPU textures. cloning before the image arrives
  // leaves an empty (black) map, which is what put black slabs in the far blocks.
  const texCache = new Map();
  function croppedFrom(tex, nx, ny, offY) {
    const key = tex.uuid + '|' + nx + '|' + ny + '|' + offY;
    let t = texCache.get(key);
    if (!t) {
      t = tex.clone();
      t.needsUpdate = true;
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      t.repeat.set(nx, ny);
      t.offset.set(0, offY);
      texCache.set(key, t);
    }
    return t;
  }
  // load each plate once, then hand the loaded texture to every block that wants it
  const plateLoads = new Map();
  function loadPlateOnce(url, fn) {
    let e = plateLoads.get(url);
    if (!e) {
      e = { done: false, subs: [], tex: null };
      plateLoads.set(url, e);
      loadPlate(url, (tx) => {
        e.tex = tx;
        e.done = true;
        e.subs.forEach((f) => f(tx));
        e.subs.length = 0;
      });
    }
    if (e.done) fn(e.tex);
    else e.subs.push(fn);
  }
  // only the places that have both a painted front and a painted storey tile can dress a
  // far block; the rest would leave its upper floors as a flat colour
  const PLATED = PLACES.filter((pl) => pl.facade && STOREY_TILE[pl.id]);

  // ---------------------------------------------------------------- the blocks fill in
  // Every metre of street frontage a named place does not take gets a plain Cairo block wearing
  // the same painted plates, so the streets are continuous walls and any corner you turn reads
  // as a town street rather than the back of a set.
  function fillerBlock(fcx, fcz, facing, bw, bd, seed) {
    const g = new THREE.Group();
    g.position.set(fcx, 0.12, fcz);
    g.rotation.y = facing;
    scene.add(g);
    const TONE_SKEW = [0xffffff, 0xf6ecdc, 0xeadcc6, 0xfdf4e6, 0xefe1cd, 0xf2e4d2];
    const tone = TONE_SKEW[((seed * 3) % TONE_SKEW.length + TONE_SKEW.length) % TONE_SKEW.length];
    const bh = 8 + ((seed * 5) % 9) + (seed % 4) * 2;
    const bandH = Math.min(PLATE_BAND_H, Math.max(2.6, bh - 2.2));
    const tileH = STOREY_FLOOR * STOREY_FLOORS_PER_TILE;
    const nUp = Math.max(1, Math.min(3, Math.round((bh - bandH) / tileH)));
    const upperH = nUp * tileH;
    const bhUse = bandH + upperH;
    const plateW = bandH * PLATE_ASPECT;
    const wallTone = mat(tone);
    const band = new THREE.Mesh(new THREE.BoxGeometry(bw, bandH, bd), wallTone);
    band.position.y = bandH / 2;
    band.castShadow = true;
    band.receiveShadow = true;
    g.add(band);
    if (upperH > 0.4) {
      const upper = new THREE.Mesh(new THREE.BoxGeometry(bw, upperH, bd), wallTone);
      upper.position.y = bandH + upperH / 2;
      upper.castShadow = true;
      upper.receiveShadow = true;
      g.add(upper);
    }

    // the fronts are built, not painted: a glazed shopfront with a frame and an awning at street
    // level, and a grid of recessed windows with stone surrounds, sills and shutters above, on
    // all four faces. Merged per colour, so a whole block still costs a couple of draw calls.
    const bins = new Map();
    const put = (geo, color) => {
      if (!bins.has(color)) bins.set(color, []);
      bins.get(color).push(geo);
    };
    const STONE = 0xe4d2ae;
    const STONE_D = 0xd8c49c;
    const GLASS = 0x2b3742;
    const SHUT = [0x3f6b58, 0x2f5d7a, 0x6d4b2f, 0x8a4a3a];
    const faceList = [
      { w: bw, nx: 0, nz: 1 },
      { w: bw, nx: 0, nz: -1 },
      { w: bd, nx: 1, nz: 0 },
      { w: bd, nx: -1, nz: 0 },
    ];
    faceList.forEach((f, fi) => {
      const half = f.w / 2;
      const nx = f.nx;
      const nz = f.nz;
      const at = (u, y, off) => [
        nx !== 0 ? nx * (bw / 2 + off) : u,
        y,
        nz !== 0 ? nz * (bd / 2 + off) : u,
      ];
      const bays = Math.max(1, Math.round(f.w / 3.4));
      const step = f.w / bays;
      for (let bi = 0; bi < bays; bi += 1) {
        const u = -half + step * (bi + 0.5);
        const sd2 = seed + fi * 7 + bi * 3;
        const gw = step - 0.8;
        // the shop window is a hole in the wall, cut back 0.3 m, with the jambs and the soffit
        // showing the wall's thickness - the same language as the named fronts
        const SREC = 0.3;
        const [gx, gy, gz] = at(u, 1.35, -SREC);
        const glassGeo = new THREE.BoxGeometry(nx !== 0 ? 0.1 : gw, 2.1, nz !== 0 ? 0.1 : gw);
        glassGeo.translate(gx, gy, gz);
        put(glassGeo, GLASS);
        [-1, 1].forEach((sd) => {
          const [jx, jy, jz] = at(u + sd * (gw / 2 + 0.07), 1.35, -SREC / 2);
          const j = new THREE.BoxGeometry(nx !== 0 ? SREC : 0.16, 2.34, nz !== 0 ? SREC : 0.16);
          j.translate(jx, jy, jz);
          put(j, STONE);
        });
        const [ox2, oy2, oz2] = at(u, 2.46, -SREC / 2);
        const soffit = new THREE.BoxGeometry(nx !== 0 ? SREC : gw + 0.32, 0.16, nz !== 0 ? SREC : gw + 0.32);
        soffit.translate(ox2, oy2, oz2);
        put(soffit, STONE);
        const [fx2, fy2, fz2] = at(u, 2.45, 0.05);
        const frameGeo = new THREE.BoxGeometry(nx !== 0 ? 0.2 : gw + 0.34, 0.24, nz !== 0 ? 0.2 : gw + 0.34);
        frameGeo.translate(fx2, fy2, fz2);
        put(frameGeo, 0x6b4526);
        if (sd2 % 2 === 0) {
          const [ax, ay, az] = at(u, 2.9, 0.55);
          const aw = new THREE.BoxGeometry(nx !== 0 ? 1.15 : gw + 0.5, 0.1, nz !== 0 ? 1.15 : gw + 0.5);
          aw.translate(ax, ay, az);
          put(aw, fi % 2 ? 0x9a5a4a : 0x3f6b58);
        }
        for (let y = 4.3; y + 1.0 < bhUse; y += 3.0) {
          const WREC = 0.22;
          const [wx, wy, wz] = at(u, y, -WREC);
          const rev = new THREE.BoxGeometry(nx !== 0 ? 0.1 : 1.05, 1.5, nz !== 0 ? 0.1 : 1.05);
          rev.translate(wx, wy, wz);
          put(rev, 0x1d1712);
          [-1, 1].forEach((sd) => {
            const [jx, jy, jz] = at(u + sd * 0.58, y, -WREC / 2);
            const j = new THREE.BoxGeometry(nx !== 0 ? WREC : 0.14, 1.56, nz !== 0 ? WREC : 0.14);
            j.translate(jx, jy, jz);
            put(j, STONE);
          });
          const [lx2, ly2, lz2] = at(u, y + 0.86, 0.1);
          const sur = new THREE.BoxGeometry(nx !== 0 ? 0.14 : 1.4, 0.16, nz !== 0 ? 0.14 : 1.4);
          sur.translate(lx2, ly2, lz2);
          put(sur, STONE);
          const [sx2, sy2, sz2] = at(u, y - 0.82, 0.12);
          const sil = new THREE.BoxGeometry(nx !== 0 ? 0.36 : 1.5, 0.12, nz !== 0 ? 0.36 : 1.5);
          sil.translate(sx2, sy2, sz2);
          put(sil, STONE_D);
          if ((sd2 + Math.round(y)) % 3 !== 0) {
            const col = SHUT[(sd2 + Math.round(y)) % SHUT.length];
            [-1, 1].forEach((sd) => {
              const [ux, uy, uz] = at(u + sd * 0.78, y, 0.08);
              const sh = new THREE.BoxGeometry(nx !== 0 ? 0.08 : 0.44, 1.46, nz !== 0 ? 0.08 : 0.44);
              sh.translate(ux, uy, uz);
              put(sh, col);
            });
          }
        }
      }
      const [cx2, cy2, cz2] = at(0, bhUse - 0.2, 0.07);
      const cor = new THREE.BoxGeometry(nx !== 0 ? 0.34 : f.w + 0.24, 0.3, nz !== 0 ? 0.34 : f.w + 0.24);
      cor.translate(cx2, cy2, cz2);
      put(cor, 0xf0e2c2);
    });
    for (const [color, geos] of bins) {
      const merged = mergeGeometries(geos, false);
      if (!merged) continue;
      const m = new THREE.Mesh(merged, mat(color));
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
    }

    // A board out over the pavement. Walking along a wall you see it edge-on and nothing on it
    // reads; a sign at right angles to the wall is what a street is actually read by, and it is
    // the one thing that carries from one end of a block to the other. Half the blocks get one,
    // each with its own shop name and colour, so no two stretches of pavement read alike.
    if (Math.abs(seed) % 2 === 0) {
      const SHOPS = ['بقالة', 'صيدلية', 'حلاق', 'كشري', 'عصير', 'فرن', 'مكوجي', 'مكتبة', 'جزار', 'سوبر ماركت'];
      const BG = ['#FFF6E2', '#F6E3C8', '#E8F0E6', '#F7E0E4', '#E6ECF6', '#FBF0D2'];
      const FG = ['#2B1B3A', '#3A2418', '#1E3A2B', '#3A1E2B', '#1E2B3A', '#3A2E1E'];
      const pick = Math.abs(seed * 3);
      const tex = signTexture(SHOPS[pick % SHOPS.length], {
        w: 256,
        h: 96,
        bg: BG[pick % BG.length],
        fg: FG[pick % FG.length],
      });
      const ux2 = (seed % 4 < 2 ? 1 : -1) * Math.max(0, bw / 2 - 1.8);
      const board = new THREE.Mesh(
        new THREE.PlaneGeometry(1.05, 0.62),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false })
      );
      board.position.set(ux2, 3.4, bd / 2 + 0.66);
      board.rotation.y = Math.PI / 2;
      g.add(board);
      const armG = new THREE.BoxGeometry(0.07, 0.07, 1.24);
      armG.translate(ux2, 3.76, bd / 2 + 0.62);
      const dropG = new THREE.BoxGeometry(0.05, 0.18, 0.05);
      dropG.translate(ux2, 3.6, bd / 2 + 1.2);
      g.add(new THREE.Mesh(mergeGeometries([armG, dropG], false), mat(0x3a3026)));
    }
    // the roof edge is a wall standing on the slab with a coping over it, so the top of the
    // building has thickness you can see from the street
    const parH = 0.5 + (seed % 3) * 0.12;
    const parMat = mat(0xcbb794);
    const capMat2 = mat(0xa8917a);
    [
      [bw + 0.2, 0.34, 0, (bd + 0.2) / 2 - 0.17],
      [bw + 0.2, 0.34, 0, -(bd + 0.2) / 2 + 0.17],
    ].forEach(([pw, pd, px2, pz2]) => {
      const wallSeg = box(pw, parH, pd, 0xcbb794);
      wallSeg.position.set(fcx + px2, bhUse + parH / 2, fcz + pz2);
      scene.add(wallSeg);
      const cop = box(pw + 0.24, 0.14, pd + 0.18, 0xa8917a);
      cop.position.set(fcx + px2, bhUse + parH + 0.07, fcz + pz2);
      scene.add(cop);
    });
    [-1, 1].forEach((sx) => {
      const wallSeg = box(0.34, parH, bd + 0.2, 0xcbb794);
      wallSeg.position.set(fcx + sx * ((bw + 0.2) / 2 - 0.17), bhUse + parH / 2, fcz);
      scene.add(wallSeg);
      const cop = box(0.52, 0.14, bd + 0.44, 0xa8917a);
      cop.position.set(fcx + sx * ((bw + 0.2) / 2 - 0.17), bhUse + parH + 0.07, fcz);
      scene.add(cop);
    });
    void parMat; void capMat2;
    addCollider(fcx, fcz, bw, bd);
  }

  // a filler block fills ground no building already occupies: the places' own footprints are
  // reserved, so a block can never stand in front of a painted front. The university had one
  // 0.56 m in front of its plate, and that blank wall was the whole stop.
  const placeBoxes = [...places.values()].map((v) =>
    new THREE.Box3().setFromObject(v.group).expandByScalar(0.7)
  );
  // and nothing may be built on the ring, on a radial or on the tunnel's ridge: those corridors
  // are reserved before the fillers are placed, so no house ends up standing in a road
  const roadReserve = (ax, bx, az, bz) =>
    placeBoxes.push(new THREE.Box3(new THREE.Vector3(ax, 0, az), new THREE.Vector3(bx, 14, bz)));
  roadReserve(-RING_X - 9, RING_X + 9, -RING_Z - 9, -RING_Z + 9);
  roadReserve(-RING_X - 9, RING_X + 9, RING_Z - 9, RING_Z + 9);
  roadReserve(-RING_X - 9, -RING_X + 9, -RING_Z - 9, RING_Z + 9);
  roadReserve(RING_X - 9, RING_X + 9, -RING_Z - 9, RING_Z + 9);
  roadReserve(6, 54, -RING_Z - 32, -RING_Z + 32);
  for (const sx of [-1, 1]) {
    for (const z of [-22, 22]) {
      roadReserve(Math.min(sx * (VX[2] + ROAD_HALF), sx * EDGE_X) - 3, Math.max(sx * (VX[2] + ROAD_HALF), sx * EDGE_X) + 3, z - RAD_HALF - 3, z + RAD_HALF + 3);
    }
  }
  for (const sz of [-1, 1]) {
    for (const x of [-25, 25]) {
      roadReserve(x - RAD_HALF - 3, x + RAD_HALF + 3, Math.min(sz * (HZ[2] + ROAD_HALF), sz * EDGE_Z) - 3, Math.max(sz * (HZ[2] + ROAD_HALF), sz * EDGE_Z) + 3);
    }
  }
  // the villa's plot is ground the player walks on: the wall, the pool and the house stand in
  // it, so no filler block may be planted between its gate and its house either
  {
    const vv = places.get('villa');
    if (vv) {
      placeBoxes.push(new THREE.Box3(
        new THREE.Vector3(Math.min(vv.entrance.x, vv.center.x) - 2.5, 0, Math.min(vv.entrance.z, vv.center.z) - 12),
        new THREE.Vector3(Math.max(vv.entrance.x, vv.center.x) + 2.5, 13, Math.max(vv.entrance.z, vv.center.z) + 12)
      ));
    }
  }
  // ---- the open plots are planted, not just grassed: palms, leafy trees, beds behind a low
  // hedge, a bench, the odd small garden with a path. Every plot's geometry lands in one bin per
  // colour and is merged once below, so all the planting on the map costs a handful of draw calls.
  const plantBins = new Map();
  const pg = (geo, color) => {
    if (!plantBins.has(color)) plantBins.set(color, []);
    plantBins.get(color).push(geo);
  };
  const pbox = (w, h, d, color, x, y, z, m) => {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(x, y, z);
    g.applyMatrix4(m);
    pg(g, color);
  };
  const pcyl = (rt, rb, h, seg, color, x, y, z, m) => {
    const g = new THREE.CylinderGeometry(rt, rb, h, seg);
    g.translate(x, y, z);
    g.applyMatrix4(m);
    pg(g, color);
  };
  const plotMat = (cx, cz, facing) =>
    new THREE.Matrix4().makeRotationY(facing).setPosition(cx, 0.13, cz);
  const plantPalm = (m, x, z, h, s) => {
    pcyl(0.17, 0.3, h, 6, 0x9a7550, x, h / 2, z, m);
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2 + s * 0.37;
      const f = new THREE.ConeGeometry(0.4, 2.4, 4);
      f.rotateZ(Math.PI * 0.42);
      f.rotateY(a);
      f.translate(x + Math.cos(a) * 0.85, h - 0.15, z + Math.sin(a) * 0.85);
      f.applyMatrix4(m);
      pg(f, 0x5f8a45);
    }
  };
  const plantTree = (m, x, z, h, s) => {
    pcyl(0.16, 0.26, h * 0.58, 6, 0x6b4f34, x, h * 0.29, z, m);
    const tone = [0x4f7a3a, 0x5c8a42, 0x466f34][((s % 3) + 3) % 3];
    const n = 2 + (((s % 2) + 2) % 2);
    for (let i = 0; i < n; i += 1) {
      const r = 1.1 + ((s + i) % 3) * 0.22;
      const b = new THREE.IcosahedronGeometry(r, 0);
      b.translate(x + (i === 1 ? 0.55 : 0) - (i === 2 ? 0.5 : 0), h * 0.62 + i * 0.5, z + (i === 2 ? 0.45 : 0));
      b.applyMatrix4(m);
      pg(b, tone);
    }
  };
  const plantBush = (m, x, z, s) => {
    const r = 0.34 + ((s % 3) + 3) % 3 * 0.1;
    const b = new THREE.IcosahedronGeometry(r, 0);
    b.translate(x, r * 0.8, z);
    b.applyMatrix4(m);
    pg(b, 0x54763a);
  };
  const plantBench = (m, x, z) => {
    pbox(1.7, 0.09, 0.44, 0x8a6a42, x, 0.46, z, m);
    pbox(1.7, 0.32, 0.08, 0x8a6a42, x, 0.66, z - 0.2, m);
    [-0.68, 0.68].forEach((o) => pbox(0.09, 0.46, 0.4, 0x3a3026, x + o, 0.23, z, m));
  };
  const plantPlot = (cx, cz, facing, len, dep, seed) => {
    const m = plotMat(cx, cz, facing);
    const hw = len / 2;
    const hd = dep / 2;
    // the plot is turf, so it never reads as bare ground
    pbox(len, 0.07, dep, 0x6f7c46, 0, 0.0, 0, m);
    const v = ((seed % 6) + 6) % 6;
    if (v === 0) {
      plantPalm(m, -hw * 0.55, -hd * 0.3, 5.0 + (seed % 3) * 0.5, seed);
      plantPalm(m, 0.1, -hd * 0.45, 4.6 + (seed % 2) * 0.6, seed + 1);
      plantPalm(m, hw * 0.6, -hd * 0.25, 5.4, seed + 2);
      plantBush(m, -hw * 0.2, hd * 0.5, seed);
      plantBush(m, hw * 0.25, hd * 0.55, seed + 1);
    } else if (v === 1) {
      pbox(len - 0.9, 0.55, 0.55, 0x4c6f3a, 0, 0.275, hd - 0.35, m);
      plantTree(m, -hw * 0.55, -hd * 0.35, 4.6, seed);
      plantBush(m, 0.2, -hd * 0.5, seed);
      plantBush(m, hw * 0.45, -hd * 0.3, seed + 1);
      plantBush(m, -hw * 0.15, -hd * 0.15, seed + 2);
    } else if (v === 2) {
      plantTree(m, -hw * 0.5, -hd * 0.3, 5.0, seed);
      plantTree(m, hw * 0.45, hd * 0.05, 4.2, seed + 1);
      plantBench(m, hw * 0.05, -hd * 0.55);
      plantBush(m, -hw * 0.85, hd * 0.45, seed);
      plantBush(m, hw * 0.8, hd * 0.5, seed + 1);
    } else if (v === 3) {
      // a small garden: a path in from the street, beds either side of it, one palm at the end
      pbox(1.1, 0.09, dep - 0.6, 0xc9b892, 0, 0.045, 0, m);
      pbox(len * 0.34, 0.26, dep - 1.1, 0x5a4632, -hw * 0.55, 0.13, 0, m);
      pbox(len * 0.34, 0.26, dep - 1.1, 0x5a4632, hw * 0.55, 0.13, 0, m);
      plantBush(m, -hw * 0.55, -hd * 0.5, seed);
      plantBush(m, -hw * 0.45, hd * 0.4, seed + 1);
      plantBush(m, hw * 0.6, -hd * 0.4, seed + 2);
      plantBush(m, hw * 0.45, hd * 0.45, seed + 3);
      plantPalm(m, hw * 0.55, -hd * 0.05, 4.8, seed);
    } else if (v === 4) {
      pbox(len - 0.6, 0.7, 0.5, 0x4c6f3a, 0, 0.35, -hd + 0.3, m);
      plantPalm(m, -hw * 0.5, hd * 0.2, 4.8, seed);
      plantPalm(m, hw * 0.5, hd * 0.25, 5.2, seed + 1);
      plantBush(m, 0, hd * 0.5, seed);
    } else {
      plantTree(m, 0, -hd * 0.35, 4.4, seed);
      plantBench(m, -hw * 0.55, hd * 0.35);
      for (let i = 0; i < 5; i += 1) {
        plantBush(m, -hw * 0.7 + (i % 3) * (hw * 0.6), -hd * 0.6 + Math.floor(i / 3) * (dep * 0.45), seed + i);
      }
    }
  };

  for (const f of frontages) {
    const [s0, s1] = f.span;
    const gaps = [];
    if (s0 - f.from > 9) gaps.push([f.from, s0 - GAP / 2]);
    if (f.to - s1 > 9) gaps.push([s1 + GAP / 2, f.to]);
    let seed = Math.round(f.street) + f.side * 7 + (f.kind === 'v' ? 3 : 0);
    for (const [a, bEnd] of gaps) {
      let t = a;
      while (bEnd - t > 7) {
        const bw = Math.min(8 + ((seed * 7) % 6), bEnd - t);
        const bd = 10 + ((seed * 3) % 5);
        const spot = onFrontage(f, t + bw / 2, bd);
        const q = Math.abs(Math.sin(spot.facing)) > 0.5;
        const fx = q ? bd : bw;
        const fz = q ? bw : bd;
        const foot = new THREE.Box3(
          new THREE.Vector3(spot.x - fx / 2, 0, spot.z - fz / 2),
          new THREE.Vector3(spot.x + fx / 2, 12, spot.z + fz / 2)
        );
        if (placeBoxes.some((pb) => pb.intersectsBox(foot))) {
          t += bw + GAP;
          seed += 1;
          continue;
        }
        fillerBlock(spot.x, spot.z, spot.facing, bw, bd, seed);
        // every second plot is left open and planted: the street gets breathing room and green
        // between the buildings he actually asked for, and the plainest repeats are the ones
        // that go. It is also a third fewer buildings to draw.
        const gapRun = GAP * 3.4;
        if (gapRun > 3.4 && t + bw + gapRun < bEnd) {
          const gp = onFrontage(f, t + bw + gapRun / 2, 3.4);
          plantPlot(gp.x, gp.z, gp.facing, gapRun + 2.2, 4.6, seed);
        }
        t += bw + gapRun;
        seed += 1;
      }
    }
  }

  // merge every planted plot: one mesh per colour for the whole map's greenery
  for (const [color, geos] of plantBins) {
    const merged = mergeGeometries(geos, false);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, mat(color));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // the fair: a walled plot with a real open gate, and the rides standing behind it where the
  // street can see them. There is no painting anywhere on this front.
  const rides = [];
  {
    const frontX = -58.2; // the gate line, at the back of the pavement
    const gateHalf = 4.4;
    const wallTex = plasterTexture().clone();
    wallTex.needsUpdate = true;
    wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;
    wallTex.repeat.set(3, 1);
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xd9c9a6, map: wallTex, roughness: 0.95 });
    const capMat = mat(0xc9b48c);
    const stone = 0xe0cda6;

    for (const side of [-1, 1]) {
      const z0 = side * gateHalf;
      const z1 = side * 19;
      const len = Math.abs(z1 - z0);
      const zc = (z0 + z1) / 2;
      const wall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.2, len), wallMat);
      wall.position.set(frontX, 1.1, zc);
      wall.castShadow = true;
      wall.receiveShadow = true;
      scene.add(wall);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.18, len + 0.2), capMat);
      cap.position.set(frontX, 2.29, zc);
      scene.add(cap);
      addCollider(frontX, zc, 0.7, len);
      for (let i = 0; i <= 3; i += 1) {
        const z = z0 + side * ((len * i) / 3);
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.66, 2.9, 0.66), wallMat);
        pil.position.set(frontX, 1.45, z);
        pil.castShadow = true;
        scene.add(pil);
        const pilCap = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.16, 0.82), capMat);
        pilCap.position.set(frontX, 2.95, z);
        scene.add(pilCap);
      }
    }

    // ---- the gate: two piers, a real opening between them you walk through, an arch and a sign
    for (const side of [-1, 1]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(1.0, 3.9, 1.0), wallMat);
      pier.position.set(frontX, 1.95, side * gateHalf);
      pier.castShadow = true;
      pier.receiveShadow = true;
      scene.add(pier);
      const pierCap = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.22, 1.24), capMat);
      pierCap.position.set(frontX, 4.0, side * gateHalf);
      scene.add(pierCap);
      addCollider(frontX, side * gateHalf, 1.0, 1.0);
    }
    // the arch springs from the piers: a stone ring over the opening, and a flat band on top of
    // it that the sign sits on. The opening itself is clear - nothing crosses it.
    const archRing = new THREE.Mesh(new THREE.TorusGeometry(gateHalf - 0.15, 0.3, 8, 28, Math.PI), mat(stone));
    archRing.rotation.y = Math.PI / 2;
    archRing.position.set(frontX, 3.2, 0);
    archRing.castShadow = true;
    scene.add(archRing);
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.42, gateHalf * 2 + 0.4), mat(stone));
    band.position.set(frontX, 3.55, 0);
    band.castShadow = true;
    scene.add(band);
    // the arch and its sign are a camera blocker: they sit above head height, so the player
    // walks under them, but the follow camera must not end up behind them
    addCollider(frontX, 0, 1.6, 9.2, 2.3, 5.2);
    const gateSign = signPanel('حديقة الملاهي', 3.9, 1.0, { bg: '#2B1B3A', fg: '#E2B25F', border: '#E2B25F' });
    gateSign.position.set(frontX + 0.4, 4.35, 0);
    gateSign.rotation.y = Math.PI / 2;
    scene.add(gateSign);
    const signBack = box(0.14, 1.2, 4.1, PALETTE.ink);
    signBack.position.set(frontX + 0.26, 4.35, 0);
    scene.add(signBack);
    [-1, 1].forEach((sz) => {
      const post = box(0.16, 1.4, 0.16, PALETTE.ink);
      post.position.set(frontX + 0.3, 3.9, sz * 1.8);
      scene.add(post);
    });

    // ---- the ground inside: lawn, a path from the gate, the rides behind it
    const lawn = new THREE.Mesh(
      new THREE.PlaneGeometry(15.4, 37.6),
      new THREE.MeshStandardMaterial({ color: 0x6f7c46, roughness: 1 })
    );
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.set(frontX - 7.9, 0.14, 0);
    lawn.receiveShadow = true;
    scene.add(lawn);
    const path = new THREE.Mesh(
      new THREE.PlaneGeometry(13.0, 5.4),
      new THREE.MeshStandardMaterial({ color: 0xd8c6a2, roughness: 1 })
    );
    path.rotation.x = -Math.PI / 2;
    path.position.set(frontX - 6.5, 0.15, 0);
    path.receiveShadow = true;
    scene.add(path);

    for (let i = 0; i < 9; i += 1) {
      const z = -16.6 + i * 4.15;
      if (Math.abs(z) < 5.4) continue;
      const pt = palm(5.0 + (i % 3) * 0.45);
      pt.position.set(frontX - 4.6 - (i % 3) * 3.2, 0.14, z);
      scene.add(pt);
      addCollider(frontX - 4.6 - (i % 3) * 3.2, z, 0.6, 0.6);
    }

    // the ferris wheel: a real wheel standing on the lawn, its rim above the wall so it reads
    // from the pavement, the way a fair reads from the street
    {
      const wx = -70.5;
      const wz = -10.5;
      const hubY = 6.6;
      const R = 5.0;
      const steel = mat(0xd3d8dd);
      const wheel = new THREE.Group();
      wheel.position.set(wx, hubY, wz);
      for (const sx of [-0.55, 0.55]) {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.11, 6, 44), steel);
        rim.rotation.y = Math.PI / 2;
        rim.position.x = sx;
        wheel.add(rim);
      }
      const spokeGeo = new THREE.BoxGeometry(0.08, R, 0.08);
      spokeGeo.translate(0, R / 2, 0);
      const gondolaColours = [0xd8556a, 0x2f7fb5, 0xe2a33c, 0x4f9b6a];
      const gondolas = [];
      for (let i = 0; i < 16; i += 1) {
        const a = (i * Math.PI * 2) / 16;
        for (const sx of [-0.55, 0.55]) {
          const spoke = new THREE.Mesh(spokeGeo, steel);
          spoke.rotation.x = a;
          spoke.position.x = sx;
          wheel.add(spoke);
        }
        const gy = Math.cos(a) * R;
        const gz = Math.sin(a) * R;
        const gond = box(0.8, 0.75, 0.62, gondolaColours[i % 4]);
        gond.position.set(0, gy - 0.55, gz);
        wheel.add(gond);
        gondolas.push(gond);
        const bar = box(0.9, 0.07, 0.07, steel);
        bar.position.set(0, gy - 0.15, gz);
        wheel.add(bar);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.5, 12), mat(0xb9bfc6));
      hub.rotation.z = Math.PI / 2;
      wheel.add(hub);
      scene.add(wheel);
      // the A-frame that carries it, planted on a concrete pad
      const pad = box(4.6, 0.2, 5.6, 0xbfb6a6);
      pad.position.set(wx, 0.2, wz);
      scene.add(pad);
      for (const sz of [-1.5, 1.5]) {
        for (const sx of [-1.4, 1.4]) {
          const leg = box(0.2, hubY + 0.4, 0.2, mat(0xb9bfc6));
          leg.position.set(wx + sx, (hubY + 0.4) / 2, wz + sz);
          leg.rotation.z = sx > 0 ? 0.16 : -0.16;
          leg.rotation.x = sz > 0 ? -0.1 : 0.1;
          scene.add(leg);
        }
      }
      addCollider(wx, wz, 4.4, 5.4);
      // the wheel turns now: it is one of the two rides a player can actually get on, so its
      // parts must stay out of the static merge or the whole thing would be welded in place
      wheel.traverse((o) => { o.userData.dynamic = true; });
      const RIDE_SPACING = (Math.PI * 2) / 16;
      rides.push({
        id: 'wheel',
        name: 'العجلة',
        board: new THREE.Vector3(wx + 3.6, 0, wz + 0.4),
        hub: new THREE.Vector3(wx, hubY, wz),
        group: wheel,
        gondolas,
        seat: gondolas[0],
        seatIndex: 0,
        seatY: 0.26,
        angle: Math.PI,
        speed: 0.42,
        camOffset: [4.4, 1.1, 0.9],
        spin: 0,
        active: false,
        stopping: false,
        arrived: false,
        prepare() {
          // the car he gets into is whichever one is at the bottom right now
          const k = Math.round((Math.PI - this.angle) / RIDE_SPACING);
          this.seatIndex = ((k % 16) + 16) % 16;
          this.seat = this.gondolas[this.seatIndex];
          const base = Math.PI - this.seatIndex * RIDE_SPACING;
          const turns = Math.ceil((this.angle - base + 0.6) / (Math.PI * 2));
          this.parkAngle = base + turns * Math.PI * 2;
          this.active = true;
          this.stopping = false;
          this.arrived = false;
        },
        tick(dt) {
          const want = this.active && !this.stopping ? 1 : 0;
          this.spin += (want - this.spin) * Math.min(1, dt * (want ? 1.4 : 2.4));
          if (this.spin < 0.004 && !this.active) this.spin = 0;
          let step = dt * this.speed * this.spin;
          if (this.stopping) {
            // getting off should not cost him a whole turn: the wheel runs on to the next car
            // at the bottom at a brisker pace and eases into it
            const left = this.parkAngle - this.angle;
            step = dt * (left > 0.8 ? 1.1 : 0.25 + left * 1.0);
            if (left <= step || left < 0.004) {
              this.angle = this.parkAngle;
              this.spin = 0;
              this.stopping = false;
              this.active = false;
              this.arrived = true;
              step = 0;
            }
          }
          this.angle += step;
          wheel.rotation.x = this.angle;
          for (const g of this.gondolas) g.rotation.x = -this.angle;
          wheel.updateMatrixWorld(true);
        },
        faceYaw(px, pz) {
          return Math.atan2(this.hub.x - px, this.hub.z - pz);
        },
      });
    }

    // the carousel: a round platform, a striped canopy, poles and horses, and it turns - the
    // whole fairground rotates about its own centre, so a player standing on the deck goes round
    // with it instead of watching it spin under his feet
    const carousel = new THREE.Group();
    const carouselSeat = new THREE.Object3D();
    {
      const cxr = -69.0;
      const czr = 1.5;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.1, 0.4, 24), mat(0xcdb894));
      base.position.set(cxr, 0.34, czr);
      base.receiveShadow = true;
      scene.add(base);
      carousel.position.set(cxr, 0, czr);
      scene.add(carousel);
      const deck = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.8, 0.12, 24), mat(0x8d5f4a));
      deck.position.set(0, 0.58, 0);
      carousel.add(deck);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 3.6, 10), mat(0xe2c88a));
      mast.position.set(0, 2.4, 0);
      carousel.add(mast);
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.6, 20), mat(0xc0443f));
      canopy.position.set(0, 4.5, 0);
      canopy.castShadow = true;
      carousel.add(canopy);
      const trim = new THREE.Mesh(new THREE.TorusGeometry(3.26, 0.1, 6, 24), mat(0xe2b25f));
      trim.rotation.x = Math.PI / 2;
      trim.position.set(0, 3.72, 0);
      carousel.add(trim);
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), mat(0xe2b25f));
      finial.position.set(0, 5.6, 0);
      carousel.add(finial);
      for (let i = 0; i < 8; i += 1) {
        const a = (i * Math.PI * 2) / 8;
        const px = Math.cos(a) * 2.35;
        const pz = Math.sin(a) * 2.35;
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.2, 8), mat(0xe2c88a));
        pole.position.set(px, 2.2, pz);
        carousel.add(pole);
        if (i % 2 === 0) {
          const horse = box(0.9, 0.62, 0.4, i % 4 === 0 ? 0xf1e6cf : 0x8d5f4a);
          horse.position.set(px, 1.45, pz);
          horse.rotation.y = -a;
          carousel.add(horse);
        }
      }
      // where a rider stands: on the deck, inside the poles, clear of the horses
      carouselSeat.position.set(1.75, 0.64, 0);
      carousel.add(carouselSeat);
      addCollider(cxr, czr, 6.2, 6.2);
      carousel.traverse((o) => { o.userData.dynamic = true; });
      rides.push({
        id: 'carousel',
        name: 'الكاروسيل',
        board: new THREE.Vector3(cxr + 3.9, 0, czr + 0.6),
        centre: new THREE.Vector3(cxr, 0, czr),
        group: carousel,
        seat: carouselSeat,
        seatY: 0.02,
        angle: 0,
        speed: 0.70,
        camOffset: [3.0, 1.9, 3.0],
        spin: 0,
        active: false,
        stopping: false,
        arrived: false,
        prepare() {
          this.active = true;
          this.stopping = false;
          this.arrived = false;
        },
        tick(dt) {
          const want = this.active && !this.stopping ? 1 : 0;
          this.spin += (want - this.spin) * Math.min(1, dt * (want ? 1.4 : 2.2));
          if (this.spin < 0.004 && !this.active) this.spin = 0;
          this.angle += dt * this.speed * this.spin;
          if (this.stopping && this.spin < 0.02) {
            this.spin = 0;
            this.stopping = false;
            this.active = false;
            this.arrived = true;
          }
          carousel.rotation.y = this.angle;
          carousel.updateMatrixWorld(true);
        },
        faceYaw(px, pz) {
          const phi = Math.atan2(pz - this.centre.z, px - this.centre.x);
          return Math.atan2(-Math.sin(phi), Math.cos(phi));
        },
      });
    }

    // a row of stalls along the lawn, striped canopies and a lit counter
    for (let i = 0; i < 4; i += 1) {
      const sz = 8.4 + i * 2.9;
      const sx = -61.4;
      const counter = box(1.3, 1.05, 2.4, 0x9a7350);
      counter.position.set(sx, 0.62, sz);
      scene.add(counter);
      const top = box(1.5, 0.1, 2.6, 0xe0cda6);
      top.position.set(sx, 1.18, sz);
      scene.add(top);
      for (const dz of [-1.15, 1.15]) {
        for (const dx of [-0.62, 0.62]) {
          const post = box(0.09, 2.5, 0.09, 0x6b4f31);
          post.position.set(sx + dx, 1.3, sz + dz);
          scene.add(post);
        }
      }
      for (let k = 0; k < 4; k += 1) {
        const stripe = box(1.5, 0.1, 0.65, k % 2 ? 0xf3e8cf : (i % 2 ? 0x2f7fb5 : 0xc0443f));
        stripe.position.set(sx, 2.62, sz - 0.97 + k * 0.65);
        scene.add(stripe);
      }
      const lamp = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 8, 6),
        mat(0xffd9a0, { emissive: 0xffb35c, emissiveIntensity: 1.1 })
      );
      lamp.position.set(sx + 0.6, 2.3, sz);
      scene.add(lamp);
      addCollider(sx, sz, 1.6, 2.7);
    }

    // string lights from the gate to the wheel: the fair's glow from the street
    {
      const bulbMat = mat(0xffd9a0, { emissive: 0xffb35c, emissiveIntensity: 1.2 });
      const poleA = [-60.6, -7.4];
      const poleB = [-60.6, 7.4];
      [poleA, poleB].forEach(([px, pz]) => {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 5.0, 8), mat(0x6b4f31));
        p.position.set(px, 2.5, pz);
        scene.add(p);
        addCollider(px, pz, 0.4, 0.4);
      });
      for (let i = 0; i <= 22; i += 1) {
        const t = i / 22;
        const z = poleA[1] + (poleB[1] - poleA[1]) * t;
        const sag = Math.sin(Math.PI * t) * 0.7;
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.085, 6, 5), bulbMat);
        b.position.set(-60.6, 4.9 - sag, z);
        scene.add(b);
      }
    }
  }

  // ---------------------------------------------------------------- street life
  const WOOD = 0x8a6a44;
  const WOOD_D = 0x6b4f31;
  const benchSpots = [];
  const cartSpots = [];

  function crate(x, z, size = 0.62, ry = 0) {
    const g = new THREE.Group();
    const b = box(size, size, size, WOOD);
    b.position.y = size / 2;
    g.add(b);
    [-1, 1].forEach((sx) => {
      const slat = box(size * 0.08, size * 0.9, size * 1.02, WOOD_D);
      slat.position.set(sx * size * 0.32, size / 2, 0);
      g.add(slat);
    });
    const lid = box(size * 1.02, size * 0.08, size * 1.02, WOOD_D);
    lid.position.y = size * 0.96;
    g.add(lid);
    g.position.set(x, 0.12, z);
    g.rotation.y = ry;
    scene.add(g);
    addCollider(x, z, size, size);
    return g;
  }

  function bench(x, z, ry) {
    const g = new THREE.Group();
    const seat = box(1.7, 0.09, 0.46, WOOD);
    seat.position.y = 0.45;
    g.add(seat);
    const back = box(1.7, 0.42, 0.08, WOOD);
    back.position.set(0, 0.72, -0.19);
    g.add(back);
    [-0.72, 0.72].forEach((lx) => {
      const leg = box(0.1, 0.45, 0.42, WOOD_D);
      leg.position.set(lx, 0.22, 0);
      g.add(leg);
    });
    g.position.set(x, 0.12, z);
    g.rotation.y = ry;
    scene.add(g);
    addCollider(x, z, 1.7, 0.6);
    benchSpots.push({ x, z, ry });
    return g;
  }

  function cart(x, z, ry) {
    const g = new THREE.Group();
    const bed = box(2.0, 0.16, 1.1, WOOD);
    bed.position.y = 0.78;
    g.add(bed);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
      const rail = box(0.08, 0.34, 0.08, WOOD_D);
      rail.position.set(sx * 0.92, 0.98, sz * 0.48);
      g.add(rail);
    });
    [-0.72, 0.72].forEach((wx) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 14), mat(0x4a3524));
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.42, 0.6);
      g.add(wheel);
    });
    const handle = box(0.08, 0.08, 1.5, WOOD_D);
    handle.position.set(0, 0.62, -1.2);
    handle.rotation.x = -0.16;
    g.add(handle);
    [[-0.4, 0], [0.15, 0.1], [0.6, -0.05]].forEach(([sx, sz], i) => {
      const sack = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), mat(i % 2 ? 0xc9a878 : 0xd8c39a));
      sack.scale.set(1, 0.8, 0.9);
      sack.position.set(sx, 0.98, sz);
      g.add(sack);
    });
    g.position.set(x, 0.12, z);
    g.rotation.y = ry;
    scene.add(g);
    addCollider(x, z, 2.0, 1.2);
    cartSpots.push({ x, z, ry });
    return g;
  }

  function streetTree(x, z, height = 4.4) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, height * 0.55, 8), mat(0x7a5a3a));
    trunk.position.y = height * 0.28;
    g.add(trunk);
    const leafMat = mat(0x5c7f42, { roughness: 1 });
    [[0, 0.80, 0, 0.78], [-0.45, 0.72, 0.2, 0.58], [0.45, 0.74, -0.15, 0.62], [0.1, 0.92, 0.1, 0.5]].forEach(([lx, ly, lz, sc]) => {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(1.0 * sc, 10, 8), leafMat);
      leaf.position.set(lx, height * ly, lz);
      leaf.scale.set(1.1, 0.9, 1.1);
      g.add(leaf);
    });
    g.position.set(x, 0.12, z);
    scene.add(g);
    addCollider(x, z, 0.5, 0.5);
    return g;
  }

  // lamps and palms belong to the street, not to each building: one lamp every 14 m on each side
  // of every street, palms between them, and none of them standing in a doorway
  const clearOfDoors = (x, z, gap = 3.0) =>
    !doors.some((d) => Math.abs(d.x - x) < (d.gap || gap) && Math.abs(d.z - z) < (d.gap || gap));

  const lampPools = [];
  const lampGlasses = [];
  function addLamp(x, z) {
    if (!clearOfDoors(x, z)) return;
    const lp = lampPost();
    lp.position.set(x, 0.12, z);
    scene.add(lp);
    addCollider(x, z, 0.5, 0.5);
    lp.traverse((o) => {
      if (o.name === 'lamppool') lampPools.push(o);
      if (o.name === 'lampglass') lampGlasses.push(o);
    });
  }
  function addPalm(x, z, height = 5.2) {
    if (!clearOfDoors(x, z)) return;
    const pt = palm(height);
    pt.position.set(x, 0.12, z);
    scene.add(pt);
    addCollider(x, z, 0.6, 0.6);
  }
  const lampStep = 14;
  for (const z of HZ) {
    for (let x = -EDGE_X + 8; x < EDGE_X - 8; x += lampStep) {
      if (VX.some((v) => Math.abs(v - x) < ROAD_HALF + 3)) continue;
      [-1, 1].forEach((side) => addLamp(x + (side > 0 ? 0 : lampStep / 2), z + side * (ROAD_HALF + 0.75)));
    }
    for (let x = -EDGE_X + 19; x < EDGE_X - 12; x += 27) {
      if (VX.some((v) => Math.abs(v - x) < ROAD_HALF + 4)) continue;
      [-1, 1].forEach((side) => addPalm(x + (side > 0 ? 9 : 0), z + side * (ROAD_HALF + 0.9)));
    }
  }
  for (const x of VX) {
    for (let z = -EDGE_Z + 8; z < EDGE_Z - 8; z += lampStep) {
      if (HZ.some((h) => Math.abs(h - z) < ROAD_HALF + 3)) continue;
      [-1, 1].forEach((side) => addLamp(x + side * (ROAD_HALF + 0.75), z + (side > 0 ? 0 : lampStep / 2)));
    }
    for (let z = -EDGE_Z + 21; z < EDGE_Z - 14; z += 31) {
      if (HZ.some((h) => Math.abs(h - z) < ROAD_HALF + 4)) continue;
      [-1, 1].forEach((side) => addPalm(x + side * (ROAD_HALF + 0.9), z + (side > 0 ? 10 : 0)));
    }
  }

  // a scatter of things at human scale along every pavement, not only the two middle streets:
  // every street gets the same mix of crates, benches, handcarts and street trees, seeded so it
  // is the same town every load
  const KINDS = ['crate', 'bench', 'cart', 'tree'];
  let pseed = 7;
  const prnd = () => {
    pseed = (pseed * 1103515245 + 12345) & 0x7fffffff;
    return pseed / 0x7fffffff;
  };
  const putProp = (kind, x, z, ry, extra) => {
    if (!clearOfDoors(x, z, 2.2)) return;
    if (kind === 'crate') crate(x, z, 0.6, extra);
    else if (kind === 'bench') bench(x, z, ry);
    else if (kind === 'cart') cart(x, z, ry);
    else streetTree(x, z, extra);
  };
  for (const z of HZ) {
    for (let x = -EDGE_X + 14; x < EDGE_X - 14; x += 13) {
      if (VX.some((v) => Math.abs(v - x) < ROAD_HALF + 4)) continue;
      for (const side of [-1, 1]) {
        if (prnd() > 0.6) continue;
        const px = x + (side > 0 ? 0 : 6.5) + (prnd() - 0.5) * 4;
        const pz = z + side * (ROAD_HALF + 1.0);
        putProp(KINDS[Math.floor(prnd() * KINDS.length)], px, pz, side > 0 ? Math.PI : 0, 4.2 + prnd() * 1.2);
      }
    }
  }
  for (const x of VX) {
    for (let z = -EDGE_Z + 14; z < EDGE_Z - 14; z += 13) {
      if (HZ.some((h) => Math.abs(h - z) < ROAD_HALF + 4)) continue;
      for (const side of [-1, 1]) {
        if (prnd() > 0.6) continue;
        const pz = z + (side > 0 ? 0 : 6.5) + (prnd() - 0.5) * 4;
        const px = x + side * (ROAD_HALF + 1.0);
        putProp(KINDS[Math.floor(prnd() * KINDS.length)], px, pz, side > 0 ? -Math.PI / 2 : Math.PI / 2, 4.2 + prnd() * 1.2);
      }
    }
  }


  // A pavement in Cairo is never empty: a bin by every other door, and outside the cafes a
  // parasol over a small round table with two chairs. These are the things he walks past at
  // shoulder height, so they matter more to the street than another facade does.
  function streetBin(x, z) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.23, 0.78, 12), mat(0x3f5c49));
    body.position.y = 0.39;
    g.add(body);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.08, 12), mat(0x2b3f32));
    rim.position.y = 0.80;
    g.add(rim);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.24, 0.06, 12), mat(0x2b3f32));
    foot.position.y = 0.03;
    g.add(foot);
    g.position.set(x, 0.15, z);
    scene.add(g);
    addCollider(x, z, 0.6, 0.6);
  }

  const CAFE_CLOTH = [0xe4d3ae, 0xb4483f, 0x3f6b6b, 0xc98b3f, 0xd9d2c2];
  function cafeSet(x, z, ry, cloth) {
    const g = new THREE.Group();
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.06, 14), mat(0xf2e8d4));
    top.position.y = 0.74;
    g.add(top);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.72, 8), mat(0x8a7f6a));
    stem.position.y = 0.36;
    g.add(stem);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.30, 0.05, 12), mat(0x6f6555));
    base.position.y = 0.03;
    g.add(base);
    [-1, 1].forEach((sx) => {
      const cx = sx * 0.78;
      const seat = box(0.42, 0.05, 0.42, 0x9c7a52);
      seat.position.set(cx, 0.45, 0);
      g.add(seat);
      const back = box(0.06, 0.46, 0.42, 0x8a6a44);
      back.position.set(cx + sx * 0.19, 0.67, 0);
      g.add(back);
      [-1, 1].forEach((sz) => {
        const leg = box(0.05, 0.45, 0.05, 0x6b4f31);
        leg.position.set(cx, 0.22, sz * 0.17);
        g.add(leg);
      });
    });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.35, 8), mat(0x7d7466));
    pole.position.y = 1.17;
    g.add(pole);
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.62, 0.34, 4), mat(cloth, { roughness: 1, flatShading: true }));
    canopy.rotation.y = Math.PI / 4;
    canopy.position.y = 2.26;
    g.add(canopy);
    const trim = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.05, 4), mat(cloth, { roughness: 1 }));
    trim.rotation.y = Math.PI / 4;
    trim.position.y = 2.08;
    g.add(trim);
    g.position.set(x, 0.15, z);
    g.rotation.y = ry;
    scene.add(g);
    addCollider(x, z, 2.0, 1.2);
  }

  {
    let dseed = 31;
    const drnd = () => { dseed = (dseed * 1103515245 + 12345) & 0x7fffffff; return dseed / 0x7fffffff; };
    for (const dr of doors) {
      if (drnd() > 0.55) continue;
      const along = (drnd() > 0.5 ? 1 : -1) * (1.7 + drnd() * 0.6);
      const nearH = HZ.reduce((a, h) => (Math.abs(h - dr.z) < Math.abs(a - dr.z) ? h : a), HZ[0]);
      const alongX = Math.abs(dr.z - nearH) < 9;
      const bx = alongX ? dr.x + along : dr.x + (drnd() > 0.5 ? 0.9 : -0.9);
      const bz = alongX ? dr.z + (dr.z > 0 ? 0.9 : -0.9) : dr.z + along;
      streetBin(bx, bz);
    }
  }

  {
    let cseed = 91;
    const crnd = () => { cseed = (cseed * 1103515245 + 12345) & 0x7fffffff; return cseed / 0x7fffffff; };
    for (const z of HZ) {
      for (let x = -EDGE_X + 12; x < EDGE_X - 12; x += 9) {
        if (VX.some((v) => Math.abs(v - x) < ROAD_HALF + 5)) continue;
        for (const side of [-1, 1]) {
          if (crnd() > 0.4) continue;
          const cx = x + (crnd() - 0.5) * 3;
          const cz = z + side * (ROAD_HALF + 2.1);
          if (!clearOfDoors(cx, cz, 2.4)) continue;
          cafeSet(cx, cz, side > 0 ? 0 : Math.PI, CAFE_CLOTH[Math.floor(crnd() * CAFE_CLOTH.length)]);
        }
      }
    }
  }


  // Two bus stops on the main street, so a ride goes somewhere: a shelter with a bench under it
  // and a sign on a pole at each. The bus itself lives with the crowd, because it moves; the
  // stops are furniture and merge away.
  const shelter = (x, z, stopName) => {
    const g = new THREE.Group();
    // two posts and a flat roof, open to the street
    [-1, 1].forEach((sx) => {
      const post = box(0.12, 2.35, 0.12, 0x3f4a52);
      post.position.set(sx * 1.5, 1.17, 0.55);
      g.add(post);
    });
    const roof = box(3.4, 0.12, 1.7, 0x3f4a52);
    roof.position.set(0, 2.4, 0);
    g.add(roof);
    // a pale soffit under the roof: from the pavement the inside of a shelter is most of what
    // you see, and a dark slab over your head reads as a hole rather than a roof
    const soffit = box(3.2, 0.05, 1.52, 0xe7ddc8);
    soffit.position.set(0, 2.33, 0);
    g.add(soffit);
    // the kerb-side fascia carrying the stop name, so you know which stop you are standing at
    const fascia = box(3.4, 0.34, 0.07, 0x2f6f9a);
    fascia.position.set(0, 2.24, 0.83);
    g.add(fascia);
    const namePlate = new THREE.Mesh(
      new THREE.PlaneGeometry(2.3, 0.26),
      new THREE.MeshBasicMaterial({
        map: signTexture(stopName, { w: 256, h: 64, bg: '#2f6f9a', fg: '#f7efdd', border: '#f7efdd' }),
        toneMapped: false,
      })
    );
    namePlate.position.set(0, 2.24, 0.868);
    g.add(namePlate);
    // a floor slab, so the shelter has a defined edge instead of the pavement running through it
    const floor = box(3.3, 0.06, 1.6, 0xd9cfbb);
    floor.position.set(0, 0.03, -0.02);
    g.add(floor);
    const back = box(3.4, 1.9, 0.09, 0x6b7a86);
    back.position.set(0, 1.35, -0.72);
    g.add(back);
    // the far end is glazed in, which is what stops a shelter reading as a roof on two sticks
    const end = box(0.08, 1.9, 1.42, 0x8fa0ad);
    end.position.set(-1.66, 1.35, -0.02);
    g.add(end);
    // the ad panel on the back wall, and a bench along it
    const ad = box(1.5, 1.0, 0.05, 0xe8d9b6);
    ad.position.set(0.6, 1.5, -0.66);
    g.add(ad);
    const poster = new THREE.Mesh(
      new THREE.PlaneGeometry(1.34, 0.86),
      new THREE.MeshBasicMaterial({
        map: signTexture('عصير قصب - طازة كل يوم', { w: 256, h: 160, bg: '#F6E7C4', fg: '#3f6b34', border: '#c9a24a' }),
        toneMapped: false,
      })
    );
    poster.position.set(0.6, 1.5, -0.63);
    g.add(poster);
    // the timetable board beside it, because a stop with no times on it is a bench under a roof
    const board = box(1.0, 0.6, 0.05, 0x2b1b3a);
    board.position.set(-0.85, 1.6, -0.66);
    g.add(board);
    const times = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.5),
      new THREE.MeshBasicMaterial({
        map: signTexture('كل ١٠ دقايق', { w: 256, h: 128, bg: '#2b1b3a', fg: '#f7efdd', border: '#e2b25f' }),
        toneMapped: false,
      })
    );
    times.position.set(-0.85, 1.6, -0.63);
    g.add(times);
    const seat = box(2.2, 0.09, 0.42, 0x8a6a44);
    seat.position.set(-0.4, 0.52, -0.42);
    g.add(seat);
    const rest = box(2.2, 0.42, 0.07, 0x8a6a44);
    rest.position.set(-0.4, 0.78, -0.64);
    g.add(rest);
    [-1.2, 0.4].forEach((lx) => {
      const leg = box(0.1, 0.5, 0.36, 0x6b4f31);
      leg.position.set(lx, 0.26, -0.42);
      g.add(leg);
    });
    // a bin at the near end, where the bin actually ends up
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.16, 0.6, 10), mat(0x3d5c46));
    bin.position.set(1.32, 0.3, -0.3);
    g.add(bin);
    // the sign on its pole, at the kerb end
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), mat(0x8a8f94));
    pole.position.set(1.95, 1.3, 0.5);
    g.add(pole);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 16), mat(0x2f6f9a));
    disc.rotation.x = Math.PI / 2;
    disc.position.set(1.95, 2.45, 0.5);
    g.add(disc);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 16), mat(0xe8d9b6));
    band.rotation.x = Math.PI / 2;
    band.position.set(1.95, 2.45, 0.5);
    g.add(band);
    g.position.set(x, 0.15, z);
    g.rotation.y = Math.PI; // open side faces the kerb
    scene.add(g);
    addCollider(x, z + 0.5, 3.2, 0.9);
    // the glazed end is a wall you cannot walk through, at either stop
    addCollider(x + 1.66, z + 0.02, 0.2, 1.5);
    addCollider(x - 1.66, z + 0.02, 0.2, 1.5);
  };

  // the shelter sits half a metre nearer the kerb than it used to: the block behind it builds a
  // shallow forecourt 0.55 m off its wall, and at +1.9 the shelter's back wall and the forecourt
  // pumps stood in the same place, which read as a pink slab inside the stop.
  const stopZ = HZ[1] + ROAD_HALF + 1.4;
  const laneZ = HZ[1] + ROAD_HALF - 1.25;
  const busStops = [
    { x: -14, z: stopZ, laneZ, name: 'الجامعة' },
    { x: 22, z: stopZ, laneZ, name: 'السوق' },
  ];
  busStops.forEach((st) => shelter(st.x, st.z, st.name));
  const busStop = busStops[0];

  // parked cars are parked (they read as green boxes at phone distance); they come
  // back when they are modelled properly

  // The height the player stands at. A surface only counts if he can step onto it from where he
  // already is: without that, a ramp or a roof deck passing over the courtyard lifted anyone who
  // walked under it, which is what put the player on the villa roof when he went in the front door.
  const heightAt = (x, z, fromY) => {
    let best = null;
    let floor = 0;
    for (const wkl of walkables) {
      if (x > wkl.minX && x < wkl.maxX && z > wkl.minZ && z < wkl.maxZ) {
        let y = wkl.h;
        if (wkl.ramp) {
          const r = wkl.ramp;
          const t = r.axis === 'z'
            ? (z - wkl.minZ) / (wkl.maxZ - wkl.minZ)
            : (x - wkl.minX) / (wkl.maxX - wkl.minX);
          y = r.y0 + (r.y1 - r.y0) * Math.min(1, Math.max(0, t));
        }
        if (fromY === undefined) {
          if (best === null || y > best) best = y;
        } else {
          if (y <= fromY + 0.55 && (best === null || y > best)) best = y;
          if (y <= fromY + 0.06) floor = Math.max(floor, y);
        }
      }
    }
    return best === null ? floor : best;
  };

  // ---- static geometry merge -------------------------------------------------------
  // Three passes, because one was not enough on the west side:
  //  1. identical materials (same map included) fold into one mesh;
  //  2. parts that differ only by colour get the colour baked into their vertices and fold
  //     together under one white material, which is how the crowd already works;
  //  3. anything transparent, animated (userData.dynamic) or shader-driven is left alone.
  scene.updateMatrixWorld(true);

  // every material parameter that changes what a merged mesh looks like
  const sigOf = (m) =>
    [
      m.type,
      m.color ? m.color.getHexString() : '',
      m.roughness === undefined ? '' : m.roughness,
      m.metalness === undefined ? '' : m.metalness,
      m.emissive ? m.emissive.getHexString() : '',
      m.emissiveIntensity === undefined ? '' : m.emissiveIntensity,
      m.side,
      m.map ? m.map.uuid : '',
      m.alphaTest,
      m.toneMapped,
      m.depthWrite,
      m.vertexColors ? 1 : 0,
    ].join('|');

  // the same signature without the colour: what is left when colour moves into the vertices
  const colourlessSig = (m) =>
    [
      m.type,
      m.roughness === undefined ? '' : m.roughness,
      m.metalness === undefined ? '' : m.metalness,
      m.emissive ? m.emissive.getHexString() : '',
      m.emissiveIntensity === undefined ? '' : m.emissiveIntensity,
      m.side,
      m.flatShading ? 1 : 0,
      m.toneMapped,
    ].join('|');

  const takeable = (o) => {
    if (!o.isMesh || !o.geometry || o.userData.dynamic) return null;
    const m = o.material;
    if (!m || Array.isArray(m) || m.transparent || m.uniforms) return null;
    if (!o.geometry.getAttribute('uv') || !o.geometry.getAttribute('normal')) return null;
    return m;
  };

  const cloneIn = (o) => {
    const g = o.geometry.clone();
    g.applyMatrix4(o.matrixWorld);
    return g;
  };

  let mergedMeshes = 0;
  let savedCalls = 0;

  const buckets = new Map();
  scene.traverse((o) => {
    const m = takeable(o);
    if (!m) return;
    const key = sigOf(m) + '|' + (o.geometry.index ? 'i' : 'n');
    if (!buckets.has(key)) buckets.set(key, { mat: m, geos: [], meshes: [] });
    const b = buckets.get(key);
    b.geos.push(cloneIn(o));
    b.meshes.push(o);
  });
  buckets.forEach(({ mat: m, geos, meshes }) => {
    if (geos.length < 2) { geos.forEach((g) => g.dispose()); return; }
    const geom = mergeGeometries(geos, false);
    if (!geom) { geos.forEach((g) => g.dispose()); return; }
    geos.forEach((g) => g.dispose());
    const mesh = new THREE.Mesh(geom, m);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name = 'merged-static';
    scene.add(mesh);
    meshes.forEach((o) => { if (o.parent) o.parent.remove(o); });
    mergedMeshes += meshes.length;
    savedCalls += meshes.length - 1;
  });

  // ---- second pass: colour baked into the vertices ---------------------------------
  // The villa and the park paint several hundred parts in several hundred close colours,
  // each part with its own material, so the pass above cannot fold them. Bake each part's
  // colour into its vertices and merge them under one white material per shading setup.
  const bake = (g, color) => {
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = color.r;
      arr[i * 3 + 1] = color.g;
      arr[i * 3 + 2] = color.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  };
  const bakeable = (m) =>
    m && m.color && !m.map && !m.vertexColors && (m.type === 'MeshStandardMaterial' || m.type === 'MeshBasicMaterial');
  const colourBins = new Map();
  scene.traverse((o) => {
    const m = takeable(o);
    if (!m || !bakeable(m)) return;
    const key = colourlessSig(m) + '|' + (o.geometry.index ? 'i' : 'n');
    if (!colourBins.has(key)) colourBins.set(key, { sample: m, geos: [], meshes: [] });
    const b = colourBins.get(key);
    const g = cloneIn(o);
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv' && name !== 'color') g.deleteAttribute(name);
    }
    bake(g, m.color);
    b.geos.push(g);
    b.meshes.push(o);
  });
  let bakedMeshes = 0;
  colourBins.forEach(({ sample, geos, meshes }) => {
    if (geos.length < 2) { geos.forEach((g) => g.dispose()); return; }
    const geom = mergeGeometries(geos, false);
    if (!geom) { geos.forEach((g) => g.dispose()); return; }
    geos.forEach((g) => g.dispose());
    // an unlit part has to stay unlit: a sign or a glow turned into a lit material goes grey
    const m =
      sample.type === 'MeshBasicMaterial'
        ? new THREE.MeshBasicMaterial({
            vertexColors: true,
            color: 0xffffff,
            side: sample.side,
            toneMapped: sample.toneMapped,
            flatShading: sample.flatShading,
          })
        : new THREE.MeshStandardMaterial({
            vertexColors: true,
            color: 0xffffff,
            roughness: sample.roughness,
            metalness: sample.metalness,
            emissive: sample.emissive ? sample.emissive.clone() : undefined,
            emissiveIntensity: sample.emissiveIntensity,
            side: sample.side,
            toneMapped: sample.toneMapped,
            flatShading: sample.flatShading,
          });
    const mesh = new THREE.Mesh(geom, m);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.name = 'merged-static-baked';
    scene.add(mesh);
    meshes.forEach((o) => { if (o.parent) o.parent.remove(o); });
    bakedMeshes += meshes.length;
    mergedMeshes += meshes.length;
    savedCalls += meshes.length - 1;
  });

  scene.userData.mergeReport = { mergedMeshes, bakedMeshes, savedCalls };

  const update = (dt) => animated.forEach((fn) => fn(dt));
  if (pendingTex === 0) readyResolve();

  // the street after dark: the lamps actually light their own patch of pavement, and their
  // glass burns brighter. Driven by the hour, so it costs nothing during the day.
  let nightAmt = -1; // -1 so the first setNight() applies: the lamps are built at night strength
  function setNight(f) {
    const n = Math.max(0, Math.min(1, f));
    if (Math.abs(n - nightAmt) < 0.01) return;
    nightAmt = n;
    for (const pool of lampPools) pool.material.opacity = 0.10 + n * 0.5;
    for (const gl of lampGlasses) gl.material.emissiveIntensity = 0.7 + n * 2.1;
  }

  // debug hooks: the collider list with each place's footprint, so a stray box inside a plot can
  // be traced back to whoever added it
  try {
    window.__colliders = colliders;
    window.__placeBoxes = [...places.entries()].map(([id, v]) => {
      const b = new THREE.Box3().setFromObject(v.group);
      return { id, minX: b.min.x, maxX: b.max.x, minZ: b.min.z, maxZ: b.max.z };
    });
  } catch (e) { /* headless build: no window */ }

  // What he is walking on, for the step sound: asphalt on a road, paving on a walk, sand off
  // the edge of town. Outdoors used to sound like one surface everywhere.
  const surfaceAt = (x, z) => {
    const ax = Math.abs(x);
    const az = Math.abs(z);
    // the ring and the tunnel under the ridge are asphalt as well
    if (Math.abs(az - RING_Z) < ROAD_HALF && ax < RING_X + 1) return 'road';
    if (Math.abs(ax - RING_X) < ROAD_HALF && az < RING_Z + 1) return 'road';
    for (const hz of HZ) {
      if (Math.abs(z - hz) < ROAD_HALF && ax < EDGE_X + 1) return 'road';
    }
    for (const vx of VX) {
      if (Math.abs(x - vx) < ROAD_HALF && az < EDGE_Z + 1) return 'road';
    }
    // everything inside the ring is paved; past it the town ends in sand
    if (ax < RING_X && az < RING_Z) return 'pave';
    return 'sand';
  };
  // inside the tunnel under the ridge on the north leg
  const inTunnel = (x, z) => Math.abs(x - 30) < 23 && Math.abs(z + RING_Z) < ROAD_HALF + 0.5;

  return { colliders, walkables, places, interiors, heightAt, surfaceAt, inTunnel, update, ready, setNight, rides, benchSpots, cartSpots, busStop, busStops };
}
