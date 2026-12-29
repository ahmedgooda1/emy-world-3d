import * as THREE from 'three';
import { addVestibule } from './vestibule.js';
import { stoneTexture } from './signs.js';

// ---------------------------------------------------------------- برج القاهرة
// The observation deck at the top of the tower: a round deck ringed with glass, a central core
// with the lift, a railing and benches, a telescope, and the city laid out below the glass.

const W = 26;
const D = 26;
const H = 6.5;
const R = 11.4;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...extra });
}

export function buildTower(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xc3d2da);
  // the city sits up to 90 m out: fog at 60-150 washed it into the sky colour, so the deck's
  // whole view was a flat beige band above the parapet
  scene.fog = new THREE.Fog(0xc3d2da, 220, 700);

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  scene.add(new THREE.HemisphereLight(0xfff0dc, 0x9a9488, 0.8));
  const sun = new THREE.DirectionalLight(0xffe9c4, 0.85);
  sun.position.set(-12, 10, 14);
  scene.add(sun);

  // the deck floor is stone, not a flat grey disc: one tiled texture does more for the room
  // than any amount of extra lighting
  const floorTex = stoneTexture().clone();
  floorTex.needsUpdate = true;
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(9, 9);
  const floorMat = m(0x9c8d75, { map: floorTex });
  const pale = m(0xd8cdb8);
  const dark = m(0x33363b);
  const brass = m(0xb08a3a, { metalness: 0.6, roughness: 0.4 });
  const steel = m(0x9aa0a6, { metalness: 0.5, roughness: 0.4 });

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  // ---- the deck floor: a round floor, a ring of glass, a parapet
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.6, R + 0.6, 0.3, 40), floorMat);
  floor.position.y = -0.15;
  scene.add(floor);
  const ceiling = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.6, R + 0.6, 0.4, 40), pale);
  ceiling.position.y = H;
  scene.add(ceiling);
  // the parapet round the glass, and the mullions between the panes
  // a low kick plate, not a chest-high wall: at 1.05 m the parapet cut every sight line down
  // to the city and the view was a flat band of sky
  const parapet = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.45, 40, 1, true), m(0xcabfa8));
  parapet.position.y = 0.22;
  scene.add(parapet);
  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, H - 0.45, 40, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xcfd8d4, transparent: true, opacity: 0.1, side: THREE.DoubleSide })
  );
  glass.position.y = 0.45 + (H - 0.45) / 2;
  scene.add(glass);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const mull = new THREE.Mesh(new THREE.BoxGeometry(0.14, H - 0.45, 0.14), pale);
    mull.position.set(Math.sin(a) * R, 0.45 + (H - 0.45) / 2, Math.cos(a) * R);
    mull.rotation.y = a;
    scene.add(mull);
  }
  // the handrail on top of the parapet
  const rail = new THREE.Mesh(new THREE.TorusGeometry(R - 0.05, 0.06, 6, 44), brass);
  rail.rotation.x = Math.PI / 2;
  rail.position.y = 0.47;
  scene.add(rail);

  // ---- the central core: the lift shaft, with a lit band and two lift doors
  const core = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, H, 28), m(0xb8ad98));
  core.position.y = H / 2;
  scene.add(core);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(4.26, 4.26, 0.5, 28), new THREE.MeshBasicMaterial({ color: 0xf4e6c8 }));
  band.position.y = 4.6;
  scene.add(band);
  [0, Math.PI].forEach((a) => {
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.4, 0.16), brass);
    door.position.set(Math.sin(a) * 4.25, 1.2, Math.cos(a) * 4.25);
    door.rotation.y = a;
    scene.add(door);
    const split = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.4, 0.2), dark);
    split.position.set(Math.sin(a) * 4.3, 1.2, Math.cos(a) * 4.3);
    split.rotation.y = a;
    scene.add(split);
  });
  // the lift indicator over each door
  [0, Math.PI].forEach((a) => {
    const ind = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.26, 0.1), new THREE.MeshBasicMaterial({ color: 0xffb04a }));
    ind.position.set(Math.sin(a) * 4.28, 2.65, Math.cos(a) * 4.28);
    ind.rotation.y = a;
    scene.add(ind);
  });

  // ---- benches round the core, facing out
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.5;
    const bx = Math.sin(a) * 6.0;
    const bz = Math.cos(a) * 6.0;
    const seat = box(bx, 0.46, bz, 2.2, 0.14, 0.62, m(0x8a6a4a));
    seat.rotation.y = a;
    const back = box(bx - Math.sin(a) * 0.3, 0.78, bz - Math.cos(a) * 0.3, 2.2, 0.5, 0.1, m(0x8a6a4a));
    back.rotation.y = a;
  }

  // ---- a coin telescope on the rail, and a kiosk with postcards
  const teleBase = box(4.2, 0.9, -7.6, 0.5, 1.8, 0.5, steel);
  teleBase.rotation.y = 0.6;
  const tele = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 1.3, 12), brass);
  tele.rotation.z = 1.1;
  tele.position.set(4.2, 1.95, -7.6);
  scene.add(tele);
  box(-6.4, 0.55, -5.2, 2.6, 1.1, 1.1, m(0xc8bda6));
  box(-6.4, 1.18, -5.2, 2.8, 0.1, 1.3, pale);
  for (let i = 0; i < 5; i++) {
    box(-7.4 + i * 0.5, 1.3, -5.2, 0.3, 0.24, 0.06, m([0xd8c8a8, 0xb04a3a, 0x3a6ab0][i % 3]));
  }
  box(-6.4, 2.5, -5.2, 2.6, 0.1, 0.9, m(0xb04a3a));
  [-7.4, -5.4].forEach((x) => box(x, 1.85, -5.2, 0.08, 1.3, 0.08, steel));

  // ---- downlights in the ceiling
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const l = new THREE.Mesh(new THREE.CircleGeometry(0.26, 12), new THREE.MeshBasicMaterial({ color: 0xfff2d4 }));
    l.rotation.x = Math.PI / 2;
    l.position.set(Math.sin(a) * 8.6, H - 0.22, Math.cos(a) * 8.6);
    scene.add(l);
  }
  const deckLight = new THREE.PointLight(0xfff0d2, 0.55, 26, 1.6);
  deckLight.position.set(0, 4.4, 6.5);
  scene.add(deckLight);

  // ---- the city below the glass: blocks on a ground plane far down, and the Nile
  // the city sits 2.6 m below the deck, not 10: at 10 the parapet hid every roof and the
  // whole view was the flat horizon band
  const ground = new THREE.Mesh(new THREE.CylinderGeometry(320, 320, 0.4, 30), m(0x9a9a86));
  ground.position.y = -18;
  scene.add(ground);
  // the city was plain coloured boxes with one flat panel each: from the glass it read as
  // cardboard scenery. Facade textures with a real window grid, rooftop tanks and aerials, and
  // a few minarets and domes, and the skyline reads as Cairo.
  const facadeCanvas = (base, lit) => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = base;
    g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 6; i++) {
      for (let k = 0; k < 8; k++) {
        const on = (i * 7 + k * 11) % 5 < 2;
        g.fillStyle = on ? lit : 'rgba(42,46,52,0.9)';
        g.fillRect(6 + i * 20, 5 + k * 15, 11, 8);
        g.fillStyle = 'rgba(255,255,255,0.10)';
        g.fillRect(6 + i * 20, 5 + k * 15, 11, 2);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const facadeTexs = [
    ['#9a8d78', '#f2d8a0'],
    ['#8a7a66', '#e8cf9a'],
    ['#a89a86', '#f2d8a0'],
    ['#7a6f5e', '#dcc48e'],
  ].map(([b, l]) => facadeCanvas(b, l));
  let seed = 7;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let i = 0; i < 70; i++) {
    const a = rnd() * Math.PI * 2;
    const r = 26 + rnd() * 105;
    const h = 10 + rnd() * 26;
    const w = 4 + rnd() * 9;
    const tex = facadeTexs[i % 4].clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, Math.round(w / 3.4)), Math.max(1, Math.round(h / 3.6)));
    const b = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, w),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 })
    );
    b.position.set(Math.sin(a) * r, -18 + h / 2, Math.cos(a) * r);
    scene.add(b);
    if (i % 3 === 0) {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.6, 10), m(0x6a6258));
      tank.position.set(b.position.x + w * 0.2, -18 + h + 0.8, b.position.z - w * 0.15);
      scene.add(tank);
    }
    if (i % 4 === 1) {
      const aerial = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 4), m(0x4a4a4a));
      aerial.position.set(b.position.x - w * 0.2, -18 + h + 1.6, b.position.z + w * 0.2);
      scene.add(aerial);
    }
  }
  // minarets and domes: the shapes that make a skyline read as Cairo
  const minaret = (x, z, hgt) => {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, hgt, 10), m(0xb8a98e));
    shaft.position.set(x, -18 + hgt / 2, z);
    scene.add(shaft);
    const balcony = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.5, 12), m(0xa89a80));
    balcony.position.set(x, -18 + hgt * 0.72, z);
    scene.add(balcony);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3.4, 10), m(0x8a7a62));
    cap.position.set(x, -18 + hgt + 1.4, z);
    scene.add(cap);
  };
  minaret(-46, -64, 34);
  minaret(-20, -78, 40);
  minaret(38, -70, 30);
  [[10, -58, 5.4], [-34, -52, 4.6]].forEach(([x, z, r2]) => {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(r2, r2, 6, 16), m(0xb0a68c));
    drum.position.set(x, -18 + 9, z);
    scene.add(drum);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(r2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
      m(0xa8b0a0)
    );
    dome.position.set(x, -18 + 12, z);
    scene.add(dome);
  });
  // the Nile: a wide ribbon of water away to one side
  const nile = new THREE.Mesh(new THREE.BoxGeometry(150, 0.2, 26), new THREE.MeshBasicMaterial({ color: 0x4a7a8a }));
  nile.position.set(-60, -17.7, -110);
  nile.rotation.y = 0.4;
  scene.add(nile);
  // a far skyline band, so the horizon is not an empty edge
  const horizon = new THREE.Mesh(new THREE.CylinderGeometry(300, 300, 90, 30, 1, true), new THREE.MeshBasicMaterial({ color: 0xb9c9d2, side: THREE.BackSide }));
  horizon.position.y = -10;
  scene.add(horizon);

  // ---- the door in the glass ring, and the vestibule outside it
  const doorW = 3.2;
  box(0, H / 2, R - 0.1, doorW + 1.4, H, 0.4, m(0xcabfa8));
  box(0, 2.4, R + 0.06, doorW, 3.4, 0.12, m(0x8a7a62));
  box(0, 2.4, R + 0.13, doorW - 0.4, 2.6, 0.08, new THREE.MeshBasicMaterial({ color: 0xe8dcc4 }));

  addVestibule(scene, { D: R * 2, doorW, H: 5.4 });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -8.2);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 1.85, 28),
    new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  hotspot.add(ring);
  // the ring read as a pale stain on the floor, not as light: keep the hotspot for gameplay,
  // never draw it
  hotspot.visible = false;
  scene.add(hotspot);

  const bounds = { minX: -R + 0.9, maxX: R - 0.9, minZ: -R + 0.9, maxZ: R - 0.9 };
  let t = 0;
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 2.4) * 0.05);
  };

  return {
    scene,
    bounds,
    camDist: 12,
    // stand at the glass on the east side, facing out: at z=+8.6 she faced the door wall
    spawn: { x: 8.6, z: 0, yaw: Math.PI / 2 },
    hotspot: { x: 0, z: -8.2, r: 2.4 },
    door: { x: 0, z: R - 1.6, r: 1.8 },
    update,
  };
}
