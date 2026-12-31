import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- the museum
// A real hall you walk into: floor, four walls, a ceiling, and exhibits standing in the
// middle of the room that you walk around. The painted plate hangs on the back wall as a
// framed picture, one wall of the room, instead of being the thing you stare at.

const W = 18;
const D = 17;
const H = 6;

// one material per distinct look, not one per mesh: the hall used to build a new material for
// every box and ended up with 90 of them for 141 static meshes, which is shader switching for
// nothing. Cached by colour and options so the merge below has few buckets to fill.
const matCache = new Map();
function m(color, extra = {}) {
  const key = color + '|' + JSON.stringify(extra);
  const hit = matCache.get(key);
  if (hit) return hit;
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.02, ...extra });
  matCache.set(key, mat);
  return mat;
}

let floorTex = null;
function stoneFloor() {
  if (floorTex) return floorTex;
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#9c8a70';
  g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 4; r++) {
    for (let q = 0; q < 4; q++) {
      const off = (r % 2) * 64;
      const x = q * 128 + off - 64;
      const y = r * 128;
      const shade = 168 + ((r * 5 + q * 11) % 4) * 10;
      g.fillStyle = `rgb(${shade},${shade - 16},${shade - 46})`;
      g.fillRect(x + 3, y + 3, 122, 122);
      g.fillStyle = 'rgba(120,100,74,0.35)';
      g.fillRect(x, y, 128, 3);
      g.fillRect(x, y, 3, 128);
    }
  }
  floorTex = new THREE.CanvasTexture(c);
  floorTex.colorSpace = THREE.SRGBColorSpace;
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(3, 3);
  return floorTex;
}

function displayCase(x, z, artifact) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 1.1), m(0xe4dbc8));
  plinth.position.y = 0.5;
  g.add(plinth);
  const lip = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 1.2), m(0xcbbfa6));
  lip.position.y = 1.03;
  g.add(lip);
  // glass box: a faint tint, so you see the object inside and the case reads as glass
  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(1.04, 1.0, 1.04),
    new THREE.MeshStandardMaterial({
      color: 0xdfeef2,
      transparent: true,
      opacity: 0.16,
      roughness: 0.1,
      metalness: 0.1,
      depthWrite: false,
    })
  );
  glass.position.y = 1.56;
  g.add(glass);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.05, 1.08), m(0x8a7a62));
  frame.position.y = 2.07;
  g.add(frame);
  if (artifact) {
    // a dark mat and a bigger object: at hall distance a 0.3 m trinket inside a 1 m case is a speck
    const mat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.02, 0.62), m(0x3b352c));
    mat.position.y = 1.07;
    g.add(mat);
    artifact.position.y = 1.09;
    artifact.scale.setScalar(1.9);
    g.add(artifact);
  }
  return g;
}

function artifactVase() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.34, 12), m(0xb4653a));
  body.position.y = 0.17;
  g.add(body);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 0.12, 12), m(0xa85a32));
  neck.position.y = 0.38;
  g.add(neck);
  return g;
}

function artifactStatue() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.36, 8), m(0x2f3a44));
  body.position.y = 0.18;
  g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), m(0x3a4650));
  head.position.y = 0.42;
  g.add(head);
  return g;
}

function artifactScarab() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), m(0x2f7d6a));
  body.scale.set(1, 0.6, 1.3);
  body.position.y = 0.12;
  g.add(body);
  return g;
}

function artifactBowl() {
  const g = new THREE.Group();
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.12, 0.14, 14), m(0x8a6a3a));
  bowl.position.y = 0.08;
  g.add(bowl);
  return g;
}

function plinthStatue(x, z, color, rot) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rot || 0;
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.9), m(0xd8cdb6));
  base.position.y = 0.55;
  g.add(base);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.1, 10), m(color));
  body.position.y = 1.65;
  g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), m(color));
  head.position.y = 2.32;
  g.add(head);
  return g;
}

export function buildMuseum(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2a2118);
  scene.fog = new THREE.Fog(0x2a2118, 34, 70);

  const bounds = { minX: -W / 2 + 0.6, maxX: W / 2 - 0.6, minZ: -D / 2 + 0.6, maxZ: D / 2 - 0.6 };

  // floor, ceiling
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(W, 0.2, D),
    new THREE.MeshStandardMaterial({ map: stoneFloor(), roughness: 0.95 })
  );
  floor.position.y = -0.1;
  scene.add(floor);
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(W, 0.24, D), m(0x6b5a48));
  ceiling.position.y = H;
  scene.add(ceiling);
  // a coffered ceiling: beams both ways, so the ceiling reads as a ceiling from below
  for (let i = -2; i <= 2; i++) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(W, 0.34, 0.4), m(0x5c4c3c));
    beam.position.set(0, H - 0.2, i * 3.4);
    scene.add(beam);
  }
  for (let i = -2; i <= 2; i++) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, D), m(0x5c4c3c));
    beam.position.set(i * 3.6, H - 0.22, 0);
    scene.add(beam);
  }

  // walls: light stone, so the room reads lit rather than as a black box
  const wallMat = m(0xbcaa8c);
  const dadoMat = m(0x8f7a5e);
  const wall = (w, h, d, x, y, z) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };
  wall(W, H, 0.3, 0, H / 2, -D / 2); // back
  wall(0.3, H, D, -W / 2, H / 2, 0); // left
  wall(0.3, H, D, W / 2, H / 2, 0); // right
  // front wall with the doorway
  const doorW = 3;
  [[-(W / 2 + doorW / 2) / 2, 0], [(W / 2 + doorW / 2) / 2, 0]].forEach(([x]) => {
    wall(W / 2 - doorW / 2, H, 0.3, x, H / 2, D / 2);
  });
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorW, H - 2.9, 0.3), wallMat);
  lintel.position.set(0, H - (H - 2.9) / 2, D / 2);
  scene.add(lintel);
  // the way out is a vestibule, not a white board
  addVestibule(scene, { D, doorW: 3, H });
  // a skirting band round the room, so the wall meets the floor rather than floating
  [[-W / 2 + 0.2, 0], [W / 2 - 0.2, 0]].forEach(([x]) => {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.5, D), dadoMat);
    skirt.position.set(x, 0.25, 0);
    scene.add(skirt);
  });
  const skirtBack = new THREE.Mesh(new THREE.BoxGeometry(W, 0.5, 0.12), dadoMat);
  skirtBack.position.set(0, 0.25, -D / 2 + 0.2);
  scene.add(skirtBack);
  const skirtFrontL = new THREE.Mesh(new THREE.BoxGeometry(W / 2 - doorW / 2, 0.5, 0.12), dadoMat);
  skirtFrontL.position.set(-(W / 2 + doorW / 2) / 2, 0.25, D / 2 - 0.2);
  scene.add(skirtFrontL);
  const skirtFrontR = skirtFrontL.clone();
  skirtFrontR.position.x = (W / 2 + doorW / 2) / 2;
  scene.add(skirtFrontR);

  // the street outside, seen through the doorway at street scale
  // no painted plate in the doorway: the 3D street outside is the view, and a photograph
  // of the front against low-poly walls clashes harder than a bright empty opening


  // ---------------------------------------------------------------- the plate, as a picture
  const plateW = 3.4;
  const plateH = plateW * (1200 / 960); // the painting is 4:5
  const plateY = 0.85 + plateH / 2;
  if (place.interior) {
    const tex = new THREE.TextureLoader().load(import.meta.env.BASE_URL + place.interior);
    tex.colorSpace = THREE.SRGBColorSpace;
    const pic = new THREE.Mesh(
      new THREE.PlaneGeometry(plateW, plateH),
      new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })
    );
    pic.position.set(0, plateY, -D / 2 + 0.19);
    scene.add(pic);
    // a moulding round it, so it hangs on the wall instead of being a hole in it
    const frameMat = m(0x3a2a1c, { roughness: 0.6 });
    [[0, plateH / 2 + 0.09, plateW + 0.36, 0.18], [0, -plateH / 2 - 0.09, plateW + 0.36, 0.18]].forEach(([x, y, w, h]) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), frameMat);
      bar.position.set(x, plateY + y, -D / 2 + 0.22);
      scene.add(bar);
    });
    [[-plateW / 2 - 0.09, 0], [plateW / 2 + 0.09, 0]].forEach(([x]) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.18, plateH + 0.36, 0.14), frameMat);
      bar.position.set(x, plateY, -D / 2 + 0.22);
      scene.add(bar);
    });
    // a plaque beside it
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.34, 0.05), m(0x2a2320));
    plaque.position.set(plateW / 2 + 0.9, 1.9, -D / 2 + 0.18);
    scene.add(plaque);
  }

  // ---------------------------------------------------------------- exhibits to walk around
  scene.add(displayCase(-6.4, -4.6, artifactVase()));
  scene.add(displayCase(-6.4, -1.2, artifactStatue()));
  scene.add(displayCase(6.4, -4.6, artifactScarab()));
  scene.add(displayCase(6.4, -1.2, artifactBowl()));
  scene.add(plinthStatue(-5.2, 3.4, 0x4a5560, 0.5));
  scene.add(plinthStatue(5.2, 3.4, 0x5a4a3c, -0.5));

  // the sarcophagus: the thing you walk around in the middle of the hall
  const sarc = new THREE.Group();
  sarc.position.set(0, 0, 1.6);
  const stoneDark = m(0x6d5a3e);
  const stoneMid = m(0x8d7448);
  const sarcGold = m(0xc9a45c, { metalness: 0.45, roughness: 0.45 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.35, 3.0), stoneDark);
  base.position.y = 0.18;
  sarc.add(base);
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.85, 2.7), stoneMid);
  box.position.y = 0.78;
  sarc.add(box);
  // a stepped lid, so the top is not one flat slab
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.12, 2.8), stoneDark);
  lid.position.y = 1.27;
  sarc.add(lid);
  const lidTop = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.14, 2.5), stoneMid);
  lidTop.position.y = 1.39;
  sarc.add(lidTop);
  // corner posts and a band round the body: gold against dark stone
  [[-0.52, -1.3], [0.52, -1.3], [-0.52, 1.3], [0.52, 1.3]].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.9, 0.1), sarcGold);
    post.position.set(px, 0.8, pz);
    sarc.add(post);
  });
  // two thin bands at the lid edge and the foot, not a stack that reads as drawers
  [0.42, 1.08].forEach((by) => {
    const band = new THREE.Mesh(new THREE.BoxGeometry(1.19, 0.05, 2.74), sarcGold);
    band.position.set(0, by, 0);
    sarc.add(band);
  });
  // a carved face panel at the head end, the thing that makes it a coffin
  const headPanel = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.62, 0.06), sarcGold);
  headPanel.position.set(0, 1.1, -1.36);
  sarc.add(headPanel);
  [-1, 1].forEach((sx) => {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.03, 0.03), m(0x1b1a18));
    eye.position.set(sx * 0.08, 1.16, -1.41);
    sarc.add(eye);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.02, 0.03), m(0x24406e));
    brow.position.set(sx * 0.08, 1.2, -1.41);
    sarc.add(brow);
  });
  const headNose = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.1, 0.04), stoneDark);
  headNose.position.set(0, 1.1, -1.41);
  sarc.add(headNose);
  scene.add(sarc);

  // the mask on its plinth, lit: the room's focal exhibit
  const maskGroup = new THREE.Group();
  maskGroup.position.set(0, 0, -5.8);
  const maskBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 1.1, 12), m(0xd8cdb6));
  maskBase.position.y = 0.55;
  maskGroup.add(maskBase);
  // the whole exhibit is scaled up: at play distance a life-size mask is a coin on a stand
  maskGroup.scale.setScalar(1.4);
  // the mask itself: a flat gold face plate with the marks standing proud of it, under a
  // striped crown. Everything is a slab, so it reads as a mask from across the hall.
  const gold = m(0xd9a53a, { metalness: 0.75, roughness: 0.3, emissive: 0x4a3208, emissiveIntensity: 0.4 });
  const goldDark = m(0xa87c22, { metalness: 0.7, roughness: 0.4 });
  const blue = m(0x24406e, { metalness: 0.25, roughness: 0.65 });
  // a short stand from the plinth top to the mask, so the mask is mounted, not floating
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.34, 8), goldDark);
  stand.position.set(0, 1.24, 0);
  maskGroup.add(stand);
  const face = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.54, 0.1), gold);
  face.position.set(0, 1.62, 0);
  maskGroup.add(face);
  const crown = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.26, 0.16), blue);
  crown.position.set(0, 1.94, -0.02);
  maskGroup.add(crown);
  for (let i = 0; i < 4; i++) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.26, 0.02), goldDark);
    st.position.set(-0.19 + i * 0.125, 1.94, 0.07);
    maskGroup.add(st);
  }
  // the marks sit proud of the plate face (z +0.05 is the front surface)
  [-1, 1].forEach((sx) => {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.04), m(0x1b1a18));
    eye.position.set(sx * 0.1, 1.69, 0.06);
    maskGroup.add(eye);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.03, 0.04), blue);
    brow.position.set(sx * 0.1, 1.75, 0.06);
    maskGroup.add(brow);
  });
  const nose = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.14, 0.07), goldDark);
  nose.position.set(0, 1.6, 0.07);
  maskGroup.add(nose);
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.03, 0.04), m(0x6b4a1e));
  mouth.position.set(0, 1.49, 0.06);
  maskGroup.add(mouth);
  const beard = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 0.07), blue);
  beard.position.set(0, 1.38, 0.05);
  maskGroup.add(beard);
  scene.add(maskGroup);

  // stanchions and a rope in front of the mask and the plate
  const postMat = m(0x3a3028, { metalness: 0.5, roughness: 0.5 });
  const ropeMat = m(0x7a1f28);
  for (let i = 0; i < 5; i++) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.95, 8), postMat);
    post.position.set(-3.2 + i * 1.6, 0.47, -4.3);
    scene.add(post);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), m(0xc9a45c, { metalness: 0.6, roughness: 0.4 }));
    knob.position.set(-3.2 + i * 1.6, 0.98, -4.3);
    scene.add(knob);
    if (i < 4) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 6), ropeMat);
      rope.rotation.z = Math.PI / 2;
      rope.position.set(-3.2 + i * 1.6 + 0.8, 0.86, -4.3);
      scene.add(rope);
    }
  }

  // benches along the side walls
  [-1, 1].forEach((s) => {
    const bench = new THREE.Group();
    bench.position.set(s * 7.4, 0, 5.6);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.14, 2.4), m(0x6b4a30));
    seat.position.y = 0.46;
    bench.add(seat);
    [-0.9, 0.9].forEach((z) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.44, 0.16), m(0x4a3320));
      leg.position.set(0, 0.22, z);
      bench.add(leg);
    });
    scene.add(bench);
  });

  // ---------------------------------------------------------------- light
  const hemi = new THREE.HemisphereLight(0xffe9cc, 0x6a5a4a, 1.15);
  scene.add(hemi);
  [-5.2, 0, 5.2].forEach((z) => {
    const lamp = new THREE.PointLight(0xffe2b8, 26, 20, 2);
    lamp.position.set(0, H - 0.9, z);
    scene.add(lamp);
    const fitting = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.3, 0.16, 12), m(0x3a3028));
    fitting.position.set(0, H - 0.62, z);
    scene.add(fitting);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 10, 8),
      m(0xfff0d0, { emissive: 0xffd9a0, emissiveIntensity: 1.8 })
    );
    bulb.position.set(0, H - 0.78, z);
    scene.add(bulb);
  });
  // the picture gets its own light, so it reads as a hung painting
  const plateSpot = new THREE.SpotLight(0xffe6c0, 40, 12, 0.62, 0.7, 1.6);
  plateSpot.position.set(0, H - 0.7, -4.6);
  plateSpot.target.position.set(0, plateY, -D / 2);
  scene.add(plateSpot);
  scene.add(plateSpot.target);
  // and the mask
  const maskSpot = new THREE.SpotLight(0xffdca0, 34, 10, 0.5, 0.75, 1.6);
  maskSpot.position.set(0, H - 0.8, -3.6);
  maskSpot.target.position.set(0, 1.5, -5.8);
  scene.add(maskSpot);
  scene.add(maskSpot.target);

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -4.0);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.0, 0.07, 8, 26),
    m(0xffd98a, { emissive: 0xffd98a, emissiveIntensity: 0.5 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.05;
  hotspot.add(ring);
  // the ring read as a pale stain on the floor, not as light: keep the hotspot for gameplay,
  // never draw it
  hotspot.visible = false;
  scene.add(hotspot);

  // ---------------------------------------------------------------- merge the static hall
  // The room is built from ~140 separate small meshes. They never move, so bake them into one
  // mesh per material: same pixels, a fraction of the draw calls. The mask turns and the
  // hotspot ring pulses, so both are left alone.
  const moving = new Set();
  maskGroup.traverse((o) => moving.add(o));
  hotspot.traverse((o) => moving.add(o));
  scene.updateMatrixWorld(true);
  const buckets = new Map();
  const eaten = [];
  scene.traverse((o) => {
    if (!o.isMesh || moving.has(o) || !o.geometry || !o.material || Array.isArray(o.material)) return;
    if (o === hotspot || o.userData.keep) return;
    const key = o.material.uuid;
    if (!buckets.has(key)) buckets.set(key, { mat: o.material, geos: [] });
    buckets.get(key).geos.push(o.geometry.clone().applyMatrix4(o.matrixWorld));
    eaten.push(o);
  });
  for (const o of eaten) if (o.parent) o.parent.remove(o);
  for (const { mat, geos } of buckets.values()) {
    const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
    if (!merged) {
      // attributes did not line up: put them back rather than lose the room
      geos.forEach((g) => scene.add(new THREE.Mesh(g, mat)));
      continue;
    }
    scene.add(new THREE.Mesh(merged, mat));
  }

  let t = 0;
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 3) * 0.04);
    maskGroup.rotation.y = Math.sin(t * 0.6) * 0.18;
  };

  return {
    scene,
    bounds,
    camDist: 8.5,
    // the hall's middle is the sarcophagus (z 0.25..2.95), so the default spawn at (0, 1.6)
    // put the player inside the coffin on entering. Spawn just inside the door, facing the hall.
    spawn: { x: 0, z: 5.2, yaw: Math.PI },
    hotspot: { x: 0, z: -4.0, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.2, r: 1.6 },
    update,
  };
}
