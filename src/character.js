import * as THREE from 'three';

// A small rigged humanoid built from primitive joints. Every limb is a pivot group
// with the mesh hanging off it, and the animation clips below drive those pivots,
// so the walk/idle/run cycles are real skeletal-style animation, not a sliding sprite.

const C = {
  skin: 0xf0c6a0,
  hair: 0x6d452e,
  eye: 0x2b1b12,
};

function std(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...extra });
}

// cloth read from a texture: soft vertical folds and a weave, so the clothing has
// surface without spending polygons on geometry folds
function clothTexture(seed = 1) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 128, 128);
  let st = seed * 9301 + 49297;
  const rnd = () => ((st = (st * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 22; i++) {
    const x = rnd() * 128;
    const w = 3 + rnd() * 8;
    const d = 0.74 + rnd() * 0.18;
    const grad = g.createLinearGradient(x - w, 0, x + w, 0);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.5, `rgba(${Math.round(255 * d)},${Math.round(252 * d)},${Math.round(248 * d)},0.6)`);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(x - w, 0, w * 2, 128);
  }
  for (let i = 0; i < 2200; i++) {
    const a = 0.04 + rnd() * 0.07;
    g.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 0.85})`;
    g.fillRect(rnd() * 128, rnd() * 128, 1, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.2, 2.2);
  tex.anisotropy = 4;
  return tex;
}

function joint(parent, name, x, y, z) {
  const g = new THREE.Group();
  g.name = name;
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

function addMesh(parent, geo, mat, y = 0, x = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

export function createCharacter(opts = {}) {
  const {
    height = 1,
    skin = C.skin,
    hair = C.hair,
    top = 0xe9a7ae,
    lower = 0xe9a7ae,
    shoe = 0x7a4a32,
    bag = null,
    girl = true,
    hairLength = 0.13,
  } = opts;

  const root = new THREE.Group();
  const body = new THREE.Group();
  body.name = 'body';
  root.add(body);

  const skinMat = std(skin, { roughness: 0.72 });
  const hairMat = std(hair, { roughness: 0.9 });
  const cloth = clothTexture(3);
  const topMat = std(top, { roughness: 0.92, map: cloth });
  const lowerMat = std(lower, { roughness: 0.92, map: cloth });
  const shoeMat = std(shoe, { roughness: 0.6 });
  const trimMat = std(new THREE.Color(top).multiplyScalar(0.82).getHex(), { roughness: 0.9, map: cloth });
  const lowerTrim = std(new THREE.Color(lower).multiplyScalar(0.84).getHex(), { roughness: 0.9, map: cloth });

  const hips = joint(body, 'hips', 0, 0.62, 0);
  const torso = joint(hips, 'torso', 0, 0, 0);

  // torso: narrow waist, wider ribcage, real shoulder line
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.080, 0.076, 0.12, 16), topMat);
  waist.position.y = 0.06;
  torso.add(waist);
  const ribcage = new THREE.Mesh(new THREE.CylinderGeometry(0.104, 0.080, 0.19, 16), topMat);
  ribcage.position.y = 0.195;
  ribcage.scale.set(1, 1, 0.70);
  torso.add(ribcage);
  // sloped shoulders rather than ball joints
  for (const sgn of [1, -1]) {
    const slope = new THREE.Mesh(new THREE.SphereGeometry(0.030, 12, 10), topMat);
    slope.position.set(0.088 * sgn, 0.262, 0);
    slope.scale.set(1.1, 0.75, 0.85);
    torso.add(slope);
  }
  // collar: a stand with a folded edge, open a little at the front
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.055, 0.045, 14), topMat);
  collar.position.y = 0.286;
  torso.add(collar);
  const collarEdge = new THREE.Mesh(new THREE.TorusGeometry(0.041, 0.007, 6, 16), trimMat);
  collarEdge.position.y = 0.306;
  collarEdge.rotation.x = Math.PI / 2;
  torso.add(collarEdge);
  const placket = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.10, 0.008), trimMat);
  placket.position.set(0, 0.225, 0.070);
  torso.add(placket);

  // shirt hem over the waistband
  const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.082, 0.026, 16), trimMat);
  hem.position.y = 0.004;
  torso.add(hem);

  // hips: skirt for the girl, shorts for the boy
  if (girl) {
    // a dress skirt with a waistband, pleats and a hem: a bare cone read as a costume cone
    const skirtGeo = new THREE.CylinderGeometry(0.084, 0.168, 0.27, 40, 6, true);
    const pos = skirtGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ang = Math.atan2(z, x);
      const t = (0.135 - y) / 0.27; // 0 at the waistband, 1 at the hem
      const pleat = 1 + 0.045 * Math.sin(ang * 11) * t + 0.02 * Math.sin(ang * 23) * t;
      pos.setX(i, x * pleat);
      pos.setZ(i, z * pleat);
      pos.setY(i, y - 0.012 * t * t); // the hem dips slightly under its own weight
    }
    skirtGeo.computeVertexNormals();
    const skirt = new THREE.Mesh(skirtGeo, lowerMat);
    skirt.position.y = -0.115;
    skirt.material.side = THREE.DoubleSide;
    hips.add(skirt);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.084, 0.028, 24), lowerTrim);
    band.position.y = 0.018;
    hips.add(band);
    const hemRing = new THREE.Mesh(new THREE.TorusGeometry(0.169, 0.006, 6, 28), lowerTrim);
    hemRing.rotation.x = Math.PI / 2;
    hemRing.position.y = -0.252;
    hips.add(hemRing);
  } else {
    const shorts = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.098, 0.17, 14), lowerMat);
    shorts.position.y = -0.06;
    hips.add(shorts);
  }

  // neck + head, head about one seventh of the whole figure
  const neck = joint(torso, 'neck', 0, 0.30, 0);
  addMesh(neck, new THREE.CylinderGeometry(0.026, 0.030, 0.055, 10), skinMat, 0.018);
  const head = joint(neck, 'head', 0, 0.055, 0);
  const R = 0.075;
  const CY = R * 0.9;
  const skull = addMesh(head, new THREE.SphereGeometry(R, 22, 18), skinMat, CY);
  skull.scale.set(0.90, 1.06, 0.94);

  // hair: a mass with a silhouette, front left open below the fringe
  const FRONT = Math.PI / 2;
  const gap = 1.5;
  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.045, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.40),
    hairMat,
  );
  crown.position.y = CY + 0.002;
  crown.scale.set(0.94, 1.06, 0.97);
  head.add(crown);
  const backHair = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.045, 22, 14, FRONT + gap / 2, Math.PI * 2 - gap, Math.PI * 0.30, Math.PI * 0.52),
    hairMat,
  );
  backHair.position.y = CY;
  backHair.scale.set(0.94, 1.06, 0.97);
  head.add(backHair);
  // fringe: a soft wedge over the brow, cut slightly to one side
  const fringe = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.05, 18, 10, FRONT - 0.72, 1.44, 0, Math.PI * 0.34),
    hairMat,
  );
  fringe.position.set(0.004, CY + 0.020, 0.002);
  fringe.rotation.set(0.16, 0.08, 0.05);
  head.add(fringe);
  // mass at the back of the skull, so the silhouette is not a helmet
  const backMass = new THREE.Mesh(new THREE.SphereGeometry(R * 0.94, 16, 12), hairMat);
  backMass.position.set(0, CY - 0.006, -0.026);
  backMass.scale.set(0.96, 1.02, 0.82);
  head.add(backMass);
  // the fringe is cut into locks with a part to one side
  const lockSpec = [
    { x: -0.042, y: CY + 0.008, rz: 0.62, ry: -0.34, len: 0.050, r: 0.011 },
    { x: -0.018, y: CY + 0.024, rz: 0.24, ry: -0.14, len: 0.058, r: 0.012 },
    { x: 0.008, y: CY + 0.026, rz: -0.10, ry: 0.10, len: 0.056, r: 0.012 },
    { x: 0.034, y: CY + 0.012, rz: -0.52, ry: 0.32, len: 0.048, r: 0.011 },
  ];
  for (const spec of lockSpec) {
    const lock = new THREE.Mesh(new THREE.CapsuleGeometry(spec.r, spec.len, 3, 8), hairMat);
    lock.position.set(spec.x, spec.y + 0.006, R * 0.84);
    lock.rotation.set(0.16, spec.ry, spec.rz);
    lock.scale.set(1, 1, 0.8);
    head.add(lock);
  }

  // volume at the sides so the head is not a ball
  for (const sgn of [1, -1]) {
    const side = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 10), hairMat);
    side.position.set(0.062 * sgn, CY - 0.006, -0.008);
    side.scale.set(0.9, 1.25, 1.1);
    head.add(side);
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), skinMat);
    ear.position.set(0.070 * sgn, CY - 0.004, -0.004);
    ear.scale.set(0.5, 1, 0.8);
    head.add(ear);
  }
  if (girl) {
    // hair falling past the jaw to the shoulders, back and sides only
    const fall = new THREE.Mesh(
      new THREE.CylinderGeometry(R * 0.99, R * 1.06, hairLength, 18, 1, true, FRONT + gap / 2, Math.PI * 2 - gap),
      hairMat,
    );
    fall.position.set(0, CY - hairLength / 2 + 0.004, -0.004);
    fall.material.side = THREE.DoubleSide;
    head.add(fall);
    for (const sgn of [1, -1]) {
      const lock = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, hairLength * 0.9, 4, 9), hairMat);
      lock.position.set(0.066 * sgn, CY - hairLength * 0.55, 0.020);
      lock.rotation.z = 0.05 * sgn;
      head.add(lock);
    }
  }

  // face: two dark eyes and nothing else. At street distance anything more reads as
  // a mask, and a player only ever sees him from behind.
  const eyeMat = std(0x241a14, { roughness: 0.35 });
  for (const sgn of [1, -1]) {
    const eye = addMesh(head, new THREE.SphereGeometry(0.0105, 10, 8), eyeMat, CY + 0.010, 0.026 * sgn, R * 0.90);
    eye.scale.set(1, 1.06, 0.55);
  }

  // arms, hanging with a slight bend at the elbow
  function arm(side) {
    const s = side === 'L' ? 1 : -1;
    const shoulder = joint(torso, `shoulder${side}`, 0.088 * s, 0.258, 0);
    shoulder.rotation.z = 0.09 * s;
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.027, 0.12, 3, 9), topMat);
    upper.position.y = -0.082;
    shoulder.add(upper);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.029, 0.022, 12), trimMat);
    cuff.position.y = -0.158;
    shoulder.add(cuff);
    const elbow = joint(shoulder, `elbow${side}`, 0, -0.165, 0);
    elbow.rotation.x = 0.16;
    const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.10, 3, 9), skinMat);
    fore.position.y = -0.072;
    elbow.add(fore);
    // hand: palm, four fingers and a thumb, hanging open
    const hand = new THREE.Group();
    hand.name = `hand${side}`;
    hand.position.y = -0.140;
    const palm = new THREE.Mesh(new THREE.CapsuleGeometry(0.0165, 0.026, 3, 8), skinMat);
    palm.position.y = -0.012;
    palm.scale.set(1.05, 1, 0.62);
    hand.add(palm);
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.0055, 0.028, 2, 6), skinMat);
      f.position.set(-0.0105 + i * 0.0072, -0.044, 0.001);
      f.rotation.z = (i - 1.5) * 0.06;
      f.rotation.x = 0.10;
      hand.add(f);
    }
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.0065, 0.022, 2, 6), skinMat);
    thumb.position.set(0.017, -0.022, 0.006);
    thumb.rotation.z = -0.95;
    hand.add(thumb);
    elbow.add(hand);
    return { shoulder, elbow };
  }
  arm('L');
  arm('R');

  // legs
  function leg(side) {
    const s = side === 'L' ? 1 : -1;
    const hip = joint(hips, `hip${side}`, 0.046 * s, -0.02, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.040, 0.20, 3, 9), girl ? skinMat : lowerMat);
    thigh.position.y = -0.12;
    hip.add(thigh);
    if (!girl) {
      const legHem = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.036, 0.020, 12), lowerTrim);
      legHem.position.y = -0.255;
      hip.add(legHem);
    }
    const knee = joint(hip, `knee${side}`, 0, -0.28, 0);
    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.20, 3, 9), skinMat);
    shin.position.y = -0.11;
    knee.add(shin);
    const ankle = joint(knee, `ankle${side}`, 0, -0.28, 0);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.070, 0.045, 0.125), shoeMat);
    foot.position.set(0, -0.014, 0.028);
    ankle.add(foot);
    return { hip, knee, ankle };
  }
  leg('L');
  leg('R');

  // satchel on the right hip
  if (bag) {
    const bagMat = std(bag, { roughness: 0.7 });
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.34, 0.03), bagMat);
    strap.position.set(0.02, 0.16, 0.06);
    strap.rotation.z = -0.55;
    torso.add(strap);
    const sack = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.13, 0.07), bagMat);
    sack.position.set(0.16, -0.06, 0.02);
    sack.rotation.z = -0.08;
    hips.add(sack);
  }

  // soft contact shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.34, 18),
    new THREE.MeshBasicMaterial({ color: 0x2b1b3a, transparent: true, opacity: 0.22, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.015;
  root.add(shadow);

  root.scale.setScalar(height);

  const mixer = new THREE.AnimationMixer(body);
  const clips = makeClips();
  const actions = {
    idle: mixer.clipAction(clips.idle),
    walk: mixer.clipAction(clips.walk),
    run: mixer.clipAction(clips.run),
  };
  actions.idle.play();

  let current = 'idle';
  function play(name, fade = 0.18) {
    if (current === name) return;
    const next = actions[name];
    if (!next) return;
    const prev = actions[current];
    next.reset();
    next.setEffectiveWeight(1);
    next.play();
    if (prev) prev.crossFadeTo(next, fade, false);
    current = name;
  }

  return { root, mixer, actions, play, get current() { return current; }, shadow };
}

// --- animation clips -------------------------------------------------------
// Track names bind to the joint groups above; the same clips serve every character.
function q(name, prop, times, values) {
  const v = [];
  values.forEach((val) => v.push(val));
  return new THREE.NumberKeyframeTrack(`${name}.${prop}`, times, v);
}

function makeClips() {
  const T = [0, 0.25, 0.5, 0.75, 1];

  // nine keys per stride: heel strike, weight over the foot, toe off, swing through
  const W = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1];
  const shift = (arr) => arr.slice(4, 8).concat(arr.slice(0, 5));
  const hipL = [0.60, 0.44, 0.18, -0.16, -0.44, -0.20, 0.08, 0.42, 0.60];
  const hipR = shift(hipL);
  const kneeL = [0.10, 0.16, 0.12, 0.26, 0.52, 0.95, 0.72, 0.22, 0.10];
  const kneeR = shift(kneeL);
  const ankleL = [-0.16, 0.02, 0.06, 0.20, 0.38, -0.10, -0.22, -0.16, -0.16];
  const ankleR = shift(ankleL);
  const shoulderL = [-0.34, -0.20, -0.02, 0.18, 0.34, 0.20, 0.02, -0.18, -0.34];
  const shoulderR = shift(shoulderL);
  const elbowL = [-0.30, -0.24, -0.20, -0.26, -0.34, -0.40, -0.42, -0.36, -0.30];
  const elbowR = shift(elbowL);
  const bob = [0.598, 0.614, 0.606, 0.594, 0.598, 0.614, 0.606, 0.594, 0.598];
  const sway = [0.03, 0.012, 0.0, -0.012, -0.03, -0.012, 0.0, 0.012, 0.03];

  const walk = new THREE.AnimationClip('walk', 0.95, [
    q('hipL', 'rotation[x]', W, hipL),
    q('hipR', 'rotation[x]', W, hipR),
    q('kneeL', 'rotation[x]', W, kneeL),
    q('kneeR', 'rotation[x]', W, kneeR),
    q('ankleL', 'rotation[x]', W, ankleL),
    q('ankleR', 'rotation[x]', W, ankleR),
    q('shoulderL', 'rotation[x]', W, shoulderL),
    q('shoulderR', 'rotation[x]', W, shoulderR),
    q('elbowL', 'rotation[x]', W, elbowL),
    q('elbowR', 'rotation[x]', W, elbowR),
    q('hips', 'position[y]', W, bob),
    q('hips', 'rotation[z]', W, sway),
    q('torso', 'rotation[y]', W, [0.07, 0.035, 0, -0.035, -0.07, -0.035, 0, 0.035, 0.07]),
    q('torso', 'rotation[x]', W, [0.03, 0.03, 0.03, 0.03, 0.03, 0.03, 0.03, 0.03, 0.03]),
    q('head', 'rotation[y]', W, [-0.04, -0.02, 0, 0.02, 0.04, 0.02, 0, -0.02, -0.04]),
  ]);

  const run = new THREE.AnimationClip('run', 0.62, [
    q('hipL', 'rotation[x]', T, [0.85, 0, -0.85, 0, 0.85]),
    q('hipR', 'rotation[x]', T, [-0.85, 0, 0.85, 0, -0.85]),
    q('kneeL', 'rotation[x]', T, [0.2, 0.15, 0.7, 1.5, 0.2]),
    q('kneeR', 'rotation[x]', T, [0.7, 1.5, 0.2, 0.15, 0.7]),
    q('shoulderL', 'rotation[x]', T, [-0.8, 0, 0.8, 0, -0.8]),
    q('shoulderR', 'rotation[x]', T, [0.8, 0, -0.8, 0, 0.8]),
    q('elbowL', 'rotation[x]', T, [-1.2, -1.0, -1.2, -1.4, -1.2]),
    q('elbowR', 'rotation[x]', T, [-1.2, -1.4, -1.2, -1.0, -1.2]),
    q('hips', 'position[y]', T, [0.6, 0.65, 0.6, 0.65, 0.6]),
    q('torso', 'rotation[x]', T, [0.16, 0.16, 0.16, 0.16, 0.16]),
    q('torso', 'rotation[z]', T, [0.07, 0, -0.07, 0, 0.07]),
    q('head', 'rotation[x]', T, [-0.1, -0.1, -0.1, -0.1, -0.1]),
  ]);

  const idle = new THREE.AnimationClip('idle', 3.6, [
    q('torso', 'rotation[x]', [0, 1.8, 3.6], [0.02, 0.05, 0.02]),
    q('head', 'rotation[y]', [0, 1.2, 2.4, 3.6], [0.05, -0.08, 0.06, 0.05]),
    q('shoulderL', 'rotation[x]', [0, 1.8, 3.6], [-0.06, 0.02, -0.06]),
    q('shoulderR', 'rotation[x]', [0, 1.8, 3.6], [-0.06, 0.02, -0.06]),
    q('hips', 'position[y]', [0, 1.8, 3.6], [0.6, 0.606, 0.6]),
  ]);

  return { walk, run, idle };
}
