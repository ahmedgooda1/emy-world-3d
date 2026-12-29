import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- the university
// A lecture hall: a raised dais with a long blackboard and a lectern at the front, and tiered
// rows of desks stepping up to the back, with tall windows down one side.

const W = 17;
const D = 21;
const H = 8.5;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.02, ...extra });
}

export function buildUni(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2b2a26);
  scene.fog = new THREE.Fog(0x2b2a26, 34, 60);

  scene.add(new THREE.AmbientLight(0xfff3dd, 0.85));
  const hemi = new THREE.HemisphereLight(0xffffff, 0x6a6050, 0.55);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffeccc, 0.6);
  sun.position.set(-8, 10, 6);
  scene.add(sun);

  const wallMat = m(0xd9cfb8);
  const wood = m(0x7a5232);
  const woodDark = m(0x5c3c22);
  const floorMat = m(0x9a8464);

  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.2, D), floorMat);
  floor.position.y = -0.1;
  scene.add(floor);

  const wall = (x, y, z, w, h, d) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  wall(0, H / 2, -D / 2, W, H, 0.4);
  wall(-W / 2, H / 2, 0, 0.4, H, D);
  wall(W / 2, H / 2, 0, 0.4, H, D);
  const doorW = 3.2;
  [-1, 1].forEach((s) => {
    wall((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.4);
  });
  wall(0, H - 0.5, D / 2, doorW, 1.0, 0.4);
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(W, 0.3, D), m(0xe4dccb));
  ceiling.position.y = H;
  scene.add(ceiling);

  // tall windows down the left wall: the light in the room comes from here
  const sky = new THREE.MeshBasicMaterial({ color: 0xf4e6c8 });
  for (let i = 0; i < 4; i++) {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.4), sky);
    win.position.set(-W / 2 + 0.22, 4.6, -6 + i * 4.4);
    win.rotation.y = Math.PI / 2;
    scene.add(win);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.4, 0.1), wallMat);
    bar.position.set(-W / 2 + 0.24, 4.6, -6 + i * 4.4);
    scene.add(bar);
  }
  [-4, 4].forEach((z) => {
    const lamp = new THREE.PointLight(0xffe9c4, 0.75, 22, 1.5);
    lamp.position.set(-2, 6.4, z);
    scene.add(lamp);
  });

  // the dais and the board
  const dais = new THREE.Mesh(new THREE.BoxGeometry(W - 2, 0.4, 4.2), wood);
  dais.position.set(0, 0.2, -D / 2 + 2.6);
  scene.add(dais);
  const board = new THREE.Mesh(new THREE.BoxGeometry(7.4, 2.6, 0.14), m(0x223028));
  board.position.set(0, 3.0, -D / 2 + 0.35);
  scene.add(board);
  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(7.9, 3.0, 0.1), woodDark);
  boardFrame.position.set(0, 3.0, -D / 2 + 0.26);
  scene.add(boardFrame);
  // chalk marks on the board
  for (let i = 0; i < 5; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(1.2 + (i % 3) * 1.1, 0.05, 0.02), m(0xe8e4d6));
    line.position.set(-2.6 + i * 1.3, 3.7 - i * 0.42, -D / 2 + 0.44);
    scene.add(line);
  }
  const tray = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.1, 0.3), woodDark);
  tray.position.set(0, 1.66, -D / 2 + 0.42);
  scene.add(tray);
  const lectern = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.1, 0.6), woodDark);
  lectern.position.set(3.6, 0.4 + 0.55, -D / 2 + 2.4);
  scene.add(lectern);
  const lecternTop = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.7), wood);
  lecternTop.position.set(3.6, 0.4 + 1.14, -D / 2 + 2.4);
  lecternTop.rotation.x = -0.2;
  scene.add(lecternTop);

  // tiered rows of desks, stepping up towards the back, split by a central aisle. The room is
  // entered at floor level, so a solid tier across the full width put the player and the camera
  // inside the top row's desk. The aisle is what makes the hall walkable from the door to the
  // dais, and it is how you actually walk into a lecture hall.
  const rows = 6;
  const AISLE = 1.3;
  const halfSpan = (W - 2.4) / 2;
  const sideW = halfSpan - AISLE;
  for (let r = 0; r < rows; r++) {
    const z = -D / 2 + 6.6 + r * 1.85;
    const y = r * 0.36;
    [-1, 1].forEach((sgn) => {
      const step = new THREE.Mesh(new THREE.BoxGeometry(sideW, y + 0.36, 1.85), m(0xb0a288));
      step.position.set(sgn * (AISLE + sideW / 2), (y + 0.36) / 2 - 0.18, z);
      scene.add(step);
    });
    for (let s = -2; s <= 2; s++) {
      if (s === 0) continue;
      const x = s * 3.1;
      const desk = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.09, 0.6), wood);
      desk.position.set(x, y + 0.72, z - 0.45);
      scene.add(desk);
      const apron = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.42, 0.06), wood);
      apron.position.set(x, y + 0.48, z - 0.73);
      scene.add(apron);
      [-0.8, 0.8].forEach((o) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.5), woodDark);
        leg.position.set(x + o, y + 0.36, z - 0.45);
        scene.add(leg);
      });
      const chair = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.46), m(0x4a5a6a));
      chair.position.set(x, y + 0.44, z + 0.16);
      scene.add(chair);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.46, 0.07), m(0x4a5a6a));
      back.position.set(x, y + 0.68, z + 0.37);
      scene.add(back);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.4, 0.07), m(0x3a4650));
      post.position.set(x, y + 0.25, z + 0.16);
      scene.add(post);
      // a notebook and a bag, so the desks are not empty boards
      if ((r + s) % 2 === 0) {
        const book = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 0.26), m([0xd8d2c0, 0xc04a3a, 0x3a6a9a][(r + s + 6) % 3]));
        book.position.set(x - 0.3, y + 0.79, z - 0.45);
        scene.add(book);
      }
      if ((r * 3 + s) % 4 === 1) {
        const bag = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.4, 0.22), m(0x3a3f48));
        bag.position.set(x + 0.55, y + 0.56, z + 0.5);
        scene.add(bag);
      }
    }
  }
  // a runner down the aisle, and two students already sitting in
  const aisle = new THREE.Mesh(new THREE.BoxGeometry(AISLE * 2 - 0.2, 0.03, D - 6), m(0x7a4a3a));
  aisle.position.set(0, 0.015, -D / 2 + 6.6 + 2.6);
  scene.add(aisle);
  const student = (x, z, y, shirt) => {
    const g = new THREE.Group();
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.5, 0.24), m(shirt));
    torso.position.y = 0.42;
    g.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), m(0x9a6a44));
    head.position.y = 0.78;
    g.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.135, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), m(0x1e1712));
    hair.position.y = 0.8;
    g.add(hair);
    g.position.set(x, y, z);
    g.rotation.y = Math.PI;
    scene.add(g);
  };
  student(-2.4, 4.6, 1.44, 0xd8d2c0);
  student(4.0, 1.0, 0.72, 0x3a6a9a);
  student(-4.6, -1.4, 0.36, 0x8a5a8a);
  // the wall clock and the notice board, so the side wall is not bare
  const clock = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 20), m(0xf0ece0));
  clock.rotation.x = Math.PI / 2;
  clock.position.set(W / 2 - 0.24, 4.6, 2.0);
  scene.add(clock);
  const hand = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.32, 0.04), m(0x2a2a2a));
  hand.position.set(W / 2 - 0.3, 4.7, 2.0);
  scene.add(hand);
  const notice = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.5, 3.2), m(0x8a7a5a));
  notice.position.set(W / 2 - 0.22, 2.9, -5.0);
  scene.add(notice);
  for (let i = 0; i < 6; i++) {
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.5, 0.4), m([0xf0ece0, 0xe8e0c8, 0xd8e0e8][i % 3]));
    sheet.position.set(W / 2 - 0.26, 3.3 - Math.floor(i / 3) * 0.7, -6.1 + (i % 3) * 0.75);
    scene.add(sheet);
  }
  addVestibule(scene, { D, doorW, H });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -D / 2 + 5.4);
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

  const bounds = { minX: -W / 2 + 0.8, maxX: W / 2 - 0.8, minZ: -D / 2 + 0.8, maxZ: D / 2 - 0.8 };
  let t = 0;
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 2.5) * 0.05);
  };

  return {
    scene,
    bounds,
    camDist: 10,
    hotspot: { x: 0, z: -D / 2 + 5.4, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.5, r: 1.8 },
    update,
  };
}
