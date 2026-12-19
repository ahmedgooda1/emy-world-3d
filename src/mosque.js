import * as THREE from 'three';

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
  // the street outside, seen through the doorway
  if (place.facade) {
    const street = new THREE.TextureLoader().load(import.meta.env.BASE_URL + place.facade);
    street.colorSpace = THREE.SRGBColorSpace;
    const sliver = new THREE.Mesh(
      new THREE.PlaneGeometry(6.2, 7.75),
      new THREE.MeshBasicMaterial({ map: street })
    );
    sliver.position.set(0, 3.2, D / 2 + 0.9);
    sliver.rotation.y = Math.PI;
    scene.add(sliver);
  }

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
  const niche = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.4, 0.5), m(0x3b2a20));
  niche.position.set(0, 2.2, -D / 2 + 0.3);
  scene.add(niche);
  // a flat semicircle above the niche, facing into the hall: the cylinder version stuck out
  // of the wall as a brown slab
  const archTop = new THREE.Mesh(new THREE.CircleGeometry(1.3, 22, 0, Math.PI), m(0x3b2a20));
  archTop.position.set(0, 4.4, -D / 2 + 0.52);
  scene.add(archTop);
  const nicheFloor = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 0.7), stoneDark);
  nicheFloor.position.set(0, 0.09, -D / 2 + 0.85);
  scene.add(nicheFloor);
  const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.4, 0.3), gold);
  frameL.position.set(-1.4, 2.2, -D / 2 + 0.5);
  scene.add(frameL);
  const frameR = frameL.clone();
  frameR.position.x = 1.4;
  scene.add(frameR);
  const frameArch = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.13, 8, 16, Math.PI), gold);
  frameArch.position.set(0, 4.4, -D / 2 + 0.5);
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
