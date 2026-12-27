import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ---------------------------------------------------------------- people on the street
// The player's rig is 1.49 units (1.7 m) and carries thirty-odd meshes of collar, placket and
// buttons. Ten of those walking about would cost more draw calls than the block of buildings
// behind them, and at ten metres none of that detail survives anyway. So a walker here is three
// meshes: an upper body, and two legs that swing. Every colour is baked into vertex colours, so
// the whole crowd shares one material.
//
// They walk the pavements and cross on the zebras: a circuit goes down one side of a street,
// over at the crossing set back from the junction, and back along the other side.

const ROAD_HALF = 5.2;
const PAVE = 6.5; // the middle of the walk between the kerb and the shopfronts
const ZEBRA = 7.8; // where the crossings sit, set back from each junction
const HZ = [-44, 0, 44];
const VX = [-50, 0, 50];

const SKIN = [0xe9be97, 0xd9a878, 0xbf8a5e, 0xf0cba6, 0xa8714a];
const SHIRT = [0x7fa8d8, 0xc4553f, 0xe6e0d2, 0x4b6a8a, 0x8f9b6b, 0xd9a24a, 0x6b5a8f, 0xb8c4cc, 0x2f5f4f];
const TROUSER = [0x3e4c6b, 0x2f3a46, 0x5a5147, 0x1f2a33, 0x6d6558, 0x4a4038];
const HAIR = [0x2a2420, 0x4a3020, 0x1b1613, 0x6d452e, 0x8a8a8a];

function paint(geo, hex) {
  const c = new THREE.Color(hex);
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

let SHARED = null;
function shared() {
  if (SHARED) return SHARED;
  // one material for every figure: white, multiplied by the vertex colours
  SHARED = {
    mat: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 }),
  };
  return SHARED;
}

// a figure in local units, about 1.0 tall, so the root scale sets the real height
function buildFigure(look) {
  const { mat } = shared();
  const root = new THREE.Group();

  // ---- the upper body, in one mesh: torso, shoulders, arms, neck, head, hair
  const parts = [];
  const torso = new THREE.CylinderGeometry(0.100, 0.086, 0.30, 12, 1);
  torso.translate(0, 0.65, 0);
  parts.push(paint(torso, look.shirt));

  const shoulders = new THREE.SphereGeometry(0.092, 12, 8);
  shoulders.scale(1.5, 0.60, 0.94);
  shoulders.translate(0, 0.795, 0);
  parts.push(paint(shoulders, look.shirt));

  for (const s of [1, -1]) {
    const arm = new THREE.CapsuleGeometry(0.040, 0.24, 3, 8);
    arm.rotateZ(s * 0.07);
    // one arm a touch forward and one back, so a figure standing still does not read as a doll
    // with both arms pinned to its sides
    arm.rotateX(s * 0.11);
    arm.translate(s * 0.122, 0.665, s * 0.012);
    parts.push(paint(arm, look.sleeve === 'short' ? look.skin : look.shirt));
    if (look.sleeve === 'short') {
      // the sleeve cap, so a short-sleeved shirt does not read as a bare arm from the shoulder
      const cap = new THREE.SphereGeometry(0.052, 10, 8);
      cap.scale(1, 1.15, 1);
      cap.translate(s * 0.120, 0.775, 0);
      parts.push(paint(cap, look.shirt));
    }
    const hand = new THREE.SphereGeometry(0.039, 10, 8);
    hand.translate(s * 0.128, 0.527, 0);
    parts.push(paint(hand, look.skin));
  }

  const neck = new THREE.CylinderGeometry(0.036, 0.042, 0.06, 10);
  neck.translate(0, 0.835, 0);
  parts.push(paint(neck, look.skin));

  // a head that is too big is what makes a small figure read as a doll, so this one is 0.085
  // against a body 1.0 tall: about 24 cm at the scale a walker stands at
  const head = new THREE.SphereGeometry(0.085, 14, 10);
  head.scale(0.95, 1.06, 1);
  head.translate(0, 0.895, 0);
  parts.push(paint(head, look.skin));

  // eyes, merged into the head so they cost nothing but a few triangles: a blank ball of a
  // head is the one thing that gives a crowd figure away when he walks up to it
  for (const s of [1, -1]) {
    const eye = new THREE.SphereGeometry(0.0095, 8, 6);
    eye.translate(s * 0.029, 0.902, 0.076);
    parts.push(paint(eye, 0x241a14));
  }

  // the hair is a cap that stops above the eyes. It used to run past the equator, which put a
  // black ball over the whole face and left the eyes poking through it.
  const hair = new THREE.SphereGeometry(0.088, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.46);
  hair.scale(0.98, 1.04, 1.02);
  hair.translate(0, 0.898, -0.004);
  parts.push(paint(hair, look.hair));
  if (look.long) {
    const back = new THREE.SphereGeometry(0.084, 12, 8);
    back.scale(0.95, 0.9, 0.7);
    back.translate(0, 0.872, -0.030);
    parts.push(paint(back, look.hair));
  }

  const upper = new THREE.Mesh(mergeGeometries(parts, false), mat);
  upper.castShadow = true;
  root.add(upper);

  // ---- the legs, each hanging from a pivot at the hip so the swing is a real swing
  const legs = [];
  for (const s of [1, -1]) {
    const legParts = [];
    const thigh = new THREE.CapsuleGeometry(0.055, 0.30, 3, 8);
    thigh.translate(0, -0.19, 0);
    legParts.push(paint(thigh, look.trouser));
    const shoe = new THREE.BoxGeometry(0.085, 0.045, 0.155);
    shoe.translate(0, -0.375, 0.026);
    legParts.push(paint(shoe, look.shoe));
    const g = new THREE.Group();
    g.position.set(s * 0.052, 0.50, 0);
    const mesh = new THREE.Mesh(mergeGeometries(legParts, false), mat);
    mesh.castShadow = true;
    g.add(mesh);
    root.add(g);
    legs.push(g);
  }

  return { root, upper, legs };
}

function pick(arr, i) {
  return arr[i % arr.length];
}

function makeLook(i, girl) {
  return {
    skin: pick(SKIN, i * 3 + 1),
    shirt: pick(SHIRT, i * 5 + 2),
    trouser: pick(TROUSER, i * 2 + (girl ? 1 : 0)),
    hair: pick(HAIR, i * 4 + (girl ? 0 : 2)),
    shoe: 0x3b2f26,
    sleeve: i % 3 === 0 ? 'short' : 'long',
    long: girl,
  };
}

// A figure on a bench: the same body, lowered onto the seat with the legs hanging down in
// front of it, merged into one mesh so a sitter costs a single draw call. The rig has no knee,
// so this reads as sitting from any distance a player sees it from.
function seatedFigure(look, kneeA = -0.30, kneeB = -0.22) {
  const fig = buildFigure(look);
  fig.legs[0].rotation.x = kneeA;
  fig.legs[1].rotation.x = kneeB;
  fig.upper.rotation.x = -0.05;
  fig.root.updateMatrixWorld(true);
  const geos = [];
  fig.root.traverse((o) => {
    if (o.isMesh) {
      const g = o.geometry.clone();
      g.applyMatrix4(o.matrixWorld);
      geos.push(g);
    }
  });
  const { mat } = shared();
  const mesh = new THREE.Mesh(mergeGeometries(geos, false), mat);
  mesh.castShadow = true;
  const root = new THREE.Group();
  root.add(mesh);
  return { root, mesh };
}

// A scooter, merged into one mesh in vertex colours so a rider on the road costs two draw
// calls: the bike and the person on it. The street has to move on its own, or a player who
// stands still is standing in a photograph.
function buildScooter(bodyHex) {
  const parts = [];
  const wheel = () => new THREE.CylinderGeometry(0.27, 0.27, 0.11, 12);
  const rear = wheel();
  rear.rotateZ(Math.PI / 2);
  rear.translate(0, 0.27, -0.52);
  parts.push(paint(rear, 0x2a2420));
  const front = wheel();
  front.rotateZ(Math.PI / 2);
  front.translate(0, 0.27, 0.62);
  parts.push(paint(front, 0x2a2420));
  const deck = new THREE.BoxGeometry(0.34, 0.09, 0.95);
  deck.translate(0, 0.40, -0.02);
  parts.push(paint(deck, 0x4a4038));
  // the front: one column from the deck up to the bars, and the leg shield in front of the
  // rider's knees, so there is no gap between the deck and the handlebars
  const body = new THREE.BoxGeometry(0.32, 0.66, 0.28);
  body.translate(0, 0.72, 0.44);
  parts.push(paint(body, bodyHex));
  const shield = new THREE.BoxGeometry(0.36, 0.44, 0.10);
  shield.rotateX(-0.12);
  shield.translate(0, 0.62, 0.60);
  parts.push(paint(shield, bodyHex));
  const nose = new THREE.BoxGeometry(0.30, 0.16, 0.30);
  nose.translate(0, 0.44, 0.55);
  parts.push(paint(nose, bodyHex));
  const bar = new THREE.CylinderGeometry(0.028, 0.028, 0.60, 8);
  bar.rotateZ(Math.PI / 2);
  bar.translate(0, 1.04, 0.58);
  parts.push(paint(bar, 0x3a3a3a));
  const seat = new THREE.BoxGeometry(0.32, 0.14, 0.62);
  seat.translate(0, 0.80, -0.30);
  parts.push(paint(seat, 0x2f2a26));
  const { mat } = shared();
  const mesh = new THREE.Mesh(mergeGeometries(parts, false), mat);
  mesh.castShadow = true;
  const root = new THREE.Group();
  root.add(mesh);
  return root;
}

// T// The bus: a white minibus with a stripe. It runs the main street in the near lane, pulls in at
// the stop, sits there while the waiters get on, and pulls away again. The sides are built as
// panels rather than one solid box, because the windows are real openings with glass in them and
// you can see the seats and the people inside from the pavement.
// Local axes: the length runs along +z with the nose at +z, so rotation.y = -PI/2 puts the nose
// on -x and the kerb side on +x.
function buildBus(seed) {
  const parts = [];
  const W = 2.1;
  const CREAM = 0xe9e3d4;
  const DARK = 0x3a3a3a;

  // ---- shell: lower panels, stripe, upper rail, front and rear walls, floor pan, roof
  const side = (w, h, d, x, y, z, color) => {
    const b = new THREE.BoxGeometry(w, h, d);
    b.translate(x, y, z);
    parts.push(paint(b, color));
  };
  // the road side is one run of panels; the kerb side stops either side of the doorway, so the
  // door is a hole in the shell from the step up and not just a window with a panel under it
  [-1, 1].forEach((s) => {
    if (s < 0) {
      side(0.1, 0.9, 8.6, s * 1.0, 0.85, 0, CREAM); // up to the window sill
      side(0.06, 0.34, 8.5, s * 1.06, 0.98, 0, 0x2f6f9a); // the stripe, under the windows
    } else {
      [[-1.22, 6.16], [3.72, 1.16]].forEach(([cz, len]) => {
        side(0.1, 0.9, len, s * 1.0, 0.85, cz, CREAM);
        side(0.06, 0.34, len - 0.1, s * 1.06, 0.98, cz, 0x2f6f9a);
      });
    }
    side(0.1, 0.4, 8.6, s * 1.0, 2.5, 0, CREAM); // the rail above the windows
    [-2.65, -1.35, -0.05, 1.25].forEach((pz) => {
      side(0.13, 1.06, 0.15, s * 1.0, 1.8, pz, CREAM); // window pillars
    });
  });
  side(W, 2.3, 0.14, 0, 1.55, 4.23, CREAM); // nose wall
  side(W, 2.3, 0.14, 0, 1.55, -4.23, CREAM); // tail wall
  side(2.06, 0.1, 8.5, 0, 0.45, 0, DARK); // floor pan
  side(2.0, 0.14, 8.5, 0, 2.75, 0, 0xd8d2c2); // roof
  side(1.55, 0.1, 3.1, 0, 2.92, -1.1, 0x4a4640); // luggage rack
  // stripe carried round the nose and the tail
  [-4.32, 4.32].forEach((sz) => side(W - 0.02, 0.34, 0.06, 0, 0.98, sz, 0x2f6f9a));

  // ---- nose: two windscreen panes in a cream frame, a board above, lamps and a grille below
  const screen = new THREE.BoxGeometry(1.9, 0.94, 0.06);
  screen.translate(0, 1.99, 4.33);
  parts.push(paint(screen, 0x2b3840));
  [[0, 2.46, 2.0, 0.1], [0, 1.52, 2.0, 0.1]].forEach(([fx, fy, fw, fh]) => {
    const rail = new THREE.BoxGeometry(fw, fh, 0.07);
    rail.translate(fx, fy, 4.35);
    parts.push(paint(rail, CREAM));
  });
  [-0.98, 0, 0.98].forEach((mx) => {
    const mull = new THREE.BoxGeometry(0.1, 1.04, 0.07);
    mull.translate(mx, 1.99, 4.35);
    parts.push(paint(mull, CREAM));
  });
  const board = new THREE.BoxGeometry(1.42, 0.26, 0.06);
  board.translate(0, 2.6, 4.33);
  parts.push(paint(board, 0x2b2b28));
  const boardFace = new THREE.BoxGeometry(1.24, 0.17, 0.05);
  boardFace.translate(0, 2.6, 4.36);
  parts.push(paint(boardFace, 0xf0e6cc));
  [-0.68, 0.68].forEach((hx) => {
    const bezel = new THREE.BoxGeometry(0.5, 0.32, 0.06);
    bezel.translate(hx, 1.2, 4.32);
    parts.push(paint(bezel, 0x2b2b28));
    const lamp = new THREE.BoxGeometry(0.38, 0.2, 0.06);
    lamp.translate(hx, 1.2, 4.36);
    parts.push(paint(lamp, 0xf2e4c0));
  });
  const grille = new THREE.BoxGeometry(0.84, 0.26, 0.06);
  grille.translate(0, 1.2, 4.33);
  parts.push(paint(grille, 0x2b2b28));
  const bumper = new THREE.BoxGeometry(W + 0.02, 0.26, 0.2);
  bumper.translate(0, 0.6, 4.36);
  parts.push(paint(bumper, DARK));
  [-1, 1].forEach((sx) => {
    const arm = new THREE.BoxGeometry(0.3, 0.08, 0.08);
    arm.translate(sx * (W / 2 + 0.13), 2.18, 3.96);
    parts.push(paint(arm, 0x2b2b28));
    const glass = new THREE.BoxGeometry(0.07, 0.3, 0.2);
    glass.translate(sx * (W / 2 + 0.26), 2.02, 3.96);
    parts.push(paint(glass, 0x2b2b28));
  });

  // ---- tail
  const rear = new THREE.BoxGeometry(1.7, 0.7, 0.06);
  rear.translate(0, 2.12, -4.33);
  parts.push(paint(rear, 0x2b3840));
  [-0.74, 0.74].forEach((tx) => {
    const bezel = new THREE.BoxGeometry(0.34, 0.4, 0.06);
    bezel.translate(tx, 1.0, -4.32);
    parts.push(paint(bezel, 0x2b2b28));
    const lamp = new THREE.BoxGeometry(0.24, 0.3, 0.06);
    lamp.translate(tx, 1.0, -4.36);
    parts.push(paint(lamp, 0x8c2a20));
  });
  const plate = new THREE.BoxGeometry(0.52, 0.16, 0.05);
  plate.translate(0, 0.74, -4.36);
  parts.push(paint(plate, 0xf0e6cc));
  const rearBumper = new THREE.BoxGeometry(W + 0.02, 0.24, 0.18);
  rearBumper.translate(0, 0.58, -4.36);
  parts.push(paint(rearBumper, DARK));

  // ---- the door on the kerb side (+x), just behind the front wheel: a real opening, so the
  // people climbing aboard pass through it instead of walking into a painted panel
  [-1, 1].forEach((sz) => {
    const jamb = new THREE.BoxGeometry(0.1, 1.9, 0.08);
    jamb.translate(1.0, 1.36, 2.5 + sz * 0.62);
    parts.push(paint(jamb, CREAM));
  });
  const step = new THREE.BoxGeometry(0.36, 0.1, 1.1);
  step.translate(0.86, 0.4, 2.5);
  parts.push(paint(step, 0x4a4640));

  // ---- wheels with hubs, so they read as wheels and not as blobs
  const wheel = () => new THREE.CylinderGeometry(0.44, 0.44, 0.24, 14);
  const hub = () => new THREE.CylinderGeometry(0.19, 0.19, 0.26, 12);
  [[-1.0, 2.9], [1.0, 2.9], [-1.0, -2.9], [1.0, -2.9]].forEach(([wx, wz]) => {
    const w = wheel();
    w.rotateZ(Math.PI / 2);
    w.translate(wx, 0.44, wz);
    parts.push(paint(w, 0x241f1b));
    const hb = hub();
    hb.rotateZ(Math.PI / 2);
    hb.translate(wx, 0.44, wz);
    parts.push(paint(hb, 0xb9b2a4));
  });

  const { mat } = shared();
  const root = new THREE.Group();
  const mesh = new THREE.Mesh(mergeGeometries(parts, false), mat);
  mesh.castShadow = true;
  root.add(mesh);
  const cabin = buildBusInside(seed || 0);
  root.add(cabin);
  root.userData.cabin = cabin.userData.live || null;

  // ---- the door itself: a leaf on a track that slides back along the kerb side when it stops.
  // It rides proud of the shell, so when it is open the doorway reads as an opening and not as a
  // painted panel, and when it is shut it closes the hole the people climb through
  const doorParts = [];
  const leaf = (w, h, d, x, y, z, color) => {
    const b = new THREE.BoxGeometry(w, h, d);
    b.translate(x, y, z);
    doorParts.push(paint(b, color));
  };
  leaf(0.06, 0.86, 1.18, 1.10, 0.89, 2.5, CREAM); // lower panel
  leaf(0.07, 0.10, 1.18, 1.10, 1.35, 2.5, CREAM); // rail under the glass
  leaf(0.06, 0.76, 0.96, 1.10, 1.78, 2.5, 0x2b3840); // the glass
  leaf(0.07, 0.10, 1.18, 1.10, 2.21, 2.5, CREAM); // rail over it
  [-0.555, 0.555].forEach((dz) => leaf(0.07, 0.96, 0.09, 1.10, 1.78, 2.5 + dz, CREAM)); // stiles
  leaf(0.05, 0.34, 1.18, 1.135, 0.98, 2.5, 0x2f6f9a); // the stripe, carried across the door
  leaf(0.09, 0.10, 0.20, 1.14, 1.22, 2.02, 0x2b2b28); // the handle
  const doorGroup = new THREE.Group();
  const doorMesh = new THREE.Mesh(mergeGeometries(doorParts, false), mat);
  doorMesh.castShadow = true;
  doorGroup.add(doorMesh);
  root.add(doorGroup);
  root.userData.door = doorGroup;
  return root;
}

// The inside of the bus: floor, walls, ceiling, fifteen seats, handrails, the driver at the wheel
// and a few people already riding. All of it merged into a handful of meshes, because the bus is
// on screen for most of the time the player spends on the main street.
function buildBusInside(seed) {
  const g = new THREE.Group();
  const FLOOR = 0.46;
  const lit = (color, emissive, ei) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0.02, emissive, emissiveIntensity: ei });

  const floorMat = lit(0x4a453c, 0x141210, 0.35);
  const wallMat = lit(0x9a9284, 0x24201a, 0.35);
  const seatMat = lit(0x2f6f8a, 0x14303c, 0.4);
  const metalMat = lit(0x9aa0a4, 0x2a2e32, 0.3);

  const slab = (w, h, d, x, y, z, m) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x, y, z);
    g.add(mesh);
    return mesh;
  };
  // floor, ceiling, the lower side panels and the wall behind the last row
  slab(1.9, 0.06, 7.7, 0, FLOOR, -0.1, floorMat);
  slab(1.9, 0.06, 7.7, 0, 2.32, -0.1, wallMat);
  slab(0.06, 0.84, 7.6, -0.93, 0.88, -0.1, wallMat); // the road side runs the whole length
  // the kerb side stops either side of the doorway, so from the floor up there is a real hole
  // to walk through and the door leaf is the only thing that closes it
  slab(0.06, 0.84, 5.76, 0.93, 0.88, -1.02, wallMat);
  slab(0.06, 0.84, 0.56, 0.93, 0.88, 3.42, wallMat);
  slab(1.9, 1.86, 0.06, 0, 1.39, -3.96, wallMat);
  // the cab bulkhead, with the driver's side open
  slab(1.2, 1.2, 0.06, 0.35, 1.06, 3.5, wallMat);

  // ---- fifteen seats: two on the road side, an aisle, one on the kerb side
  const seatGeos = [];
  const rows = [1.5, 0.4, -0.7, -1.8, -2.9];
  const cols = [-0.62, -0.18, 0.72];
  const seatBox = (w, h, d, x, y, z) => {
    const b = new THREE.BoxGeometry(w, h, d);
    b.translate(x, y, z);
    seatGeos.push(b);
  };
  for (const z of rows) {
    for (const x of cols) {
      seatBox(0.42, 0.1, 0.44, x, 0.9, z);
      seatBox(0.42, 0.52, 0.09, x, 1.16, z - 0.25);
      seatBox(0.08, 0.44, 0.08, x, 0.66, z);
    }
  }
  const seats = new THREE.Mesh(mergeGeometries(seatGeos, false), seatMat);
  seats.castShadow = true;
  g.add(seats);

  // ---- handrail along the ceiling and the grab poles by the door
  slab(0.05, 0.05, 6.6, 0.32, 2.12, -0.4, metalMat);
  [2.15, 1.55].forEach((pz) => slab(0.05, 1.66, 0.05, 0.5, 1.29, pz, metalMat));

  // ---- the driver: seat, wheel, dashboard
  slab(0.46, 0.12, 0.46, -0.55, 0.92, 3.3, seatMat);
  slab(0.46, 0.5, 0.1, -0.55, 1.2, 3.06, seatMat);
  slab(1.7, 0.46, 0.3, 0, 1.1, 3.95, lit(0x3a3a38, 0x141412, 0.5));
  const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.028, 8, 18), metalMat);
  wheelRing.position.set(-0.55, 1.42, 3.78);
  wheelRing.rotation.x = -0.5;
  g.add(wheelRing);

  // ---- the people already riding, baked into one mesh
  const people = [];
  const addPerson = (fig, x, y, z, ry, scale) => {
    fig.root.scale.setScalar(scale);
    fig.root.position.set(x, y, z);
    fig.root.rotation.y = ry;
    fig.root.updateMatrixWorld(true);
    fig.root.traverse((o) => {
      if (o.isMesh) {
        const gg = o.geometry.clone();
        gg.applyMatrix4(o.matrixWorld);
        people.push(gg);
      }
    });
  };
  const seated = (i, x, z) => addPerson(seatedFigure(makeLook(seed + i, i % 3 === 1), -0.55, -0.48), x, 0.32, z, 0, 1.26);
  seated(0, -0.62, -0.7);
  seated(4, 0.72, -2.9);
  // two standing in the aisle, one behind the other
  addPerson(buildFigure(makeLook(seed + 5, true)), 0.3, FLOOR, -0.6, Math.PI, 1.28);
  addPerson(buildFigure(makeLook(seed + 6, false)), 0.28, FLOOR, -1.5, Math.PI, 1.3);

  // ---- the ones who move: three riders and the driver are kept as their own upper-body meshes,
  // so they can turn and sway while the bus runs. Everything below the waist stays baked with the
  // rest, so a living passenger costs one draw call and not three.
  const live = { riders: [], driver: null };
  const addLive = (fig, x, y, z, ry, scale, kind) => {
    // a seated figure comes back already merged into one mesh; a standing one comes back as a
    // rig with an upper body. Either way the thing that turns is the node we are handed.
    const node = fig.upper || fig.mesh;
    const wrap = new THREE.Group();
    wrap.position.set(x, y, z);
    wrap.rotation.y = ry;
    wrap.scale.setScalar(scale);
    wrap.add(node);
    node.castShadow = true;
    g.add(wrap);
    const rec = {
      node,
      baseY: node.position.y,
      baseRy: node.rotation.y,
      phase: live.riders.length * 1.7 + (kind === 'driver' ? 0.6 : 0),
    };
    if (kind === 'driver') live.driver = rec;
    else live.riders.push(rec);
    return rec;
  };
  addLive(seatedFigure(makeLook(seed + 1, true), -0.55, -0.48), 0.72, 0.32, 0.4, 0, 1.26);
  addLive(seatedFigure(makeLook(seed + 2, false), -0.55, -0.48), -0.18, 0.32, -1.8, 0, 1.26);
  addLive(seatedFigure(makeLook(seed + 3, true), -0.55, -0.48), -0.62, 0.32, -2.9, 0, 1.26);
  addLive(seatedFigure(makeLook(seed + 7, false), -0.95, -0.9), -0.55, 0.34, 3.3, 0, 1.24, 'driver');
  g.userData.live = live;

  const ridersMesh = new THREE.Mesh(mergeGeometries(people, false), shared().mat);
  ridersMesh.castShadow = true;
  g.add(ridersMesh);

  // ---- glass: the sides are real windows now, so the inside is what you see from the pavement
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x33434e,
    roughness: 0.08,
    metalness: 0.5,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  [-1, 1].forEach((s) => {
    const pane = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.0, 8.2), glassMat);
    pane.position.set(s * 1.0, 1.8, 0);
    g.add(pane);
  });
  return g;
}

export function buildCrowd({ scene, world }) {
  // ---- routes: a circuit down one side of a street, across at the zebra, back on the other
  const ewLoop = (hz, vxA, vxB) => [
    [vxA + ZEBRA, hz + PAVE],
    [vxB - ZEBRA, hz + PAVE],
    [vxB - ZEBRA, hz - PAVE],
    [vxA + ZEBRA, hz - PAVE],
  ];
  const nsLoop = (vx, hzA, hzB) => [
    [vx + PAVE, hzA + ZEBRA],
    [vx + PAVE, hzB - ZEBRA],
    [vx - PAVE, hzB - ZEBRA],
    [vx - PAVE, hzA + ZEBRA],
  ];

  const circuits = [
    // the main street, the one he starts on, gets the most life
    { pts: ewLoop(HZ[1], VX[0], VX[1]), walkers: 3 },
    { pts: ewLoop(HZ[1], VX[1], VX[2]), walkers: 2 },
    { pts: nsLoop(VX[1], HZ[1], HZ[2]), walkers: 2 },
    { pts: ewLoop(HZ[2], VX[0], VX[1]), walkers: 2 },
    { pts: nsLoop(VX[0], HZ[0], HZ[1]), walkers: 2 },
    { pts: ewLoop(HZ[0], VX[1], VX[2]), walkers: 1 },
  ];

  const walkers = [];
  let n = 0;

  const groundAt = (x, z) => {
    const h = world.heightAt ? world.heightAt(x, z) : 0;
    return Number.isFinite(h) ? h : 0;
  };

  for (const c of circuits) {
    const pts = c.pts;
    const h = pts.map(([x, z]) => groundAt(x, z));
    const len = pts.map((p, i) => {
      const q = pts[(i + 1) % pts.length];
      return Math.hypot(q[0] - p[0], q[1] - p[1]);
    });
    for (let k = 0; k < c.walkers; k++) {
      const girl = n % 3 === 1;
      const look = makeLook(n, girl);
      const fig = buildFigure(look);
      const height = 1.34 + ((n * 7) % 5) * 0.035 + (girl ? -0.04 : 0);
      fig.root.scale.setScalar(height);
      scene.add(fig.root);
      walkers.push({
        fig,
        pts,
        h,
        len,
        seg: 0,
        t: (k + 0.15 + n * 0.27) % 1,
        speed: 1.05 + ((n * 3) % 4) * 0.09,
        phase: n * 1.7,
        yaw: 0,
        y: h[0],
        kind: 'walk',
      });
      n += 1;
    }
  }

  // ---- the ones who are not going anywhere: a few standing about the cafe door, talking
  const cafe = world.places.get('cafe');
  const standers = [];
  if (cafe) {
    const e = cafe.entrance;
    const c = cafe.center;
    // stand them on the walk between the door and the kerb, whatever way the cafe faces:
    // u points at the door, p runs along the front
    let ux = c.x - e.x;
    let uz = c.z - e.z;
    const l = Math.hypot(ux, uz) || 1;
    ux /= l;
    uz /= l;
    const px = -uz;
    const pz = ux;
    const spots = [
      [-1.8, 0.7, 0.85],
      [1.7, 0.5, -0.95],
      [0.1, 2.0, 0.12],
    ];
    for (let i = 0; i < spots.length; i++) {
      const [side, depth, face] = spots[i];
      const girl = i === 1;
      const fig = buildFigure(makeLook(n + 4, girl));
      const height = 1.36 + i * 0.03;
      fig.root.scale.setScalar(height);
      const x = e.x + px * side + ux * depth;
      const z = e.z + pz * side + uz * depth;
      fig.root.position.set(x, groundAt(x, z), z);
      fig.root.rotation.y = Math.atan2(-ux, -uz) + face;
      // one of them is leaning on the wall, the other two are talking to each other
      if (i === 2) fig.upper.rotation.z = 0.03;
      scene.add(fig.root);
      standers.push({ fig, t: i * 2.1, y: fig.root.position.y });
      n += 1;
    }
  }

  // ---- the ones sitting down, and the one working his cart
  const sitters = [];
  const benchSpots = world.benchSpots || [];
  for (let i = 0; i < benchSpots.length; i++) {
    if (i % 2) continue; // every other bench has someone on it
    const b = benchSpots[i];
    const girl = i % 4 === 0;
    const fig = seatedFigure(makeLook(n + 9, girl));
    fig.root.scale.setScalar(1.30);
    fig.root.position.set(b.x, groundAt(b.x, b.z) - 0.10, b.z);
    fig.root.rotation.y = b.ry;
    scene.add(fig.root);
    sitters.push({ mesh: fig.mesh, t: i * 1.3, y: fig.root.position.y });
    n += 1;
  }

  const vendors = [];
  const cartSpots = world.cartSpots || [];
  for (let i = 0; i < cartSpots.length; i++) {
    if (i % 2) continue;
    const c = cartSpots[i];
    const lx = 1.45;
    const lz = -0.15;
    const x = c.x + lx * Math.cos(c.ry) + lz * Math.sin(c.ry);
    const z = c.z - lx * Math.sin(c.ry) + lz * Math.cos(c.ry);
    const fig = buildFigure(makeLook(n + 13, false));
    fig.root.scale.setScalar(1.38);
    fig.root.position.set(x, groundAt(x, z), z);
    fig.root.rotation.y = c.ry - Math.PI / 2; // turned in to face his cart
    fig.upper.rotation.x = 0.10; // leaning over it
    scene.add(fig.root);
    vendors.push({ fig, t: i * 0.9, y: fig.root.position.y });
    n += 1;
  }

  // ---- scooters on the road, going somewhere: the street moves without the player
  const riders = [];
  const LANE = 2.35;
  const scooterRuns = [
    { pts: [[-44, -LANE], [44, -LANE], [44, LANE], [-44, LANE]], n: 2 },
    { pts: [[-LANE, -40], [-LANE, 40], [LANE, 40], [LANE, -40]], n: 2 },
  ];
  const BODY = [0xc4553f, 0x2f5f4f, 0x8f9b6b, 0xd9a24a];
  let ri = 0;
  for (const run of scooterRuns) {
    const pts = run.pts;
    const len = pts.map((p, i) => {
      const q = pts[(i + 1) % pts.length];
      return Math.hypot(q[0] - p[0], q[1] - p[1]);
    });
    for (let k = 0; k < run.n; k++) {
      const bike = buildScooter(BODY[ri % BODY.length]);
      const rider = seatedFigure(makeLook(ri + 21, false), -1.05, -0.95);
      rider.root.scale.setScalar(1.33);
      rider.root.position.set(0, 0.12, -0.28);
      bike.add(rider.root);
      scene.add(bike);
      riders.push({
        bike,
        pts,
        len,
        seg: 0,
        t: (k * 0.5 + ri * 0.17) % 1,
        speed: 5.4 + (ri % 3) * 0.7,
        yaw: 0,
      });
      ri += 1;
    }
  }

  // ---- the bus on its stop, and the two people waiting for it. They walk to the door and
  // climb aboard when it stops, two people get off when it pulls away, and the stop refills.
  const stop = world.busStop;
  const stops = (world.busStops && world.busStops.length ? world.busStops : world.busStop ? [world.busStop] : [])
    .slice()
    .sort((a, b) => b.x - a.x); // the bus runs -x, so it meets them from the high end
  const DOOR_BACK = 2.5; // the door sits this far behind the nose
  const DOOR_Z = 0.95; // and this far in from the bus centre on the kerb side
  let bus = null;
  const waiters = [];
  const peds = [];
  const shelterSpots = stop
    ? [{ x: stop.x - 1.1, z: stop.z - 0.15 }, { x: stop.x + 0.2, z: stop.z - 0.15 }]
    : [];
  let waiterSeed = 0;

  // one step of a walk toward a target: true once he is there
  function stepPed(ped, tx, tz, dt, speed) {
    const dx = tx - ped.x;
    const dz = tz - ped.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.1) return true;
    const s = Math.min(speed * dt, d);
    ped.x += (dx / d) * s;
    ped.z += (dz / d) * s;
    const want = Math.atan2(dx, dz);
    let a = want - ped.yaw;
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    ped.yaw += a * Math.min(1, dt * 6);
    ped.phase += dt * (5.2 + speed * 1.6);
    const swing = Math.sin(ped.phase) * 0.46;
    ped.fig.legs[0].rotation.x = swing;
    ped.fig.legs[1].rotation.x = -swing;
    ped.fig.upper.rotation.x = 0.05;
    ped.fig.root.position.set(ped.x, groundAt(ped.x, ped.z) + Math.abs(Math.sin(ped.phase)) * 0.022, ped.z);
    ped.fig.root.rotation.y = ped.yaw;
    return false;
  }

  function spawnWaiter(fromX) {
    const i = waiterSeed++;
    const fig = buildFigure(makeLook(n + 31 + i, i % 2 === 1));
    fig.root.scale.setScalar(1.36 + (i % 2) * 0.02);
    const home = shelterSpots[i % 2];
    const x = fromX == null ? home.x : fromX;
    const z = home.z;
    fig.root.position.set(x, groundAt(x, z), z);
    fig.root.rotation.y = Math.PI; // facing the road
    scene.add(fig.root);
    const w = {
      fig,
      t: i * 1.9,
      y: fig.root.position.y,
      x,
      z,
      yaw: Math.PI,
      phase: 0,
      home,
      mode: fromX == null ? 'wait' : 'arrive',
      target: null,
      from: null,
      bt: 0,
    };
    waiters.push(w);
    return w;
  }

  // someone who has just climbed aboard: they appear in the aisle and ride
  const insideSlots = [[0.3, 0.7], [0.3, -0.2], [0.3, -1.1]];
  function addInsideRider() {
    const i = waiterSeed++;
    const fig = buildFigure(makeLook(n + 61 + i, i % 2 === 1));
    fig.root.scale.setScalar(1.28 + (i % 2) * 0.03);
    const slot = insideSlots[bus.extras.length % insideSlots.length];
    fig.root.position.set(slot[0], 0.46, slot[1]);
    fig.root.rotation.y = Math.PI;
    bus.root.add(fig.root);
    bus.extras.push(fig.root);
  }

  // someone getting off: down the step onto the pavement, then away along it
  function alight(x, busZ) {
    const i = waiterSeed++;
    const fig = buildFigure(makeLook(n + 47 + i, i % 2 === 1));
    fig.root.scale.setScalar(1.34 + (i % 2) * 0.03);
    const z0 = busZ + DOOR_Z;
    const z1 = busZ + 1.9;
    fig.root.position.set(x, 0.62, z0);
    scene.add(fig.root);
    peds.push({
      fig,
      x,
      z: z0,
      yaw: 0,
      phase: 0,
      mode: 'down',
      bt: 0,
      y0: 0.62,
      y1: groundAt(x, z1),
      z0,
      z1,
      goal: { x: x + (i % 2 === 0 ? 9 : -9), z: busZ + 2.7 },
    });
  }

  if (stop) {
    const busRoot = buildBus(n);
    scene.add(busRoot);
    bus = {
      root: busRoot,
      x: stop.x + 34,
      z: stop.laneZ,
      speed: 7.2,
      state: 'run',
      wait: 0,
      dir: -1,
      prev: 'run',
      leaving: false,
      extras: [],
      door: busRoot.userData.door || null,
      doorOpen: 0,
      cabin: busRoot.userData.cabin || null,
    };
    bus.root.position.set(bus.x, 0, bus.z);
    bus.root.rotation.y = -Math.PI / 2;
    spawnWaiter();
    spawnWaiter();
    n += 2;
    stop.refill = null;
  }

  const tmpDir = new THREE.Vector3();
  let busT = 0;

  function update(dt) {
    for (const w of walkers) {
      const seg = w.seg;
      const l = w.len[seg] || 1;
      w.t += (w.speed * dt) / l;
      while (w.t >= 1) {
        w.t -= 1;
        w.seg = (w.seg + 1) % w.pts.length;
      }
      const a = w.pts[w.seg];
      const b = w.pts[(w.seg + 1) % w.pts.length];
      const x = a[0] + (b[0] - a[0]) * w.t;
      const z = a[1] + (b[1] - a[1]) * w.t;
      const y = w.h[w.seg] + (w.h[(w.seg + 1) % w.pts.length] - w.h[w.seg]) * w.t;

      tmpDir.set(b[0] - a[0], 0, b[1] - a[1]).normalize();
      const want = Math.atan2(tmpDir.x, tmpDir.z);
      // round the corners instead of pivoting on the spot
      let d = want - w.yaw;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      w.yaw += d * Math.min(1, dt * 5.5);

      w.phase += dt * (5.2 + w.speed * 1.6);
      const swing = Math.sin(w.phase) * 0.46;
      w.fig.legs[0].rotation.x = swing;
      w.fig.legs[1].rotation.x = -swing;
      w.fig.upper.rotation.x = 0.045;
      w.fig.root.position.set(x, y + Math.abs(Math.sin(w.phase)) * 0.022, z);
      w.fig.root.rotation.y = w.yaw;
    }

    if (bus) {
      const ACC = 2.6;
      const BRAKE = 3.4;
      const CRUISE = 7.2;
      // the stop it is working toward, taken from the list in order rather than guessed from
      // geometry: it calls at each one in turn and starts again at the top after the wrap
      if (bus.nextIdx === undefined || bus.nextIdx >= stops.length) bus.nextIdx = 0;
      const target = stops.length ? stops[bus.nextIdx] : null;
      if (bus.state === 'run') {
        bus.speed = Math.min(CRUISE, bus.speed + ACC * dt);
        // start braking early enough to stop on the mark, but not while it is still pulling out:
        // it used to clear the stop by two centimetres and brake again, so it never left
        if (bus.leaving && Math.abs(bus.x - (bus.lastStopX ?? bus.x)) > 6) bus.leaving = false;
        if (target && !bus.leaving) {
          const toStop = (target.x - bus.x) * bus.dir;
          if (toStop > 0 && toStop < (bus.speed * bus.speed) / (2 * BRAKE) + 1.2) {
            bus.state = 'brake';
            bus.stopNow = target;
          }
        }
      } else if (bus.state === 'brake') {
        bus.speed = Math.max(0, bus.speed - BRAKE * dt);
        const at = bus.stopNow || target || stop;
        const toStop = (at.x - bus.x) * bus.dir;
        if (toStop <= 0.25 || bus.speed < 0.05) {
          bus.x = at.x;
          bus.stopNow = at;
          bus.speed = 0;
          bus.state = 'dwell';
          // the stop with the people on the pavement keeps the doors open longer
          bus.wait = at === stop ? 6.5 : 3.6;
          bus.dropDone = false;
        }
      } else {
        bus.wait -= dt;
        if (bus.wait <= 0) {
          bus.leaving = true;
          bus.lastStopX = bus.x;
          bus.nextIdx = ((bus.nextIdx || 0) + 1) % Math.max(1, stops.length);
        }
        // the doors are open a moment longer than the climb aboard takes: the two getting off
        // step down onto the pavement while it is still standing there
        if (!bus.dropDone && bus.wait < 1.5) {
          bus.dropDone = true;
          // the two who step down are the two who rode the last loop
          for (let k = 0; k < 2; k++) {
            const out = bus.extras.shift();
            if (out) bus.root.remove(out);
          }
          const here = bus.stopNow || stop;
          alight(here.x - DOOR_BACK - 0.45, bus.z);
          alight(here.x - DOOR_BACK + 0.45, bus.z);
        }
        if (bus.wait <= 0) bus.state = 'run';
      }
      bus.x += bus.dir * bus.speed * dt;
      if (bus.x < -46) {
        bus.x = 46;
        bus.nextIdx = 0;
        bus.leaving = false;
      }
      bus.root.position.set(bus.x, 0, bus.z);
      // the cabin is not a waxworks: the riders turn to the window and sway with the bus, the
      // driver leans on the wheel. Small moves, because a bus full of people shifting about
      // reads as wrong; a few heads turning reads as a bus.
      busT += dt;
      if (bus.cabin) {
        for (const r of bus.cabin.riders) {
          r.node.rotation.y = r.baseRy + Math.sin(busT * 0.32 + r.phase) * 0.26;
          r.node.position.y = r.baseY + Math.sin(busT * 1.6 + r.phase) * 0.005;
        }
        const dr = bus.cabin.driver;
        if (dr) {
          dr.node.rotation.y = dr.baseRy + Math.sin(busT * 0.45) * 0.14;
          dr.node.rotation.z = Math.sin(busT * 0.8) * 0.03;
        }
      }
      // the door slides back on its track while it stands at a stop and shuts as it pulls out
      const wantOpen = bus.state === 'dwell' ? 1 : 0;
      if (bus.doorOpen !== wantOpen) {
        const step = dt * 2.4;
        bus.doorOpen += wantOpen > bus.doorOpen
          ? Math.min(step, wantOpen - bus.doorOpen)
          : -Math.min(step, bus.doorOpen - wantOpen);
        const k = bus.doorOpen;
        if (bus.door) bus.door.position.z = -1.16 * (k * k * (3 - 2 * k));
      }
      const prevState = bus.prev;
      bus.prev = bus.state;
      if (prevState !== 'dwell' && bus.state === 'dwell' && bus.stopNow === stop) {
        // the doors open: whoever is waiting walks up to them
        for (const w of waiters) {
          if (w.mode === 'wait') {
            w.mode = 'go';
            w.target = { x: stop.x - DOOR_BACK + (w.home.x > stop.x ? 0.5 : -0.5), z: bus.z + 1.75 };
          }
        }
      } else if (prevState === 'dwell' && bus.state !== 'dwell') {
        // it pulls out, and the stop fills up again behind it
        stop.refill = 7;
      }
    }

    for (let i = waiters.length - 1; i >= 0; i--) {
      const w = waiters[i];
      w.t += dt;
      if (w.mode === 'wait') {
        w.fig.upper.rotation.y = Math.sin(w.t * 0.4) * 0.16;
        w.fig.root.position.y = w.y + Math.sin(w.t * 1.2) * 0.005;
        // look down the road when the bus is coming in
        if (bus && bus.state !== 'dwell') w.fig.upper.rotation.y = bus.dir < 0 ? -0.5 : 0.5;
      } else if (w.mode === 'arrive') {
        if (stepPed(w, w.home.x, w.home.z, dt, 1.15)) {
          w.mode = 'wait';
          w.fig.legs[0].rotation.x = 0;
          w.fig.legs[1].rotation.x = 0;
          w.fig.upper.rotation.x = 0;
          w.fig.root.position.set(w.home.x, groundAt(w.home.x, w.home.z), w.home.z);
          w.fig.root.rotation.y = Math.PI;
          w.x = w.home.x;
          w.z = w.home.z;
          w.y = w.fig.root.position.y;
        }
      } else if (w.mode === 'go') {
        if (stepPed(w, w.target.x, w.target.z, dt, 1.25)) {
          w.mode = 'board';
          w.bt = 0;
          w.from = { x: w.x, z: w.z, y: groundAt(w.x, w.z) };
        }
      } else if (w.mode === 'board') {
        w.bt += dt / 0.8;
        const k = Math.min(1, w.bt);
        const z = w.from.z + (bus.z + DOOR_Z - w.from.z) * k;
        const y = w.from.y + (0.6 - w.from.y) * k;
        w.fig.legs[0].rotation.x = -0.62 * k;
        w.fig.legs[1].rotation.x = -0.34 * k;
        w.fig.upper.rotation.x = 0.06;
        w.fig.root.position.set(w.x, y, z);
        if (k >= 1) {
          scene.remove(w.fig.root);
          waiters.splice(i, 1);
          addInsideRider();
        }
      }
    }

    if (stop && stop.refill != null) {
      stop.refill -= dt;
      if (stop.refill <= 0) {
        stop.refill = null;
        spawnWaiter(stop.x + 7.5);
        spawnWaiter(stop.x + 8.6);
        n += 2;
      }
    }

    for (let i = peds.length - 1; i >= 0; i--) {
      const p = peds[i];
      if (p.mode === 'down') {
        p.bt += dt / 0.75;
        const k = Math.min(1, p.bt);
        p.fig.root.position.set(p.x, p.y0 + (p.y1 - p.y0) * k, p.z0 + (p.z1 - p.z0) * k);
        p.fig.root.rotation.y = 0;
        if (k >= 1) {
          p.mode = 'away';
          p.z = p.z1;
        }
      } else if (p.mode === 'away') {
        if (stepPed(p, p.goal.x, p.goal.z, dt, 1.2)) {
          scene.remove(p.fig.root);
          peds.splice(i, 1);
        }
      }
    }

    for (const r of riders) {
      const l = r.len[r.seg] || 1;
      r.t += (r.speed * dt) / l;
      while (r.t >= 1) {
        r.t -= 1;
        r.seg = (r.seg + 1) % r.pts.length;
      }
      const a = r.pts[r.seg];
      const b = r.pts[(r.seg + 1) % r.pts.length];
      const x = a[0] + (b[0] - a[0]) * r.t;
      const z = a[1] + (b[1] - a[1]) * r.t;
      tmpDir.set(b[0] - a[0], 0, b[1] - a[1]).normalize();
      const want = Math.atan2(tmpDir.x, tmpDir.z);
      let d = want - r.yaw;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      r.yaw += d * Math.min(1, dt * 3.2);
      r.bike.position.set(x, 0, z);
      r.bike.rotation.y = r.yaw;
    }

    for (const s of sitters) {
      s.t += dt;
      // a small sway, and the head turning as if watching the street
      s.mesh.rotation.y = Math.sin(s.t * 0.33) * 0.22;
      s.mesh.position.y = Math.sin(s.t * 0.8) * 0.004;
    }

    for (const v of vendors) {
      v.t += dt;
      v.fig.upper.rotation.y = Math.sin(v.t * 0.7) * 0.16;
      v.fig.upper.rotation.x = 0.10 + Math.sin(v.t * 0.5) * 0.02;
      v.fig.root.position.y = v.y + Math.sin(v.t * 1.1) * 0.004;
    }

    for (const s of standers) {
      s.t += dt;
      s.fig.upper.rotation.y = Math.sin(s.t * 0.55) * 0.10;
      s.fig.root.position.y = s.y + Math.sin(s.t * 1.3) * 0.006;
    }
  }

  return {
    update,
    walkers,
    standers,
    sitters,
    vendors,
    riders,
    bus,
    waiters,
    peds,
    count: walkers.length + standers.length + sitters.length + vendors.length + riders.length + waiters.length + peds.length,
  };
}
