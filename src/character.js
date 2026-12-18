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

  const skinMat = std(skin);
  const hairMat = std(hair, { roughness: 0.9 });
  const topMat = std(top);
  const lowerMat = std(lower);
  const shoeMat = std(shoe, { roughness: 0.6 });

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
  // collar
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.055, 0.045, 14), topMat);
  collar.position.y = 0.286;
  torso.add(collar);

  // hips: skirt for the girl, shorts for the boy
  if (girl) {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.155, 0.26, 18, 1, true), lowerMat);
    skirt.position.y = -0.115;
    skirt.material.side = THREE.DoubleSide;
    hips.add(skirt);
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

  // face: two dark eyes, nothing else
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
    const elbow = joint(shoulder, `elbow${side}`, 0, -0.165, 0);
    elbow.rotation.x = 0.16;
    const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.10, 3, 9), skinMat);
    fore.position.y = -0.072;
    elbow.add(fore);
    const hand = addMesh(elbow, new THREE.SphereGeometry(0.030, 10, 8), skinMat, -0.145);
    hand.scale.set(0.85, 1.1, 0.7);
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

  const walk = new THREE.AnimationClip('walk', 0.95, [
    q('hipL', 'rotation[x]', T, [0.5, 0, -0.5, 0, 0.5]),
    q('hipR', 'rotation[x]', T, [-0.5, 0, 0.5, 0, -0.5]),
    q('kneeL', 'rotation[x]', T, [0.08, 0.06, 0.3, 0.85, 0.08]),
    q('kneeR', 'rotation[x]', T, [0.3, 0.85, 0.08, 0.06, 0.3]),
    q('shoulderL', 'rotation[x]', T, [-0.42, 0, 0.42, 0, -0.42]),
    q('shoulderR', 'rotation[x]', T, [0.42, 0, -0.42, 0, 0.42]),
    q('elbowL', 'rotation[x]', T, [-0.28, -0.14, -0.28, -0.42, -0.28]),
    q('elbowR', 'rotation[x]', T, [-0.28, -0.42, -0.28, -0.14, -0.28]),
    q('hips', 'position[y]', T, [0.6, 0.622, 0.6, 0.622, 0.6]),
    q('torso', 'rotation[z]', T, [0.045, 0, -0.045, 0, 0.045]),
    q('torso', 'rotation[y]', T, [-0.06, 0, 0.06, 0, -0.06]),
    q('head', 'rotation[z]', T, [-0.03, 0, 0.03, 0, -0.03]),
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
