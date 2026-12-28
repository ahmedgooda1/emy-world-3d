import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- the pyramid
// Inside the pyramid: a long gallery of corbelled stone, wall reliefs, braziers, a shaft of
// daylight from a gap high in the ceiling, and the burial chamber at the far end with the
// sarcophagus on its platform.

const W = 15;
const D = 28;
const H = 10;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0.02, ...extra });
}

let blockTex = null;
function blocks() {
  if (blockTex) return blockTex;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#c9b48c';
  g.fillRect(0, 0, 512, 512);
  const rows = 8;
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 64;
    for (let q = -1; q < 5; q++) {
      const x = q * 128 + offset;
      const shade = 196 + ((r * 7 + q * 13) % 4) * 12;
      g.fillStyle = `rgb(${shade},${shade - 22},${shade - 62})`;
      g.fillRect(x + 3, r * rowH + 3, 122, rowH - 6);
      g.fillStyle = 'rgba(255,246,220,0.10)';
      g.fillRect(x + 3, r * rowH + 3, 122, 5);
    }
    g.fillStyle = 'rgba(120,98,66,0.35)';
    g.fillRect(0, r * rowH, 512, 3);
  }
  blockTex = new THREE.CanvasTexture(c);
  blockTex.colorSpace = THREE.SRGBColorSpace;
  blockTex.wrapS = blockTex.wrapT = THREE.RepeatWrapping;
  blockTex.repeat.set(3, 2);
  return blockTex;
}

export function buildPyramids(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1d150e);
  scene.fog = new THREE.Fog(0x1d150e, 34, 62);

  scene.add(new THREE.AmbientLight(0xffe3b8, 0.8));
  const hemi = new THREE.HemisphereLight(0xffe0b0, 0x4a3620, 0.45);
  scene.add(hemi);

  const wallMat = new THREE.MeshStandardMaterial({ map: blocks(), roughness: 0.95 });
  const sand = m(0xb39a6e);
  const sandDark = m(0x8d7850);
  const granite = m(0x4a4038);

  // floor: big sandstone flags
  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.2, D), sand);
  floor.position.y = -0.1;
  scene.add(floor);
  for (let i = 0; i < 7; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(W, 0.02, 0.06), sandDark);
    line.position.set(0, 0.01, -D / 2 + 2 + i * 4);
    scene.add(line);
  }

  // walls
  const wall = (x, y, z, w, h, d) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  wall(0, H / 2, -D / 2, W, H, 0.6);
  wall(-W / 2, H / 2, 0, 0.6, H, D);
  wall(W / 2, H / 2, 0, 0.6, H, D);
  const doorW = 3.2;
  [-1, 1].forEach((s) => {
    wall((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.6);
  });
  wall(0, H - 0.6, D / 2, doorW, 1.2, 0.6);

  // the corbelled ceiling: each course steps in, which is what makes a pyramid inside
  for (let i = 0; i < 4; i++) {
    const inset = i * 0.5;
    [-1, 1].forEach((s) => {
      const course = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, D - 0.6), sand);
      course.position.set(s * (W / 2 - 0.35 - inset), H - 0.25 - i * 0.5, 0);
      scene.add(course);
      const lip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, D - 0.6), sandDark);
      lip.position.set(s * (W / 2 - 0.7 - inset), H - 0.5 - i * 0.5, 0);
      scene.add(lip);
    });
  }
  const cap = new THREE.Mesh(new THREE.BoxGeometry(W - 4.4, 0.4, D - 0.6), m(0xd9c49a, { emissive: 0x4a3a24, emissiveIntensity: 0.35 }));
  cap.position.set(0, H - 2.2, 0);
  scene.add(cap);
  const roofLight = new THREE.PointLight(0xffd9a8, 1.1, 28, 1.4);
  roofLight.position.set(0, H - 4.6, 2);
  scene.add(roofLight);

  // a shaft of daylight through a gap high in the ceiling, the light you notice first
  const poolC = document.createElement('canvas');
  poolC.width = poolC.height = 128;
  const poolG = poolC.getContext('2d');
  const rg = poolG.createRadialGradient(64, 64, 6, 64, 64, 62);
  rg.addColorStop(0, 'rgba(255,233,192,0.5)');
  rg.addColorStop(0.55, 'rgba(255,233,192,0.2)');
  rg.addColorStop(1, 'rgba(255,233,192,0)');
  poolG.fillStyle = rg;
  poolG.fillRect(0, 0, 128, 128);
  const poolTex = new THREE.CanvasTexture(poolC);
  poolTex.colorSpace = THREE.SRGBColorSpace;
  const pool = new THREE.Mesh(
    new THREE.CircleGeometry(2.4, 26),
    new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false })
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0, 0.02, -2.5);
  scene.add(pool);
  const sun = new THREE.SpotLight(0xfff0d0, 2.2, 26, 0.55, 0.6, 1.2);
  sun.position.set(0, H - 0.4, -2.5);
  sun.target.position.set(0, 0, -2.5);
  scene.add(sun, sun.target);

  // braziers down the gallery
  const flameMat = new THREE.MeshStandardMaterial({
    color: 0xffb457,
    emissive: 0xff8c2a,
    emissiveIntensity: 1.4,
    roughness: 0.6,
  });
  const flames = [];
  [-8, 0, 8].forEach((z) => {
    [-1, 1].forEach((s) => {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.2, 0.34, 10), m(0x6b5232, { metalness: 0.4 }));
      bowl.position.set(s * 5.4, 1.1, z);
      scene.add(bowl);
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 1.0, 8), m(0x5a4528));
      stand.position.set(s * 5.4, 0.5, z);
      scene.add(stand);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 8), flameMat.clone());
      flame.position.set(s * 5.4, 1.5, z);
      scene.add(flame);
      flames.push(flame);
    });
  });

  // columns down the gallery, and light with them: an empty hall of this size goes flat
  [-6.5, 0, 6.5].forEach((z) => {
    [-1, 1].forEach((s) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 5.4, 10), sand);
      col.position.set(s * 4.4, 2.7, z);
      scene.add(col);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.3, 1.1), sandDark);
      base.position.set(s * 4.4, 0.15, z);
      scene.add(base);
    });
  });
  [-5, 5].forEach((z) => {
    const lamp = new THREE.PointLight(0xffcf94, 0.9, 20, 1.5);
    lamp.position.set(0, 3.2, z);
    scene.add(lamp);
  });

  // wall reliefs: raised panels with rows of carved marks
  [-1, 1].forEach((s) => {
    [-6, 2].forEach((z) => {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.4, 4.2), m(0x8e6b3c));
      panel.position.set(s * (W / 2 - 0.36), 3.2, z);
      scene.add(panel);
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 7; col++) {
          const glyph = new THREE.Mesh(
            new THREE.BoxGeometry(0.06, 0.16 + ((row + col) % 3) * 0.06, 0.3),
            m(0x4e3620)
          );
          glyph.position.set(s * (W / 2 - 0.42), 2.4 + row * 0.62, z - 1.6 + col * 0.54);
          scene.add(glyph);
        }
      }
    });
  });

  // the burial chamber: a platform and the granite sarcophagus on it
  const platform = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.35, 7.0), sandDark);
  platform.position.set(0, 0.17, -10.2);
  scene.add(platform);
  const platformEdge = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.08, 7.2), m(0xc9a45c, { metalness: 0.4, roughness: 0.5 }));
  platformEdge.position.set(0, 0.36, -10.2);
  scene.add(platformEdge);
  const chest = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.15, 3.3), m(0xa89a80, { roughness: 0.8 }));
  chest.position.set(0, 0.9, -10.2);
  scene.add(chest);
  const gold = m(0xc9a45c, { metalness: 0.55, roughness: 0.35 });
  [-1.25, 0, 1.25].forEach((dz) => {
    const bandM = new THREE.Mesh(new THREE.BoxGeometry(1.97, 0.13, 0.18), gold);
    bandM.position.set(0, 0.9, -10.2 + dz);
    scene.add(bandM);
  });
  const lid = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.2, 3.44), m(0xbcae94));
  lid.position.set(0, 1.57, -10.2);
  scene.add(lid);
  // the raised head end with a carved face: without it the coffin reads as a crate
  const headEnd = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.52, 1.25), m(0xc4b69a));
  headEnd.position.set(0, 1.9, -11.25);
  scene.add(headEnd);
  const headCap = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.16, 1.1), m(0xd0c3a6));
  headCap.position.set(0, 2.22, -11.25);
  scene.add(headCap);
  const face = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.24, 0.1), gold);
  face.position.set(0, 1.94, -11.88);
  scene.add(face);
  [-0.24, 0.24].forEach((x) => {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.1, 0.06), m(0x241c14));
    eye.position.set(x, 1.9, -11.96);
    scene.add(eye);
  });
  const footBand = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.16, 0.55), gold);
  footBand.position.set(0, 1.6, -8.75);
  scene.add(footBand);

  // the painted tomb wall behind the sarcophagus: the wall is the painting, the stone courses
  // only frame it. This is what the view from the door runs toward.
  const pc = document.createElement('canvas');
  pc.width = 512;
  pc.height = 320;
  const pg = pc.getContext('2d');
  pg.fillStyle = '#d9bd88';
  pg.fillRect(0, 0, 512, 320);
  pg.fillStyle = '#b8894a';
  pg.fillRect(0, 0, 512, 26);
  pg.fillRect(0, 294, 512, 26);
  pg.fillStyle = '#2f5a6a';
  pg.fillRect(0, 26, 512, 10);
  pg.fillRect(0, 284, 512, 10);
  // the winged sun over the door of the tomb
  pg.fillStyle = '#c9a45c';
  pg.beginPath();
  pg.arc(256, 96, 34, 0, Math.PI * 2);
  pg.fill();
  pg.fillStyle = '#8a6a2c';
  pg.beginPath();
  pg.arc(256, 96, 22, 0, Math.PI * 2);
  pg.fill();
  pg.fillStyle = '#c9a45c';
  for (let i = 1; i <= 4; i++) {
    pg.beginPath();
    pg.moveTo(256 - 34 - i * 26, 96 - i * 5);
    pg.lineTo(256 - 34 - (i - 1) * 26, 96 - 16 - i * 4);
    pg.lineTo(256 - 34 - (i - 1) * 26, 96 + 10 + i * 3);
    pg.lineTo(256 - 34 - i * 26, 96 + 6 + i * 4);
    pg.closePath();
    pg.fill();
    pg.beginPath();
    pg.moveTo(256 + 34 + i * 26, 96 - i * 5);
    pg.lineTo(256 + 34 + (i - 1) * 26, 96 - 16 - i * 4);
    pg.lineTo(256 + 34 + (i - 1) * 26, 96 + 10 + i * 3);
    pg.lineTo(256 + 34 + i * 26, 96 + 6 + i * 4);
    pg.closePath();
    pg.fill();
  }
  // two seated figures and their offering tables
  [-1, 1].forEach((s) => {
    const cx = 256 + s * 132;
    pg.fillStyle = '#7a3f2c';
    pg.beginPath();
    pg.arc(cx, 158, 15, 0, Math.PI * 2);
    pg.fill();
    pg.fillRect(cx - 16, 174, 32, 62);
    pg.fillStyle = '#2f4f3a';
    pg.fillRect(cx - 20, 236, 44, 12);
    pg.fillStyle = '#c9a45c';
    pg.fillRect(cx - 46, 214, 26, 8);
    pg.fillRect(cx - 50, 222, 34, 6);
  });
  // columns of marks either side
  pg.fillStyle = '#4e3620';
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 9; r++) {
      const x = 34 + c * 22;
      const y = 60 + r * 24;
      pg.fillRect(x, y, 3, 14);
      pg.fillRect(x - 4, y + 4, 11, 3);
      pg.fillRect(x + 6, y + 9, 3, 6);
    }
    for (let r = 0; r < 9; r++) {
      const x = 416 + c * 22;
      const y = 60 + r * 24;
      pg.fillRect(x, y, 3, 14);
      pg.fillRect(x - 4, y + 4, 11, 3);
      pg.fillRect(x + 6, y + 9, 3, 6);
    }
  }
  const paintTex = new THREE.CanvasTexture(pc);
  paintTex.colorSpace = THREE.SRGBColorSpace;
  const tombWall = new THREE.Mesh(
    new THREE.PlaneGeometry(9.2, 5.6),
    new THREE.MeshBasicMaterial({ map: paintTex })
  );
  tombWall.position.set(0, 4.0, -D / 2 + 0.34);
  scene.add(tombWall);
  // a stone frame round the painting, so it reads as a painted panel in the wall
  [6.95, 1.05].forEach((y) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.34, 0.3), sandDark);
    rail.position.set(0, y, -D / 2 + 0.42);
    scene.add(rail);
  });
  [-4.9, 4.9].forEach((x) => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 6.2, 0.3), sandDark);
    jamb.position.set(x, 4.0, -D / 2 + 0.42);
    scene.add(jamb);
  });
  const wallWash = new THREE.PointLight(0xffe0b0, 0.9, 16, 1.4);
  wallWash.position.set(0, 3.4, -D / 2 + 2.6);
  scene.add(wallWash);
  // two alabaster jars beside it
  [-2.0, 2.0].forEach((x) => {
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.7, 10), m(0xd8cdb4));
    jar.position.set(x, 0.35 + 0.35, -9.4);
    scene.add(jar);
  });

  // ---- depth pass: the gallery read as a long empty floor from the door. A tomb this size is
  // lined with things - niches cut in the side walls with grave goods, offering tables and jars
  // at the wall bases, torches between the reliefs, a pair of guardians at the chamber and the
  // boat that was meant to carry him, on its sledge.
  const jackal = (x, z, ry) => {
    const g = new THREE.Group();
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.5, 1.7), sandDark);
    plinth.position.y = 0.25;
    g.add(plinth);
    const dark = m(0x241d18);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 1.05), dark);
    body.position.set(0, 0.78, -0.05);
    g.add(body);
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.52, 0.42), dark);
    chest.position.set(0, 0.98, 0.4);
    g.add(chest);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.3, 0.5), dark);
    head.position.set(0, 1.27, 0.58);
    g.add(head);
    [-1, 1].forEach((e) => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.34, 0.1), m(0x1d1713));
      ear.position.set(e * 0.1, 1.5, 0.5);
      g.add(ear);
      [0.35, -0.45].forEach((dz) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.56, 0.12), m(0x1d1713));
        leg.position.set(e * 0.18, 0.53, dz);
        g.add(leg);
      });
    });
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.72), dark);
    tail.position.set(0, 0.76, -0.78);
    g.add(tail);
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
  };
  jackal(-2.9, -7.9, 0.34);
  jackal(2.9, -7.9, -0.34);

  const alabaster = m(0xd8cdb4);
  [-1, 1].forEach((s) => {
    [-11.5, -1.8, 5.4].forEach((z, i) => {
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.9, 1.9), m(0x6b5738));
      back.position.set(s * (W / 2 - 0.2), 1.35, z);
      scene.add(back);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 2.1), sandDark);
      sill.position.set(s * (W / 2 - 0.28), 0.42, z);
      scene.add(sill);
      [-1, 1].forEach((e) => {
        const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.9, 0.18), sandDark);
        jamb.position.set(s * (W / 2 - 0.28), 1.35, z + e * 1.0);
        scene.add(jamb);
      });
      if (i === 1) {
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.1, 0.26), m(0x9d7b46));
        body.position.set(s * (W / 2 - 0.5), 1.05, z);
        scene.add(body);
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.24), m(0xa8875a));
        head.position.set(s * (W / 2 - 0.5), 1.75, z);
        scene.add(head);
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.2, 0.5), sandDark);
        base.position.set(s * (W / 2 - 0.5), 0.5, z);
        scene.add(base);
      } else {
        [-0.45, 0, 0.45].forEach((dz, k) => {
          const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.52 + k * 0.06, 10), alabaster);
          jar.position.set(s * (W / 2 - 0.5), 0.76, z + dz);
          scene.add(jar);
        });
      }
    });
  });

  [-1, 1].forEach((s) => {
    [-13, -5, 2.6, 9].forEach((z) => {
      const table = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 1.5), sandDark);
      table.position.set(s * 5.9, 0.72, z);
      scene.add(table);
      [-1, 1].forEach((e) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.16), sandDark);
        leg.position.set(s * 5.9 + e * 0.42, 0.36, z);
        scene.add(leg);
      });
      [-0.4, 0.1].forEach((dz) => {
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.13, 0.16, 10), alabaster);
        bowl.position.set(s * 5.9, 0.9, z + dz);
        scene.add(bowl);
        const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.17, 0.44, 9), m(0xb0703c));
        jar.position.set(s * 5.9, 1.03, z + dz + 0.34);
        scene.add(jar);
      });
    });
  });

  [-1, 1].forEach((s) => {
    [-3.2, 6.2].forEach((z) => {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.14), m(0x4a3a24, { metalness: 0.4 }));
      bracket.position.set(s * (W / 2 - 0.55), 3.0, z);
      scene.add(bracket);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.11, 0.22, 8), m(0x5a4528, { metalness: 0.4 }));
      cup.position.set(s * (W / 2 - 0.85), 3.1, z);
      scene.add(cup);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.34, 8), flameMat.clone());
      flame.position.set(s * (W / 2 - 0.85), 3.36, z);
      scene.add(flame);
      flames.push(flame);
    });
  });

  const boat = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.36, 3.0), m(0x6d4a2c));
  hull.position.y = 0.62;
  boat.add(hull);
  const hullTop = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.1, 3.0), m(0x8a6136));
  hullTop.position.y = 0.82;
  boat.add(hullTop);
  [-1, 1].forEach((e) => {
    const prow = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.3), m(0x6d4a2c));
    prow.position.set(0, 0.9, e * 1.55);
    prow.rotation.x = e * 0.4;
    boat.add(prow);
  });
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.9, 6), m(0x5a3d24));
  mast.position.set(0, 1.7, 0);
  boat.add(mast);
  const yard = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.7), m(0x5a3d24));
  yard.position.set(0, 2.4, 0);
  boat.add(yard);
  [-0.6, 0.6].forEach((dz) => {
    const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 5), m(0x7a5836));
    oar.position.set(0.42, 0.95, dz);
    oar.rotation.z = 0.3;
    boat.add(oar);
  });
  const sledge = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.22, 3.4), m(0x4a3524));
  sledge.position.y = 0.11;
  boat.add(sledge);
  boat.position.set(-5.6, 0, 4.2);
  scene.add(boat);

  const drift = m(0xa8916a);
  [-1, 1].forEach((s) => {
    [-12, -8.5, -1, 3.5, 7.5, 11].forEach((z) => {
      const dune = new THREE.Mesh(new THREE.SphereGeometry(0.9, 9, 6), drift);
      dune.scale.set(0.7, 0.16, 1.5);
      dune.position.set(s * (W / 2 - 0.75), 0.02, z);
      scene.add(dune);
    });
  });

  // the way out
  addVestibule(scene, { D, doorW, H: 7 });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -6.6);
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

  const bounds = { minX: -W / 2 + 0.9, maxX: W / 2 - 0.9, minZ: -D / 2 + 0.9, maxZ: D / 2 - 0.9 };
  let t = 0;
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 2.6) * 0.05);
    flames.forEach((f, i) => {
      f.scale.set(1, 1 + Math.sin(t * 6 + i) * 0.12, 1);
      f.material.emissiveIntensity = 1.2 + Math.sin(t * 7 + i * 2) * 0.25;
    });
  };

  return {
    scene,
    bounds,
    camDist: 10.5,
    hotspot: { x: 0, z: -6.6, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
