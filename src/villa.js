import * as THREE from 'three';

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
  width: 24,
  streetZ: 20,
  houseFrontZ: 8,
  gateHalf: 2.24,
  gateTop: 5.03,
  plateCropBottom: 0.166, // the painted pavement strip along the bottom of the plate
};

function mat(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.02, ...extra });
}

function box(w, h, d, color, extra) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, extra));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

let pavingTex = null;
function paving() {
  if (pavingTex) return pavingTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#b9a684';
  g.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) {
    for (let q = 0; q < 4; q++) {
      const off = (r % 2) * 32;
      const x = q * 64 + off - 32;
      const y = r * 64;
      const shade = 176 + ((r * 7 + q * 5) % 4) * 9;
      g.fillStyle = `rgb(${shade},${shade - 18},${shade - 52})`;
      g.fillRect(x + 2, y + 2, 60, 60);
      g.fillStyle = 'rgba(120,100,74,0.35)';
      g.fillRect(x, y, 64, 2);
      g.fillRect(x, y, 2, 64);
    }
  }
  pavingTex = new THREE.CanvasTexture(c);
  pavingTex.colorSpace = THREE.SRGBColorSpace;
  pavingTex.wrapS = pavingTex.wrapT = THREE.RepeatWrapping;
  pavingTex.repeat.set(5, 5);
  return pavingTex;
}

let mosaicTex = null;
function mosaic() {
  if (mosaicTex) return mosaicTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#d8c7a4';
  g.fillRect(0, 0, 128, 128);
  const cols = ['#3a6f8a', '#8a3a4a', '#d8c7a4', '#2f5a48'];
  for (let i = 0; i < 128; i += 8) {
    for (let j = 0; j < 128; j += 8) {
      g.fillStyle = cols[(i / 8 + j / 8) % cols.length];
      g.fillRect(i + 1, j + 1, 6, 6);
    }
  }
  mosaicTex = new THREE.CanvasTexture(c);
  mosaicTex.colorSpace = THREE.SRGBColorSpace;
  mosaicTex.wrapS = mosaicTex.wrapT = THREE.RepeatWrapping;
  mosaicTex.repeat.set(8, 2);
  return mosaicTex;
}

function palmAt(x, z, height = 6) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, height, 8), mat(0x8a6a44));
  trunk.position.y = height / 2;
  trunk.castShadow = true;
  g.add(trunk);
  const leafMat = mat(0x3f6b3a);
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.34, 2.6, 4), leafMat);
    const a = (i / 7) * Math.PI * 2;
    leaf.position.set(Math.cos(a) * 1.0, height + 0.35, Math.sin(a) * 1.0);
    leaf.rotation.z = Math.cos(a) * 0.9;
    leaf.rotation.x = -Math.sin(a) * 0.9;
    leaf.castShadow = true;
    g.add(leaf);
  }
  return g;
}

export function buildVilla({ group, addCollider, toWorld }) {
  const { width, streetZ, houseFrontZ, gateHalf, gateTop } = VILLA;
  const halfW = width / 2;

  // ---------------------------------------------------------------- the painted front
  // The plate is the whole frontage: villa, courtyard wall and the open gate. The gate is cut
  // out of it as three panels, so the hole in the wall is the hole in the painting.
  const plateH = width / 1.5; // the plate is 3:2
  // the bottom of the plate is painted pavement; the wall starts where the pavement ends, so
  // the gate hole can be cut where the painting actually puts the gate and nothing above it
  // shows the courtyard the painting sees through that gate
  const wallH = plateH * (1 - VILLA.plateCropBottom);
  const tex = new THREE.TextureLoader().load(import.meta.env.BASE_URL + 'art/villa_front_wide.webp');
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;

  const uGateL = (halfW - gateHalf) / width;
  const uGateR = (halfW + gateHalf) / width;
  const vGate = gateTop / plateH;

  const panel = (x0, x1, y0, y1) => {
    const w = x1 - x0;
    const h = y1 - y0;
    const t = tex.clone();
    t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    t.repeat.set((x1 - x0) / width, (y1 - y0) / plateH);
    t.offset.set((x0 + halfW) / width, (y0 + VILLA.plateCropBottom * plateH) / plateH);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: t, toneMapped: false })
    );
    mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, streetZ);
    group.add(mesh);
  };
  panel(-halfW, -gateHalf, 0, wallH); // left of the gate
  panel(gateHalf, halfW, 0, wallH); // right of the gate
  panel(-gateHalf, gateHalf, gateTop, wallH); // above the gate

  // the wall the plate is painted on, so the opening has depth and a jamb to walk through
  const WALL_T = 0.6;
  const pierMat = 0xd8c6a2;
  [-1, 1].forEach((sx) => {
    const w = halfW - gateHalf;
    const seg = box(w, wallH, WALL_T, pierMat);
    seg.position.set(sx * (gateHalf + w / 2), wallH / 2, streetZ - WALL_T / 2 - 0.02);
    group.add(seg);
    const p = toWorld(sx * (gateHalf + w / 2), streetZ - WALL_T / 2);
    addCollider(p.x, p.z, w, WALL_T + 0.2);
    // jamb round the opening
    const jamb = box(0.4, gateTop, WALL_T + 0.16, 0xe2d2ae);
    jamb.position.set(sx * (gateHalf + 0.2), gateTop / 2, streetZ - WALL_T / 2 - 0.02);
    group.add(jamb);
    const pj = toWorld(sx * (gateHalf + 0.2), streetZ - WALL_T / 2);
    addCollider(pj.x, pj.z, 0.5, WALL_T + 0.3);
  });
  const lintel = box(gateHalf * 2, 0.5, WALL_T + 0.16, 0xe2d2ae);
  lintel.position.set(0, gateTop + 0.25, streetZ - WALL_T / 2 - 0.02);
  group.add(lintel);

  // the iron gate, standing open against the jambs, so the way in is obvious from the street
  const iron = mat(0x24262c, { metalness: 0.5, roughness: 0.5 });
  [-1, 1].forEach((sx) => {
    const leaf = new THREE.Group();
    leaf.position.set(sx * (gateHalf - 0.08), 0, streetZ - 0.45);
    leaf.rotation.y = sx * 1.25;
    for (let b = 0; b < 6; b++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, gateTop - 0.5, 0.05), iron);
      bar.position.set(sx * (0.18 + b * 0.38), (gateTop - 0.5) / 2 + 0.1, 0);
      bar.castShadow = true;
      leaf.add(bar);
    }
    [0.35, gateTop - 0.7].forEach((y) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(gateHalf - 0.2, 0.07, 0.05), iron);
      rail.position.set(sx * (gateHalf / 2 - 0.05), y, 0);
      leaf.add(rail);
    });
    group.add(leaf);
  });

  // ---------------------------------------------------------------- the courtyard
  const courtD = streetZ - houseFrontZ;
  const court = new THREE.Mesh(
    new THREE.BoxGeometry(width - 1.2, 0.16, courtD),
    new THREE.MeshStandardMaterial({ map: paving(), roughness: 1 })
  );
  court.position.set(0, 0.08, (streetZ + houseFrontZ) / 2);
  court.receiveShadow = true;
  group.add(court);

  // side walls of the plot
  const sideMat = 0xd9c7a4;
  [-1, 1].forEach((sx) => {
    const wall = box(0.5, 2.4, courtD, sideMat);
    wall.position.set(sx * (halfW - 0.9), 1.2, (streetZ + houseFrontZ) / 2);
    group.add(wall);
    const cop = box(0.66, 0.16, courtD, 0xe6d6b4);
    cop.position.set(sx * (halfW - 0.9), 2.48, (streetZ + houseFrontZ) / 2);
    group.add(cop);
    const p = toWorld(sx * (halfW - 0.9), (streetZ + houseFrontZ) / 2);
    addCollider(p.x, p.z, 0.6, courtD);
  });

  // the pool, off the path so the gate looks straight past it into the water
  const pool = new THREE.Group();
  pool.position.set(4.6, 0, 13.6);
  const water = new THREE.Mesh(
    new THREE.BoxGeometry(6.0, 0.12, 4.2),
    new THREE.MeshStandardMaterial({ color: 0x4aa6c8, roughness: 0.12, metalness: 0.25 })
  );
  water.position.y = 0.06;
  pool.add(water);
  const rim = new THREE.Mesh(new THREE.BoxGeometry(6.9, 0.4, 5.1), new THREE.MeshStandardMaterial({ map: mosaic(), roughness: 0.8 }));
  rim.position.y = 0.18;
  pool.add(rim);
  // cut the water surface back in over the rim
  water.position.y = 0.4;
  group.add(pool);
  const pw = toWorld(4.6, 13.6);
  addCollider(pw.x, pw.z, 6.9, 5.1);

  // a path from the gate to the house door
  const path = box(2.6, 0.06, courtD - 0.4, 0xd7c6a2);
  path.position.set(0, 0.18, (streetZ + houseFrontZ) / 2);
  group.add(path);

  // palms and planters
  [[-8.2, 11.5], [-8.6, 17.5], [8.6, 17.0]].forEach(([x, z]) => {
    const p = palmAt(x, z, 6.5);
    group.add(p);
    const w = toWorld(x, z);
    addCollider(w.x, w.z, 0.8, 0.8);
  });
  [[-4.4, 18.6], [4.4, 18.6]].forEach(([x, z]) => {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.36, 0.8, 10), mat(0xa8674a));
    pot.position.set(x, 0.4, z);
    pot.castShadow = true;
    group.add(pot);
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), mat(0x4a7a42));
    bush.position.set(x, 1.15, z);
    bush.castShadow = true;
    group.add(bush);
  });

  // two loungers by the pool
  [[1.2, 16.6], [2.6, 16.6]].forEach(([x, z]) => {
    const l = new THREE.Group();
    l.position.set(x, 0, z);
    const seat = box(0.7, 0.12, 1.9, 0xe8dcc0);
    seat.position.y = 0.42;
    l.add(seat);
    const back = box(0.7, 0.12, 0.8, 0xe8dcc0);
    back.position.set(0, 0.68, -0.85);
    back.rotation.x = 0.6;
    l.add(back);
    [[-0.28, 0.8], [0.28, 0.8], [-0.28, -0.8], [0.28, -0.8]].forEach(([lx, lz]) => {
      const leg = box(0.08, 0.4, 0.08, 0x8a7350);
      leg.position.set(lx, 0.2, lz);
      l.add(leg);
    });
    group.add(l);
  });

  // ---------------------------------------------------------------- the house
  const HOUSE_HALF = 8;
  const HOUSE_D = 15; // z -7 .. +8
  const houseBack = houseFrontZ - HOUSE_D;
  const H = 9.5;

  // the house is its walls, not a solid box: the front has the door cut in it, so the room
  // behind is a room you can see into and walk into from the courtyard
  const houseMat = mat(0xe0cba4);
  const roof = box(HOUSE_HALF * 2 + 0.4, 0.35, HOUSE_D + 0.4, 0x9a7f5c);
  roof.position.set(0, H + 0.15, (houseFrontZ + houseBack) / 2);
  group.add(roof);
  const cornice = box(HOUSE_HALF * 2 + 0.5, 0.45, HOUSE_D + 0.5, 0xf0e2c0);
  cornice.position.set(0, H - 0.3, (houseFrontZ + houseBack) / 2);
  group.add(cornice);

  // the veranda across the front: a roof on columns, so the door is a threshold and not a hole
  const veranda = box(HOUSE_HALF * 2 - 1.0, 0.32, 3.2, 0xe8d8b6);
  veranda.position.set(0, 3.9, houseFrontZ + 1.4);
  group.add(veranda);
  [-1, 1].forEach((sx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 3.7, 10), mat(0xefe0c0));
    col.position.set(sx * (HOUSE_HALF - 1.2), 1.85, houseFrontZ + 2.6);
    col.castShadow = true;
    group.add(col);
    const w = toWorld(sx * (HOUSE_HALF - 1.2), houseFrontZ + 2.6);
    addCollider(w.x, w.z, 0.7, 0.7);
  });

  // ---------------------------------------------------------------- the living room
  const ROOM_HALF = HOUSE_HALF; // the room is the house: its walls are the villa's walls
  const ROOM_BACK = houseBack;
  const ROOM_FRONT = houseFrontZ;
  const ROOM_H = 3.9;
  const DOOR_W = 1.9;
  const DOOR_H = 2.5;
  const wallT = 0.35;

  // floor and ceiling
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(ROOM_HALF * 2, 0.2, ROOM_FRONT - ROOM_BACK),
    new THREE.MeshStandardMaterial({ color: 0x9a6a44, roughness: 0.85 })
  );
  floor.position.set(0, 0.1, (ROOM_FRONT + ROOM_BACK) / 2);
  floor.receiveShadow = true;
  group.add(floor);
  const ceil = box(ROOM_HALF * 2 + 0.4, 0.24, ROOM_FRONT - ROOM_BACK + 0.4, 0xf0e6d0);
  ceil.position.set(0, ROOM_H, (ROOM_FRONT + ROOM_BACK) / 2);
  group.add(ceil);

  const wallCol = 0xece0c6;
  const wallDepth = ROOM_FRONT - ROOM_BACK;
  const midZ = (ROOM_FRONT + ROOM_BACK) / 2;

  // front wall with the door opening, carried up to the full villa height
  [-1, 1].forEach((sx) => {
    const w = ROOM_HALF - DOOR_W / 2;
    const seg = box(w, H, wallT, wallCol);
    seg.position.set(sx * (DOOR_W / 2 + w / 2), H / 2, ROOM_FRONT);
    group.add(seg);
    const p = toWorld(sx * (DOOR_W / 2 + w / 2), ROOM_FRONT);
    addCollider(p.x, p.z, w, wallT + 0.1);
  });
  const header = box(DOOR_W, H - DOOR_H, wallT, wallCol);
  header.position.set(0, DOOR_H + (H - DOOR_H) / 2, ROOM_FRONT);
  group.add(header);
  // door frame
  [-1, 1].forEach((sx) => {
    const jamb = box(0.16, DOOR_H, wallT + 0.12, 0xbfa47c);
    jamb.position.set(sx * (DOOR_W / 2 + 0.08), DOOR_H / 2, ROOM_FRONT);
    group.add(jamb);
  });
  const lintel2 = box(DOOR_W + 0.4, 0.18, wallT + 0.14, 0xbfa47c);
  lintel2.position.set(0, DOOR_H + 0.09, ROOM_FRONT);
  group.add(lintel2);
  // the door itself, standing open against the inside wall
  const leaf = box(DOOR_W - 0.1, DOOR_H - 0.1, 0.09, 0x6b4a2e);
  leaf.position.set(-DOOR_W / 2 - 0.1, DOOR_H / 2, ROOM_FRONT - 0.9);
  leaf.rotation.y = Math.PI / 2.1;
  group.add(leaf);

  // side and back walls
  [-1, 1].forEach((sx) => {
    const wall = box(wallT, H, wallDepth, wallCol);
    wall.position.set(sx * ROOM_HALF, H / 2, midZ);
    group.add(wall);
    const p = toWorld(sx * ROOM_HALF, midZ);
    addCollider(p.x, p.z, wallT + 0.1, wallDepth);
  });
  const backWall = box(ROOM_HALF * 2, H, wallT, wallCol);
  backWall.position.set(0, H / 2, ROOM_BACK);
  group.add(backWall);
  const pb = toWorld(0, ROOM_BACK);
  addCollider(pb.x, pb.z, ROOM_HALF * 2, wallT + 0.1);

  // the window on the courtyard side, looking out at the pool
  const winW = 2.6;
  const winH = 1.7;
  const winY = 1.9;
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xcfe4ea, transparent: true, opacity: 0.35, roughness: 0.1, metalness: 0.2 });
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.06, winH, winW), glassMat);
  win.position.set(-ROOM_HALF + 0.2, winY, 1.2);
  group.add(win);
  [-1, 1].forEach((sz) => {
    const mull = box(0.1, winH, 0.1, 0xf2e8d2);
    mull.position.set(-ROOM_HALF + 0.22, winY, 1.2 + sz * winW / 2);
    group.add(mull);
  });
  const sill = box(0.5, 0.12, winW + 0.4, 0xf2e8d2);
  sill.position.set(-ROOM_HALF + 0.25, winY - winH / 2 - 0.06, 1.2);
  group.add(sill);

  // the painted living room, hung on the back wall as a picture
  const livingTex = new THREE.TextureLoader().load(import.meta.env.BASE_URL + 'art/villa_living.webp');
  livingTex.colorSpace = THREE.SRGBColorSpace;
  const picW = 4.2;
  const picH = picW / 1.5;
  const pic = new THREE.Mesh(
    new THREE.PlaneGeometry(picW, picH),
    new THREE.MeshBasicMaterial({ map: livingTex, toneMapped: false })
  );
  pic.position.set(0, 2.2, ROOM_BACK + 0.2);
  group.add(pic);
  const frameMat = mat(0x6b4a2e);
  [[0, picH / 2 + 0.07, picW + 0.3, 0.14], [0, -picH / 2 - 0.07, picW + 0.3, 0.14]].forEach(([x, y, w, h]) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.1), frameMat);
    bar.position.set(x, 2.2 + y, ROOM_BACK + 0.22);
    group.add(bar);
  });

  // ---------------------------------------------------------------- furniture
  // rose sofa facing the window
  const sofa = new THREE.Group();
  sofa.position.set(0.4, 0, -4.6);
  const rose = 0xc98a94;
  const seat = box(3.4, 0.5, 1.1, rose);
  seat.position.y = 0.45;
  sofa.add(seat);
  const back = box(3.4, 0.9, 0.3, rose);
  back.position.set(0, 0.95, -0.4);
  sofa.add(back);
  [-1, 1].forEach((sx) => {
    const arm = box(0.3, 0.65, 1.1, rose);
    arm.position.set(sx * 1.65, 0.65, 0);
    sofa.add(arm);
    const cushion = box(0.7, 0.18, 0.8, 0xe8c6c4);
    cushion.position.set(sx * 0.75, 0.78, 0.05);
    sofa.add(cushion);
  });
  group.add(sofa);

  // kilim rug
  const rug = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.04, 3.6), mat(0x8a3a3a));
  rug.position.set(0, 0.22, -2.4);
  group.add(rug);
  [[0x2f5a6a, 4.6, 0.6, 0], [0xd8b878, 4.6, 0.18, 1.2], [0xd8b878, 4.6, 0.18, -1.2]].forEach(([c, w, d, z]) => {
    const band = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), mat(c));
    band.position.set(0, 0.24, -2.4 + z);
    group.add(band);
  });

  // shelves against the right wall
  const shelf = new THREE.Group();
  shelf.position.set(ROOM_HALF - 0.55, 0, -3.2);
  [-1.4, 0, 1.4].forEach((z) => {
    const up = box(0.35, 2.0, 0.08, 0x6b4a2e);
    up.position.set(0, 1.0, z);
    shelf.add(up);
  });
  [0.6, 1.2, 1.8].forEach((y) => {
    const plank = box(0.42, 0.07, 3.0, 0x7a5a38);
    plank.position.set(0, y, 0);
    shelf.add(plank);
  });
  [0x3a6f8a, 0x8a3a4a, 0xd8b878, 0x4a7a42].forEach((c, i) => {
    const book = box(0.26, 0.3, 0.2, c);
    book.position.set(0, 0.78 + (i % 2) * 0.6, -1.2 + i * 0.6);
    shelf.add(book);
  });
  group.add(shelf);
  const pshelf = toWorld(ROOM_HALF - 0.55, -3.2);
  addCollider(pshelf.x, pshelf.z, 0.5, 3.0);

  // desk under the window
  const desk = new THREE.Group();
  desk.position.set(-ROOM_HALF + 1.1, 0, 1.2);
  const top = box(1.2, 0.1, 2.0, 0x6b4a2e);
  top.position.y = 0.78;
  desk.add(top);
  [[-0.45, 0.85], [0.45, 0.85], [-0.45, -0.85], [0.45, -0.85]].forEach(([dx, dz]) => {
    const leg = box(0.09, 0.78, 0.09, 0x5a3f26);
    leg.position.set(dx, 0.39, dz);
    desk.add(leg);
  });
  group.add(desk);
  const pdesk = toWorld(-ROOM_HALF + 1.1, 1.2);
  addCollider(pdesk.x, pdesk.z, 1.3, 2.1);

  // brass lamp beside the sofa
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.06, 12), mat(0xc9a45c, { metalness: 0.7, roughness: 0.35 }));
  lampBase.position.set(2.9, 0.24, -4.9);
  group.add(lampBase);
  const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.5, 8), mat(0xc9a45c, { metalness: 0.7, roughness: 0.35 }));
  lampPole.position.set(2.9, 1.0, -4.9);
  group.add(lampPole);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.4, 12, 1, true), mat(0xffe3b0, { side: THREE.DoubleSide, emissive: 0xffb347, emissiveIntensity: 0.35 }));
  shade.position.set(2.9, 1.85, -4.9);
  group.add(shade);
  const lampLight = new THREE.PointLight(0xffc98a, 9, 9, 2);
  lampLight.position.set(2.9, 1.8, -4.9);
  group.add(lampLight);

  // ceiling fan
  const fan = new THREE.Group();
  fan.position.set(0, ROOM_H - 0.35, -1.6);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 6), mat(0x3a3028));
  fan.add(rod);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 10), mat(0x3a3028));
  hub.position.y = -0.24;
  fan.add(hub);
  for (let i = 0; i < 3; i++) {
    const blade = box(1.1, 0.03, 0.24, 0x6b4a2e);
    blade.position.set(Math.cos((i / 3) * Math.PI * 2) * 0.62, -0.24, Math.sin((i / 3) * Math.PI * 2) * 0.62);
    blade.rotation.y = -(i / 3) * Math.PI * 2;
    fan.add(blade);
  }
  group.add(fan);

  // a warm ceiling light, so the room reads from the door
  const roomLight = new THREE.PointLight(0xffdcb0, 22, 16, 2);
  roomLight.position.set(0, ROOM_H - 0.8, 0.5);
  group.add(roomLight);
  const fitting = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.14, 12), mat(0x3a3028));
  fitting.position.set(0, ROOM_H - 0.55, 0.5);
  group.add(fitting);

  return { fan, roomLight };
}
