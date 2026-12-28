import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- the mosque
// A prayer hall you walk into: a carpeted floor, an arcade of arches down both sides, the
// mihrab niche in the qibla wall, a minbar beside it, and lanterns hanging over the aisle.

const W = 18;
const D = 22;
const H = 8.4;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0.02, ...extra });
}

let carpetTex = null;
function prayerCarpet() {
  if (carpetTex) return carpetTex;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const g = c.getContext('2d');
  g.fillStyle = '#5e1b24';
  g.fillRect(0, 0, 256, 384);
  g.strokeStyle = '#c9a45c';
  g.lineWidth = 4;
  g.strokeRect(8, 8, 240, 368);
  // rows of prayer arches, all pointing at the qibla wall
  for (let r = 0; r < 5; r++) {
    for (let q = 0; q < 2; q++) {
      const x = 22 + q * 110;
      const y = 20 + r * 72;
      g.strokeStyle = 'rgba(226,206,158,0.85)';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(x, y + 60);
      g.lineTo(x, y + 18);
      g.quadraticCurveTo(x + 44, y - 14, x + 88, y + 18);
      g.lineTo(x + 88, y + 60);
      g.stroke();
      g.fillStyle = 'rgba(160,44,58,0.55)';
      g.fillRect(x + 4, y + 20, 80, 38);
    }
  }
  carpetTex = new THREE.CanvasTexture(c);
  carpetTex.colorSpace = THREE.SRGBColorSpace;
  carpetTex.wrapS = carpetTex.wrapT = THREE.RepeatWrapping;
  carpetTex.repeat.set(2, 3);
  return carpetTex;
}

export function buildMosque(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2a1d16);
  scene.fog = new THREE.Fog(0x2a1d16, 30, 60);

  // the hall needs its own base light: two point lights alone left everything but the lamps black
  scene.add(new THREE.AmbientLight(0xfff0d8, 0.85));
  const hemi = new THREE.HemisphereLight(0xffe9c8, 0x6a4a34, 0.7);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe2b0, 0.55);
  sun.position.set(4, 9, 6);
  scene.add(sun);

  const stone = m(0xcbb894);
  const stoneDark = m(0x9c8a6a);
  const wood = m(0x5a3a26);
  const gold = m(0xc9a45c, { metalness: 0.5, roughness: 0.45 });

  // floor and carpet
  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.2, D), stoneDark);
  floor.position.y = -0.1;
  scene.add(floor);
  const carpet = new THREE.Mesh(
    new THREE.PlaneGeometry(W - 4.6, D - 4),
    new THREE.MeshStandardMaterial({ map: prayerCarpet(), roughness: 1 })
  );
  carpet.rotation.x = -Math.PI / 2;
  carpet.position.y = 0.02;
  scene.add(carpet);

  // the four walls, with a doorway in the +Z wall you came through
  const wall = (x, y, z, w, h, d) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), stone);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };
  wall(0, H / 2, -D / 2, W, H, 0.4);
  wall(-W / 2, H / 2, 0, 0.4, H, D);
  wall(W / 2, H / 2, 0, 0.4, H, D);
  const doorW = 3.4;
  [-1, 1].forEach((s) => {
    wall((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.4);
  });
  wall(0, H - 0.5, D / 2, doorW, 1.0, 0.4);
  // the way out is a vestibule, not a white board: reveal, architrave, floor carrying on,
  // and a dim far wall with a window
  addVestibule(scene, { D, doorW, H });

  // ceiling: a flat soffit with beams across it
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(W, 0.3, D), m(0x8d7a5c));
  ceiling.position.y = H;
  scene.add(ceiling);
  for (let i = -4; i <= 4; i++) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(W - 0.6, 0.34, 0.5), wood);
    beam.position.set(0, H - 0.3, i * 2.4);
    scene.add(beam);
  }

  // arcade: piers down both sides with round arches between them
  const pierZ = [-7.6, -3.2, 1.2, 5.6];
  const pierH = 4.6;
  [-1, 1].forEach((side) => {
    const x = side * 6.4;
    pierZ.forEach((z) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.8, pierH, 0.8), stone);
      pier.position.set(x, pierH / 2, z);
      scene.add(pier);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.22, 1.05), stoneDark);
      cap.position.set(x, pierH + 0.11, z);
      scene.add(cap);
    });
    for (let i = 0; i < pierZ.length - 1; i++) {
      const r = (pierZ[i + 1] - pierZ[i]) / 2 - 0.4;
      const arch = new THREE.Mesh(new THREE.TorusGeometry(r, 0.22, 8, 14, Math.PI), stone);
      arch.position.set(x, pierH + 0.22, (pierZ[i] + pierZ[i + 1]) / 2);
      arch.rotation.y = Math.PI / 2;
      scene.add(arch);
      const spandrel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.5, r * 2 + 0.8), stone);
      spandrel.position.set(x, pierH + r + 0.4, (pierZ[i] + pierZ[i + 1]) / 2);
      scene.add(spandrel);
    }
  });

  // the mihrab: a recessed niche with a gold frame, in the middle of the qibla wall
  const niche = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.6, 0.5), m(0x2f4a3c));
  niche.position.set(0, 1.8, -D / 2 + 0.3);
  scene.add(niche);
  // a flat semicircle above the niche, facing into the hall: the cylinder version stuck out
  // of the wall as a brown slab
  const archTop = new THREE.Mesh(new THREE.CircleGeometry(1.1, 22, 0, Math.PI), m(0x2f4a3c));
  archTop.position.set(0, 3.6, -D / 2 + 0.52);
  scene.add(archTop);
  const nicheFloor = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 0.7), stoneDark);
  nicheFloor.position.set(0, 0.09, -D / 2 + 0.85);
  scene.add(nicheFloor);
  const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.6, 0.3), gold);
  frameL.position.set(-1.2, 1.8, -D / 2 + 0.5);
  scene.add(frameL);
  const frameR = frameL.clone();
  frameR.position.x = 1.2;
  scene.add(frameR);
  const frameArch = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.13, 8, 16, Math.PI), gold);
  frameArch.position.set(0, 3.6, -D / 2 + 0.5);
  scene.add(frameArch);

  // the minbar: three steps and a small kiosk beside the niche
  for (let i = 0; i < 3; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.26, 0.7), wood);
    step.position.set(3.1, 0.13 + i * 0.26, -D / 2 + 1.2 + i * 0.7);
    scene.add(step);
  }
  const minbarTop = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.5, 1.4), wood);
  minbarTop.position.set(3.1, 0.78 + 0.75, -D / 2 + 3.4);
  scene.add(minbarTop);

  // hanging lanterns over the aisle, the light you actually see in the room
  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xffd9a0,
    emissive: 0xffb95e,
    emissiveIntensity: 1.1,
    roughness: 0.6,
  });
  const lamps = [];
  [-6, 0, 6].forEach((z) => {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 6), m(0x2e2a24));
    chain.position.set(0, H - 1.1, z);
    scene.add(chain);
    // a glass bulb with a metal cap, not a cone: a cone seen from below is just a triangle
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), lampMat);
    lamp.position.set(0, H - 2.5, z);
    lamp.scale.set(1, 1.25, 1);
    scene.add(lamp);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.18, 8), m(0x8a6a3a, { metalness: 0.6, roughness: 0.4 }));
    cap.position.set(0, H - 2.18, z);
    scene.add(cap);
    lamps.push(lamp);
  });
  const warm = new THREE.PointLight(0xffc27a, 1.6, 30, 1.5);
  warm.position.set(0, H - 2.6, 0);
  scene.add(warm);
  const qiblaLight = new THREE.PointLight(0xffd7a0, 1.1, 22, 1.6);
  qiblaLight.position.set(0, 3.2, -D / 2 + 2.2);
  scene.add(qiblaLight);

  // The hall read as carpet and air from the door: three lamps on the centreline were the only
  // thing in it. A second and third row of lanterns, a shoe rack inside the door, mats stood
  // against a pier and a shelf of Qur'ans on the qibla wall give it the depth a prayer hall has.
  [-2.6, 2.6].forEach((x) => {
    [-6, 0, 6].forEach((z) => {
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.6, 6), m(0x2e2a24));
      chain.position.set(x, H - 0.8, z);
      scene.add(chain);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), lampMat);
      lamp.position.set(x, H - 1.75, z);
      lamp.scale.set(1, 1.2, 1);
      scene.add(lamp);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, 0.14, 8), m(0x8a6a3a, { metalness: 0.6, roughness: 0.4 }));
      cap.position.set(x, H - 1.5, z);
      scene.add(cap);
    });
  });

  // the shoe rack inside the door, the way you actually come into a mosque
  const rackZ = D / 2 - 1.5;
  const rack = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.9, 0.45), wood);
  rack.position.set(-4.4, 0.45, rackZ);
  scene.add(rack);
  [0.0, 0.34].forEach((dy) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.05, 0.42), m(0x6d4a30));
    shelf.position.set(-4.4, 0.5 + dy, rackZ);
    scene.add(shelf);
  });
  const SHOE = [0x2b1b16, 0x3f2a1e, 0x6b4a2e, 0x1e1a18];
  for (let i = 0; i < 8; i++) {
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.11, 0.4), m(SHOE[i % SHOE.length]));
    shoe.position.set(-5.9 + (i % 4) * 0.34, 0.62 + (i < 4 ? 0.34 : 0), rackZ + 0.02);
    scene.add(shoe);
  }

  // mats stood against the near pier, and the shelf of Qur'ans by the qibla wall
  [-1, 1].forEach((s) => {
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.7, 10), m(0x7a2230));
    roll.position.set(s * 6.4 + 0.75 * s, 0.85, 5.9);
    roll.rotation.z = 0.06 * s;
    scene.add(roll);
  });
  // the shelf is a back panel with boards, not a closed box: a solid case hid its own books
  const bookBack = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.5, 0.12), wood);
  bookBack.position.set(-5.2, 0.75, -D / 2 + 0.46);
  scene.add(bookBack);
  [0.3, 0.76, 1.22].forEach((y) => {
    const board = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.05, 0.34), m(0x6d4a30));
    board.position.set(-5.2, y, -D / 2 + 0.66);
    scene.add(board);
  });
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < 11; i++) {
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.26, 0.22),
        m([0x8c2f2f, 0x2f5a3c, 0x24405e, 0x6b4a2e][(i + r) % 4])
      );
      book.position.set(-6.6 + i * 0.26, 0.34 + r * 0.46, -D / 2 + 0.66);
      scene.add(book);
    }
  }

  // ---- depth pass: the hall read as carpet and air from the doorway. A prayer hall this size
  // is full of things at eye level - high windows with the daylight coming through them,
  // calligraphy panels between the arches, a brass crown light over the aisle and people who
  // are already praying when you walk in.
  const panelTex = (() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 320;
    const g = c.getContext('2d');
    g.fillStyle = '#2f4a3c';
    g.fillRect(0, 0, 256, 320);
    g.strokeStyle = '#c9a45c';
    g.lineWidth = 6;
    g.strokeRect(10, 10, 236, 300);
    g.lineWidth = 3;
    g.strokeRect(22, 22, 212, 276);
    g.strokeStyle = 'rgba(226,206,158,0.9)';
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.moveTo(34, 44 + i * 44);
      g.bezierCurveTo(90, 20 + i * 44, 166, 68 + i * 44, 222, 44 + i * 44);
      g.stroke();
    }
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.arc(128, 58 + i * 66, 28, 0, Math.PI * 2);
      g.stroke();
    }
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    return tx;
  })();
  const panelMat = new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.85 });
  [-4.8, 4.8].forEach((x) => {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.9), panelMat);
    panel.position.set(x, 3.5, -D / 2 + 0.24);
    scene.add(panel);
  });
  const frameMat = m(0x8a6a3a, { metalness: 0.4, roughness: 0.5 });
  [-1, 1].forEach((side) => {
    const x = side * (W / 2 - 0.23);
    [-6.2, 0.2, 6.4].forEach((z) => {
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.9), panelMat);
      panel.position.set(x - side * 0.02, 3.4, z);
      panel.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      scene.add(panel);
    });
    const glass = new THREE.MeshStandardMaterial({
      color: 0xffe6bc,
      emissive: 0xffcf8a,
      emissiveIntensity: 0.9,
      roughness: 0.45,
    });
    [-6.4, 0, 6.4].forEach((z) => {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.4), glass);
      pane.position.set(x - side * 0.03, 6.2, z);
      pane.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      scene.add(pane);
      [-1, 1].forEach((e) => {
        const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 2.7, 0.2), stoneDark);
        jamb.position.set(x - side * 0.12, 6.2, z + e * 1.05);
        scene.add(jamb);
      });
      [-0.55, 0, 0.55].forEach((dz) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.4, 0.07), frameMat);
        bar.position.set(x - side * 0.06, 6.2, z + dz);
        scene.add(bar);
      });
      const cross = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 1.9), frameMat);
      cross.position.set(x - side * 0.06, 6.2, z);
      scene.add(cross);
    });
    const day = new THREE.PointLight(0xffd7a2, 0.9, 17, 1.6);
    day.position.set(side * 6.5, 6.1, 0);
    scene.add(day);
  });

  const crown = new THREE.Group();
  crown.position.set(0, H - 2.1, 0);
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 8, 24), frameMat);
  ring1.rotation.x = Math.PI / 2;
  crown.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.05, 8, 20), frameMat);
  ring2.rotation.x = Math.PI / 2;
  ring2.position.y = 0.42;
  crown.add(ring2);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 7), lampMat);
    bulb.position.set(Math.cos(a) * 1.1, 0.02, Math.sin(a) * 1.1);
    crown.add(bulb);
  }
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.1, 5), m(0x2e2a24));
    chain.position.set(Math.cos(a) * 0.86, 1.05, Math.sin(a) * 0.86);
    crown.add(chain);
  }
  scene.add(crown);

  const praying = (x, z, robe) => {
    const g = new THREE.Group();
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.22, 0.66), m(robe));
    legs.position.set(0, 0.11, -0.12);
    g.add(legs);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.4), m(robe));
    body.position.set(0, 0.55, 0.02);
    g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 8), m(0x8d5a3a));
    head.position.set(0, 0.96, 0.04);
    g.add(head);
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2),
      m(0xece5d4)
    );
    cap.position.set(0, 0.99, 0.04);
    g.add(cap);
    g.position.set(x, 0, z);
    g.rotation.y = Math.PI;
    scene.add(g);
  };
  praying(-2.3, -2.2, 0xece6d6);
  praying(2.2, 1.7, 0xd9d3c1);
  praying(-1.5, 4.6, 0xcfd8d2);
  praying(3.4, -5.2, 0xe4ddca);

  // the action hotspot sits in front of the mihrab
  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -D / 2 + 4.2);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 1.85, 28),
    new THREE.MeshBasicMaterial({
      color: 0xffd98a,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  hotspot.add(ring);
  // the ring read as a pale stain on the floor, not as light: keep the hotspot for gameplay,
  // never draw it
  hotspot.visible = false;
  scene.add(hotspot);

  const bounds = { minX: -W / 2 + 0.7, maxX: W / 2 - 0.7, minZ: -D / 2 + 0.7, maxZ: D / 2 - 0.7 };
  let t = 0;
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 2.4) * 0.05);
    lamps.forEach((lamp, i) => {
      lamp.material.emissiveIntensity = 1.0 + Math.sin(t * 1.7 + i) * 0.12;
    });
  };

  return {
    scene,
    bounds,
    camDist: 10,
    hotspot: { x: 0, z: -D / 2 + 4.2, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.4, r: 1.8 },
    update,
  };
}
