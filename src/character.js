import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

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
  // buttons on the placket: without them the strip read as a seam running down the chest
  const buttonMat = std(0x2f2a26, { roughness: 0.4 });
  for (let i = 0; i < 3; i++) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 10, 8), buttonMat);
    btn.position.set(0, 0.190 + i * 0.033, 0.075);
    btn.scale.set(1, 1, 0.55);
    torso.add(btn);
  }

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
    // the band has to sit outside the pleat peaks, or the skirt's top edge scallops through it
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.099, 0.096, 0.040, 28), lowerTrim);
    band.position.y = 0.014;
    hips.add(band);
    const hemRing = new THREE.Mesh(new THREE.TorusGeometry(0.169, 0.006, 6, 28), lowerTrim);
    hemRing.rotation.x = Math.PI / 2;
    hemRing.position.y = -0.252;
    hips.add(hemRing);
  } else {
    // the shorts' top edge sat within a thousandth of the shirt hem and the two surfaces
    // fought, which read as a speckled white band at the waist. Tucked inside instead.
    const shorts = new THREE.Mesh(new THREE.CylinderGeometry(0.079, 0.098, 0.17, 14), lowerMat);
    shorts.position.y = -0.072;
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

  // hair: one continuous mass. The separate side blobs read as earmuffs hanging beside
  // the head, so the cap wraps the sides and meets the back mass with no seam.
  const FRONT = Math.PI / 2;
  const gap = 1.5;
  // the top of the head is covered all the way round; only the face below the hairline is open
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.045, 30, 20, 0, Math.PI * 2, 0, Math.PI * 0.30),
    hairMat,
  );
  cap.position.y = CY + 0.001;
  cap.scale.set(0.94, 1.06, 0.97);
  head.add(cap);
  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.045, 30, 20, FRONT + gap / 2, Math.PI * 2 - gap, Math.PI * 0.26, Math.PI * 0.20),
    hairMat,
  );
  crown.position.y = CY + 0.001;
  crown.scale.set(0.94, 1.06, 0.97);
  head.add(crown);
  const backHair = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.045, 30, 20, FRONT + gap / 2, Math.PI * 2 - gap, Math.PI * 0.40, Math.PI * 0.46),
    hairMat,
  );
  backHair.position.y = CY;
  backHair.scale.set(0.94, 1.06, 0.97);
  head.add(backHair);
  // the fringe overlaps the forehead instead of sitting on it like a cap
  const fringe = new THREE.Mesh(new THREE.SphereGeometry(R * 0.86, 26, 16), hairMat);
  fringe.position.set(0, CY + 0.029, 0.020);
  fringe.scale.set(1.06, 0.40, 1.00);
  fringe.rotation.x = -0.22;
  head.add(fringe);
  for (const sgn of [1, -1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), skinMat);
    ear.position.set(0.070 * sgn, CY - 0.004, -0.004);
    ear.scale.set(0.5, 1, 0.8);
    head.add(ear);
  }
  if (girl) {
    // a bob: one egg-shaped mass from the crown to below the jaw, open at the face
    const bobLen = Math.PI * (0.72 + hairLength * 2.2);
    const bob = new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.99, 30, 24, FRONT + gap / 2, Math.PI * 2 - gap, 0, bobLen),
      hairMat,
    );
    bob.position.set(0, CY - 0.004, -0.010);
    bob.scale.set(1.0, 1.42, 1.03);
    bob.material.side = THREE.DoubleSide;
    head.add(bob);
  }

  // the face, built in layers: a socket shadow, an eyeball with an iris and a highlight, an
  // upper lid overhanging it, a brow with a shadow beneath, a nose with a bridge and a tip,
  // and lips with a seam. Two dark dots on a flat oval read as a doll.
  const faceZ = (x, y) => {
    const nx = x / 0.0675;
    const ny = (y - CY) / 0.0795;
    return 0.0705 * Math.sqrt(Math.max(0.02, 1 - nx * nx - ny * ny));
  };
  const scleraMat = std(0xf6f1e7, { roughness: 0.26 });
  const irisMat = std(0x4a2f1c, { roughness: 0.22 });
  const pupilMat = std(0x1a0f08, { roughness: 0.18 });
  const glintMat = std(0xfffdf8, { roughness: 0.08 });
  const browMat = std(0x2b1a10, { roughness: 0.5 });
  const lipMat = std(new THREE.Color(skin).multiplyScalar(0.90).getHex(), { roughness: 0.6 });
  const lipDark = std(new THREE.Color(skin).multiplyScalar(0.46).getHex(), { roughness: 0.65 });
  const skinShadow = std(new THREE.Color(skin).multiplyScalar(0.84).getHex(), { roughness: 0.8 });

  const EYE_Y = CY + 0.009;
  const EYE_X = 0.027;
  for (const sgn of [1, -1]) {
    const ex = EYE_X * sgn;
    const ez = faceZ(EYE_X, EYE_Y) - 0.0075;
    const socket = addMesh(head, new THREE.SphereGeometry(0.0185, 14, 10), skinShadow, EYE_Y + 0.001, ex, ez - 0.006);
    socket.scale.set(1.05, 0.86, 0.50);
    // the eyes are sized to read from four metres away: at a phone's field of view the old
    // ones were under two pixels and the face came out blank
    const ball = addMesh(head, new THREE.SphereGeometry(0.0155, 16, 12), scleraMat, EYE_Y, ex, ez);
    ball.scale.set(1.0, 0.86, 0.56);
    const iris = addMesh(head, new THREE.SphereGeometry(0.0090, 14, 12), irisMat, EYE_Y - 0.0004, ex, ez + 0.0145);
    iris.scale.set(1, 1, 0.35);
    const pupil = addMesh(head, new THREE.SphereGeometry(0.0050, 12, 10), pupilMat, EYE_Y - 0.0004, ex, ez + 0.0170);
    pupil.scale.set(1, 1, 0.30);
    const glint = addMesh(head, new THREE.SphereGeometry(0.0022, 8, 8), glintMat, EYE_Y + 0.0040, ex - 0.0030, ez + 0.0182);
    glint.scale.set(1, 1, 0.6);
    const lid = addMesh(
      head,
      new THREE.SphereGeometry(0.0136, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.46),
      skinMat,
      EYE_Y + 0.0016,
      ex,
      ez + 0.0012,
    );
    lid.scale.set(1.08, 0.92, 0.74);
    lid.rotation.x = -0.44;
    const shade = addMesh(head, new THREE.SphereGeometry(0.0135, 12, 10), skinShadow, EYE_Y + 0.0135, ex, ez + 0.002);
    shade.scale.set(1.15, 0.34, 0.42);
    // a lash line over the eye, so the eye has a top edge and does not read as a pale disc
    const lash = addMesh(head, new THREE.TorusGeometry(0.0138, 0.0019, 5, 14, Math.PI * 0.95), browMat, EYE_Y + 0.0092, ex, ez + 0.0062);
    lash.rotation.z = Math.PI * 0.04;
    const brow = addMesh(head, new THREE.TorusGeometry(0.0114, 0.0024, 5, 12, Math.PI * 0.62), browMat, EYE_Y + 0.0182, ex, ez + 0.0015);
    brow.scale.set(1.25, 1.0, 0.55);
    brow.rotation.z = Math.PI * 0.19;
  }
  // nose: a bridge down from the brow line, a rounded tip, and a shadow under it
  const noseZ = faceZ(0, CY + 0.002);
  const bridge = addMesh(head, new THREE.CapsuleGeometry(0.0055, 0.020, 3, 8), skinMat, CY - 0.004, 0, noseZ - 0.001);
  bridge.scale.set(0.9, 1, 0.8);
  const tip = addMesh(head, new THREE.SphereGeometry(0.0066, 14, 12), skinMat, CY - 0.0155, 0, noseZ + 0.0025);
  tip.scale.set(1.30, 0.52, 0.85);
  const nostril = addMesh(head, new THREE.SphereGeometry(0.0072, 10, 8), skinShadow, CY - 0.0225, 0, noseZ + 0.001);
  nostril.scale.set(1.15, 0.40, 0.60);
  // mouth: two lips with a darker seam between them, corners lifted a touch
  const mouthY = CY - 0.0335;
  const mouthZ = faceZ(0, mouthY) - 0.001;
  const upLip = addMesh(head, new THREE.SphereGeometry(0.0105, 14, 12), lipMat, mouthY + 0.0022, 0, mouthZ + 0.001);
  upLip.scale.set(1.36, 0.21, 0.28);
  const loLip = addMesh(head, new THREE.SphereGeometry(0.0105, 14, 12), lipMat, mouthY - 0.0026, 0, mouthZ + 0.0015);
  loLip.scale.set(1.24, 0.26, 0.30);
  const seam = addMesh(head, new THREE.BoxGeometry(0.0300, 0.0034, 0.005), lipDark, mouthY, 0, mouthZ + 0.0026);
  for (const sgn of [1, -1]) {
    const corner = addMesh(head, new THREE.SphereGeometry(0.0037, 8, 8), lipDark, mouthY + 0.0016, 0.0148 * sgn, mouthZ + 0.0015);
    corner.scale.set(1, 0.7, 0.6);
  }

  // arms, hanging with a slight bend at the elbow
  function arm(side) {
    const s = side === 'L' ? 1 : -1;
    const shoulder = joint(torso, `shoulder${side}`, 0.086 * s, 0.252, 0);
    shoulder.rotation.z = 0.13 * s;
    // a deltoid cap in the shirt colour, so the arm grows out of the shoulder instead of
    // hanging beside it as a separate tube
    const deltoid = new THREE.Mesh(new THREE.SphereGeometry(0.032, 16, 12), topMat);
    deltoid.position.set(0, 0.004, 0);
    deltoid.scale.set(1.15, 0.95, 1.05);
    shoulder.add(deltoid);
    // a short sleeve ending above the elbow, with a rolled cuff, so a bare forearm shows below
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.085, 3, 10), topMat);
    upper.position.y = -0.062;
    shoulder.add(upper);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.0315, 0.0305, 0.028, 14), trimMat);
    cuff.position.y = -0.114;
    shoulder.add(cuff);
    const elbow = joint(shoulder, `elbow${side}`, 0, -0.126, 0);
    elbow.rotation.x = 0.16;
    const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.0235, 0.105, 3, 10), skinMat);
    fore.position.y = -0.078;
    elbow.add(fore);
    // hand: palm, four fingers and a thumb, hanging open
    const hand = new THREE.Group();
    hand.name = `hand${side}`;
    hand.position.y = -0.152;
    const palm = new THREE.Mesh(new THREE.CapsuleGeometry(0.0195, 0.030, 3, 10), skinMat);
    palm.position.y = -0.014;
    palm.scale.set(1.05, 1, 0.66);
    hand.add(palm);
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.0062, 0.032, 2, 6), skinMat);
      f.position.set(-0.0125 + i * 0.0086, -0.050, 0.001);
      f.rotation.z = (i - 1.5) * 0.06;
      f.rotation.x = 0.10;
      hand.add(f);
    }
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.0072, 0.024, 2, 6), skinMat);
    thumb.position.set(0.020, -0.026, 0.007);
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

  // satchel on the right hip: one strap that runs over the left shoulder, down the chest
  // and the back, and ends at the bag. A single short box on the chest stopped at the waist
  // and read as a broken strap with a separate wedge below it.
  if (bag) {
    const bagMat = std(bag, { roughness: 0.7 });
    const strapGeo = new THREE.BoxGeometry(0.036, 0.36, 0.018);
    const front = new THREE.Mesh(strapGeo, bagMat);
    front.position.set(0.046, 0.148, 0.061);
    front.rotation.z = -0.60;
    front.rotation.x = 0.04;
    torso.add(front);
    const back = new THREE.Mesh(strapGeo, bagMat);
    back.position.set(0.046, 0.148, -0.061);
    back.rotation.z = 0.60;
    back.rotation.x = -0.04;
    torso.add(back);
    // over the shoulder, joining the two runs so there is no break at the top
    const over = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.022, 0.15), bagMat);
    over.position.set(-0.057, 0.297, 0);
    over.rotation.z = 0.06;
    torso.add(over);
    const sack = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.13, 0.07), bagMat);
    sack.position.set(0.155, -0.055, -0.015);
    sack.rotation.z = -0.08;
    hips.add(sack);
    // the bag's top edge, so the strap meets a lip instead of vanishing into the box
    const flap = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.045, 0.075), bagMat);
    flap.position.set(0.155, 0.008, -0.015);
    flap.rotation.z = -0.08;
    hips.add(flap);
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

  // ---------------------------------------------------------------- merge inside each joint
  // A character is ~78 small meshes: a face alone is socket, ball, iris, pupil, glint, lid,
  // shade, lash and brow per eye. They are welded to their joint and never move on their own,
  // so bake each joint's direct meshes into one mesh per material. The joint keeps its own
  // transform and the clips keep driving it, so the walk and the idle are untouched: only the
  // number of draw calls changes.
  (function weldJoints(node) {
    const groups = [];
    node.traverse((o) => groups.push(o));
    for (const g of groups) {
      const kids = g.children.filter((c) => c.isMesh && c.geometry && !Array.isArray(c.material));
      if (kids.length < 2) continue;
      const buckets = new Map();
      for (const k of kids) {
        k.updateMatrix();
        const key = k.material.uuid;
        if (!buckets.has(key)) buckets.set(key, { mat: k.material, geos: [] });
        buckets.get(key).geos.push(k.geometry.clone().applyMatrix4(k.matrix));
      }
      for (const k of kids) g.remove(k);
      for (const { mat, geos } of buckets.values()) {
        const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
        if (!merged) {
          geos.forEach((geo) => g.add(new THREE.Mesh(geo, mat)));
          continue;
        }
        g.add(new THREE.Mesh(merged, mat));
      }
    }
  })(root);

  const mixer = new THREE.AnimationMixer(body);
  const clips = makeClips();
  const actions = {
    idle: mixer.clipAction(clips.idle),
    walk: mixer.clipAction(clips.walk),
    run: mixer.clipAction(clips.run),
    sit: mixer.clipAction(clips.sit),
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

  // sitting: hips folded, knees down, hands resting forward. Used for the passenger seat, so the
  // character does not stand up through the car roof.
  const sit = new THREE.AnimationClip('sit', 2.4, [
    q('hipL', 'rotation[x]', [0, 1.2, 2.4], [-1.42, -1.44, -1.42]),
    q('hipR', 'rotation[x]', [0, 1.2, 2.4], [-1.42, -1.44, -1.42]),
    q('kneeL', 'rotation[x]', [0, 1.2, 2.4], [1.46, 1.44, 1.46]),
    q('kneeR', 'rotation[x]', [0, 1.2, 2.4], [1.46, 1.44, 1.46]),
    q('ankleL', 'rotation[x]', [0, 1.2, 2.4], [0.06, 0.06, 0.06]),
    q('ankleR', 'rotation[x]', [0, 1.2, 2.4], [0.06, 0.06, 0.06]),
    q('shoulderL', 'rotation[x]', [0, 1.2, 2.4], [-0.42, -0.40, -0.42]),
    q('shoulderR', 'rotation[x]', [0, 1.2, 2.4], [-0.42, -0.40, -0.42]),
    q('elbowL', 'rotation[x]', [0, 1.2, 2.4], [-0.55, -0.52, -0.55]),
    q('elbowR', 'rotation[x]', [0, 1.2, 2.4], [-0.55, -0.52, -0.55]),
    q('hips', 'position[y]', [0, 1.2, 2.4], [0.40, 0.402, 0.40]),
    q('torso', 'rotation[x]', [0, 1.2, 2.4], [0.06, 0.07, 0.06]),
    q('head', 'rotation[y]', [0, 1.2, 2.4], [0.06, -0.05, 0.06]),
  ]);

  return { walk, run, idle, sit };
}
