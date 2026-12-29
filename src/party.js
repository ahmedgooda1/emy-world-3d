import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------------- the party
// A downtown party at night: a raised stage with a truss of coloured spots, a lit dance floor,
// speakers either side, a bar down one wall, and balloons over the stage.

const W = 18;
const D = 22;
const H = 8;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...extra });
}

export function buildParty(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x161319);
  scene.fog = new THREE.Fog(0x161319, 28, 48);

  scene.add(new THREE.AmbientLight(0xb0a6c8, 1.0));
  scene.add(new THREE.HemisphereLight(0x9a86c0, 0x2a2028, 0.8));

  const wallMat = m(0x413a4c);
  const dark = m(0x141216);
  const metal = m(0x8a8f96, { metalness: 0.6, roughness: 0.35 });

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  box(0, 0, 0, W, 0.2, D, dark).position.y = -0.1;
  box(0, H / 2, -D / 2, W, H, 0.4, wallMat);
  box(-W / 2, H / 2, 0, 0.4, H, D, wallMat);
  box(W / 2, H / 2, 0, 0.4, H, D, wallMat);
  const doorW = 3.2;
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, H / 2, D / 2, W / 2 - doorW / 2, H, 0.4, wallMat);
  });
  box(0, H - 0.5, D / 2, doorW, 1.0, 0.4, wallMat);
  box(0, H, 0, W, 0.3, D, m(0x1e1a22));

  // the stage and its back curtain
  const stage = box(0, 0.45, -D / 2 + 2.8, 11.5, 0.9, 5.0, m(0x51465e));
  const lip = box(0, 0.92, -D / 2 + 5.2, 11.5, 0.08, 0.3, metal);
  box(0, 4.0, -D / 2 + 0.62, 11.6, 6.6, 0.1, m(0x5c1c2a));
  for (let i = 0; i < 12; i++) {
    const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 6.6, 10), m(0x7a2438));
    fold.position.set(-5.2 + i * 0.95, 4.0, -D / 2 + 0.85);
    fold.scale.z = 0.55;
    scene.add(fold);
  }
  // a light over the stage itself, so the deck and the booth are not a dark band
  const stageLight = new THREE.PointLight(0xffe2c0, 1.0, 18, 1.4);
  stageLight.position.set(0, 5.0, -D / 2 + 3.2);
  scene.add(stageLight);

  // the truss over the stage with five coloured spots
  box(0, 6.2, -D / 2 + 1.4, 12.4, 0.18, 0.18, metal);
  box(0, 6.2, -D / 2 + 3.4, 12.4, 0.18, 0.18, metal);
  const spotColors = [0xff4fa0, 0x4fc4ff, 0xffd24f, 0x8f5cff, 0x4fffb0];
  spotColors.forEach((c, i) => {
    const x = -4.6 + i * 2.3;
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.5, 10), dark);
    can.position.set(x, 6.0, -D / 2 + 2.4);
    can.rotation.x = 0.45;
    scene.add(can);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.22, 10), new THREE.MeshBasicMaterial({ color: c }));
    lens.position.set(x, 5.75, -D / 2 + 2.28);
    lens.rotation.x = -Math.PI / 2 + 0.45;
    scene.add(lens);
    const lamp = new THREE.PointLight(c, 0.75, 16, 1.6);
    lamp.position.set(x, 5.4, -D / 2 + 3.6);
    scene.add(lamp);
  });

  // the DJ booth and the speakers either side of the stage
  box(0, 1.45, -D / 2 + 2.4, 3.2, 1.1, 0.9, m(0x2e2833));
  box(0, 2.05, -D / 2 + 2.4, 3.4, 0.1, 1.0, metal);
  [-0.8, 0.8].forEach((x) => {
    box(x, 2.15, -D / 2 + 2.4, 0.9, 0.12, 0.7, m(0x3a3a44));
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 12), metal);
    dial.position.set(x, 2.24, -D / 2 + 2.4);
    scene.add(dial);
  });
  [-6.4, 6.4].forEach((x) => {
    box(x, 1.6, -D / 2 + 2.6, 1.1, 3.2, 1.0, m(0x453c50));
    [-0.7, 0, 0.7].forEach((y) => {
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 12), m(0x4a4a52));
      cone.rotation.z = Math.PI / 2;
      cone.position.set(x - Math.sign(x) * 0.58, 1.6 + y, -D / 2 + 2.6);
      scene.add(cone);
    });
  });

  // the dance floor: a grid of coloured tiles, some dark, some lit
  const tileColors = [0xff4fa0, 0x4fc4ff, 0xffd24f, 0x8f5cff, 0x4fffb0];
  for (let i = 0; i < 6; i++) {
    for (let k = 0; k < 6; k++) {
      const lit = (i * 7 + k * 3) % 4 !== 0;
      const tile = new THREE.Mesh(
        new THREE.BoxGeometry(1.05, 0.06, 1.05),
        new THREE.MeshBasicMaterial({ color: lit ? tileColors[(i + k) % tileColors.length] : 0x2a2530 })
      );
      tile.position.set((i - 2.5) * 1.1, 0.04, -D / 2 + 8.2 + k * 1.1);
      scene.add(tile);
    }
  }

  // the bar down the left wall
  box(-W / 2 + 1.0, 0.55, 2.0, 1.4, 1.1, 9.0, m(0x3a2f38));
  box(-W / 2 + 1.0, 1.14, 2.0, 1.6, 0.08, 9.2, metal);
  for (let i = 0; i < 12; i++) {
    const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.34, 8), m([0x6a8a5a, 0x8a5a3a, 0x5a6a8a][i % 3]));
    bottle.position.set(-W / 2 + 1.0, 1.35, -2.2 + i * 0.72);
    scene.add(bottle);
  }
  for (let i = 0; i < 4; i++) {
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.1, 10), m(0x8a3a4a));
    stool.position.set(-W / 2 + 2.4, 0.75, -1.6 + i * 1.9);
    scene.add(stool);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.75, 8), metal);
    leg.position.set(-W / 2 + 2.4, 0.37, -1.6 + i * 1.9);
    scene.add(leg);
  }

  // balloons gathered over the stage
  const balloonColors = [0xff4fa0, 0xffd24f, 0x4fc4ff, 0x4fffb0, 0x8f5cff];
  for (let i = 0; i < 16; i++) {
    const b = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 10, 8),
      m(balloonColors[i % balloonColors.length], { roughness: 0.35 })
    );
    b.position.set(-6 + (i % 8) * 1.7, 6.6 + (i % 3) * 0.4, -D / 2 + 1.2 + Math.floor(i / 8) * 0.7);
    b.scale.set(1, 1.15, 1);
    scene.add(b);
    const string = new THREE.Mesh(new THREE.BoxGeometry(0.015, 1.6, 0.015), m(0xd8d2c0));
    string.position.set(b.position.x, b.position.y - 1.2, b.position.z);
    scene.add(string);
  }

  // hanging lamps over the floor
  [[-3, 4], [3, 4], [0, 8]].forEach(([x, z]) => {
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.5, 12, 1, true), m(0x2a2530));
    shade.position.set(x, 5.6, z);
    scene.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe0a8 }));
    bulb.position.set(x, 5.35, z);
    scene.add(bulb);
    const lamp = new THREE.PointLight(0xffd9a0, 0.6, 16, 1.5);
    lamp.position.set(x, 5.2, z);
    scene.add(lamp);
  });

  [[-4.5, 0xff6ab0, 1.1], [4.5, 0x5ac8ff, 1.1], [0, 0xffd98a, 0.9]].forEach(([x, c, i]) => {
    const wash = new THREE.PointLight(c, i, 26, 1.3);
    wash.position.set(x, 5.0, -D / 2 + 6.0);
    scene.add(wash);
  });
  [[-5, 0xffb070, 0.8], [5, 0xc08cff, 0.8]].forEach(([x, c, i]) => {
    const wash = new THREE.PointLight(c, i, 22, 1.3);
    wash.position.set(x, 4.4, 3.5);
    scene.add(wash);
  });

  // ---- the hall read as a lit floor in a black room. A party has tables round the dance floor
  // with drinks on them, chairs pulled out, and people on their feet.
  const cloth = m(0xe8e2d4);
  const chairMat = m(0x6a5a6e);
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xdfe8ea,
    transparent: true,
    opacity: 0.75,
    roughness: 0.2,
  });
  const tablePos = [
    [-6.3, 7.6],
    [6.3, 7.6],
    [-6.3, -5.6],
    [6.3, -5.6],
    [-3.9, 8.8],
    [3.9, 8.8],
  ];
  tablePos.forEach(([x, z], ti) => {
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.08, 16), cloth);
    top.position.set(x, 0.74, z);
    scene.add(top);
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.68, 0.72, 16, 1, true), m(0xdcd6c8));
    skirt.position.set(x, 0.38, z);
    scene.add(skirt);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + ti;
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.16, 8), glassMat);
      glass.position.set(x + Math.cos(a) * 0.4, 0.86, z + Math.sin(a) * 0.4);
      scene.add(glass);
    }
    const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.32, 8), m(0x3a5a3a));
    bottle.position.set(x, 0.94, z);
    scene.add(bottle);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const cx = x + Math.cos(a) * 1.15;
      const cz = z + Math.sin(a) * 1.15;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.46), chairMat);
      seat.position.set(cx, 0.46, cz);
      seat.rotation.y = -a;
      scene.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.08), chairMat);
      back.position.set(cx + Math.cos(a) * 0.2, 0.7, cz + Math.sin(a) * 0.2);
      back.rotation.y = -a;
      scene.add(back);
      [-1, 1].forEach((e) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.46, 6), metal);
        leg.position.set(cx + Math.cos(a + Math.PI / 2) * 0.18 * e, 0.23, cz + Math.sin(a + Math.PI / 2) * 0.18 * e);
        scene.add(leg);
      });
    }
  });

  // sconces up the side walls, so the room is dark on purpose rather than unlit
  [-1, 1].forEach((s) => {
    [-6, 0, 6].forEach((z) => {
      const shade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.5, 0.3), m(0x2a2530));
      shade.position.set(s * (W / 2 - 0.26), 3.4, z);
      scene.add(shade);
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.2), new THREE.MeshBasicMaterial({ color: 0xffcf8a }));
      glow.position.set(s * (W / 2 - 0.34), 3.4, z);
      scene.add(glow);
    });
  });

  // people on the floor and at the bar
  const person = (x, z, ry, shirt, skin) => {
    const g = new THREE.Group();
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.8, 0.26), m(0x2a2630));
    legs.position.y = 0.4;
    g.add(legs);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.6, 0.28), m(shirt));
    body.position.y = 1.1;
    g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), m(skin));
    head.position.y = 1.55;
    g.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), m(0x201812));
    hair.position.y = 1.57;
    g.add(hair);
    [-1, 1].forEach((e) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.52, 0.12), m(shirt));
      arm.position.set(e * 0.26, 1.08, 0);
      arm.rotation.z = e * 0.35;
      g.add(arm);
    });
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
    return g;
  };
  person(-1.2, 0.6, 0.4, 0xe0705a, 0x9a6a44);
  person(1.4, -0.4, -0.6, 0x4a7ab0, 0x8d5a3a);
  person(-0.4, 2.2, 2.2, 0xe8d9b0, 0xa87a52);
  person(2.2, 2.4, -1.1, 0x8f5cff, 0x7a4a30);
  person(-2.4, -1.6, 0.9, 0x4fffb0, 0x9a6a44);
  person(-6.9, 2.6, 1.4, 0xd8d2c0, 0x8d5a3a);
  person(6.6, 3.4, -1.6, 0xffd24f, 0xa87a52);

  addVestibule(scene, { D, doorW, H: 6.5 });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -D / 2 + 7.4);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 1.85, 28),
    new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.1;
  hotspot.add(ring);
  // the ring read as a pale stain on the floor, not as light: keep the hotspot for gameplay,
  // never draw it
  hotspot.visible = false;
  scene.add(hotspot);

  const bounds = { minX: -W / 2 + 0.9, maxX: W / 2 - 0.9, minZ: -D / 2 + 0.9, maxZ: D / 2 - 0.9 };
  let t = 0;
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 3.0) * 0.06);
  };

  return {
    scene,
    bounds,
    camDist: 11,
    hotspot: { x: 0, z: -D / 2 + 7.4, r: 2.4 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
