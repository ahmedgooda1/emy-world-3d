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
  const LANE = 2.7;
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

  const tmpDir = new THREE.Vector3();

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
    count: walkers.length + standers.length + sitters.length + vendors.length + riders.length,
  };
}
