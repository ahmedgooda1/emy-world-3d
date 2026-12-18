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

  const hips = joint(body, 'hips', 0, 0.60, 0);
  const torso = joint(hips, 'torso', 0, 0, 0);

  // torso / bodice
  const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.16, 3, 10), topMat);
  chest.position.y = 0.15;
  chest.scale.set(1, 1, 0.8);
  torso.add(chest);

  // dress skirt (or shorts for the boy)
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.21, 0.26, 12, 1, true), lowerMat);
  skirt.position.y = -0.10;
  skirt.material.side = THREE.DoubleSide;
  hips.add(skirt);

  // neck + head
  const neck = joint(torso, 'neck', 0, 0.30, 0);
  addMesh(neck, new THREE.CylinderGeometry(0.035, 0.04, 0.05, 8), skinMat, 0.01);
  const head = joint(neck, 'head', 0, 0.10, 0);
  addMesh(head, new THREE.SphereGeometry(0.145, 18, 14), skinMat, 0.07);

  // hair: a cap that wraps the back and sides only, so the face stays open
  const FRONT = Math.PI / 2; // +z is the face side of the sphere
  const gap = 1.55;
  // crown: a full skull cap, stopping just above the brows at the front
  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(0.152, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.38),
    hairMat,
  );
  crown.position.y = 0.070;
  head.add(crown);
  // skirt: back and sides only, so the face stays open below the brow line
  const hairSkirt = new THREE.Mesh(
    new THREE.SphereGeometry(0.152, 24, 14, FRONT + gap / 2, Math.PI * 2 - gap, Math.PI * 0.28, Math.PI * 0.46),
    hairMat,
  );
  hairSkirt.position.y = 0.070;
  head.add(hairSkirt);
  // crown sheen so the top catches the low sun instead of reading as a flat black dome
  const sheenColor = new THREE.Color(hair).lerp(new THREE.Color(0xffffff), 0.34);
  const sheenMat = std(sheenColor.getHex(), { roughness: 0.55 });
  const sheen = new THREE.Mesh(
    new THREE.SphereGeometry(0.148, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.26),
    sheenMat,
  );
  sheen.position.y = 0.078;
  head.add(sheen);
  // fringe: a soft band over the forehead, stopping above the brows
  const fringe = new THREE.Mesh(
    new THREE.SphereGeometry(0.150, 18, 10, FRONT - 0.78, 1.56, 0, Math.PI * 0.30),
    hairMat,
  );
  fringe.position.set(0, 0.118, 0.004);
  fringe.rotation.x = 0.08;
  head.add(fringe);
  if (girl) {
    // chin-length hair that falls in front of the shoulders on both sides
    const sideGeo = new THREE.CapsuleGeometry(0.045, hairLength, 4, 9);
    for (const sgn of [1, -1]) {
      const side = new THREE.Mesh(sideGeo, hairMat);
      side.position.set(0.115 * sgn, 0.075 - hairLength * 0.5, 0.028);
      side.rotation.z = 0.06 * sgn;
      head.add(side);
    }
    const bob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.150, 0.158, hairLength, 18, 1, true, FRONT + gap / 2, Math.PI * 2 - gap),
      hairMat,
    );
    bob.position.set(0, 0.075 - hairLength / 2, -0.004);
    bob.material.side = THREE.DoubleSide;
    head.add(bob);
    // wavy ends at the hem, back and sides only
    const lockGeo = new THREE.CapsuleGeometry(0.028, 0.06, 3, 7);
    for (let i = 0; i < 7; i += 1) {
      const a = FRONT + gap / 2 + (i / 6) * (Math.PI * 2 - gap);
      const lock = new THREE.Mesh(lockGeo, hairMat);
      lock.position.set(-Math.cos(a) * 0.146, 0.075 - hairLength - 0.015, Math.sin(a) * 0.146);
      lock.rotation.set(0.1, 0, Math.sin(i * 1.7) * 0.2);
      lock.scale.set(1, 1 + (i % 3) * 0.16, 1);
      head.add(lock);
    }
  }

  // face: eyes with a light catch, brows, nose, mouth, all sized to read at walking distance
  const eyeWhite = std(0xf7ece2, { roughness: 0.35 });
  const eyeMat = std(C.eye, { roughness: 0.3 });
  for (const sgn of [1, -1]) {
    const socket = addMesh(head, new THREE.SphereGeometry(0.028, 10, 8), eyeWhite, 0.030, 0.028 * sgn, 0.126);
    socket.scale.set(0.85, 1, 0.55);
    const iris = addMesh(head, new THREE.SphereGeometry(0.016, 8, 6), eyeMat, 0.030, 0.034 * sgn, 0.142);
    iris.scale.set(1, 1, 0.6);
    const glint = addMesh(head, new THREE.SphereGeometry(0.006, 6, 5), std(0xffffff, { roughness: 0.2 }), 0.037, 0.040 * sgn, 0.148);
    glint.scale.set(1, 1, 0.6);
    // brow
    const brow = addMesh(head, new THREE.BoxGeometry(0.040, 0.009, 0.012), std(0x4a3123, { roughness: 1 }), 0.036, 0.030 * sgn, 0.130);
    brow.rotation.z = -0.12 * sgn;
    // cheek blush
    addMesh(head, new THREE.SphereGeometry(0.020, 8, 6), std(0xdd8b80, { roughness: 1 }), 0.030, 0.078 * sgn, 0.116);
    // ear
    addMesh(head, new THREE.SphereGeometry(0.026, 8, 6), skinMat, 0.004, 0.142 * sgn, -0.004);
  }
  // nose
  const nose = addMesh(head, new THREE.ConeGeometry(0.016, 0.040, 7), skinMat, 0.004, 0, 0.150);
  nose.rotation.x = Math.PI * 0.5;
  // mouth
  const mouth = addMesh(head, new THREE.SphereGeometry(0.024, 10, 6), std(0xa9584f, { roughness: 0.9 }), -0.052, 0, 0.128);
  mouth.scale.set(1.0, 0.32, 0.5);

  // arms
  function arm(side) {
    const s = side === 'L' ? 1 : -1;
    const shoulder = joint(torso, `shoulder${side}`, 0.115 * s, 0.245, 0);
    shoulder.rotation.z = 0.14 * s;
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.14, 3, 8), topMat);
    upper.position.y = -0.10;
    shoulder.add(upper);
    const elbow = joint(shoulder, `elbow${side}`, 0, -0.20, 0);
    const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.033, 0.12, 3, 8), skinMat);
    fore.position.y = -0.085;
    elbow.add(fore);
    addMesh(elbow, new THREE.SphereGeometry(0.042, 8, 6), skinMat, -0.175);
    return { shoulder, elbow };
  }
  arm('L');
  arm('R');

  // legs
  function leg(side) {
    const s = side === 'L' ? 1 : -1;
    const hip = joint(hips, `hip${side}`, 0.058 * s, -0.02, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.17, 3, 8), skinMat);
    thigh.position.y = -0.13;
    hip.add(thigh);
    const knee = joint(hip, `knee${side}`, 0, -0.26, 0);
    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.16, 3, 8), skinMat);
    shin.position.y = -0.10;
    knee.add(shin);
    const ankle = joint(knee, `ankle${side}`, 0, -0.26, 0);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.055, 0.14), shoeMat);
    foot.position.set(0, -0.015, 0.03);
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
