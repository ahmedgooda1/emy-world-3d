import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------- جنينة الفرح
// The wedding garden: a gravel path between rows of white chairs, a flowered arch at the
// end, hedges for walls, string lights overhead and a warm evening sky.

const W = 16;
const D = 20;
const H = 5.2;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...extra });
}

export function buildWed(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x5a3c4e);
  scene.fog = new THREE.Fog(0x5a3c4e, 34, 62);

  scene.add(new THREE.AmbientLight(0xffe8d8, 1.05));
  scene.add(new THREE.HemisphereLight(0xffdcb8, 0x4a5a3a, 0.7));
  const dusk = new THREE.DirectionalLight(0xffc890, 0.6);
  dusk.position.set(-9, 11, -6);
  scene.add(dusk);

  const grass = m(0x5a7a44);
  const hedge = m(0x3e6034);
  const gravel = m(0xc8bca0);
  const white = m(0xf2ece0);
  const wood = m(0x8a6440);
  const rose = m(0xd85a6a);
  const cream = m(0xf0e0c0);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };

  // ---- ground: grass, a gravel path down the middle, a stone apron at the arch
  box(0, -0.1, 0, W, 0.2, D, grass);
  box(0, 0.01, 1.0, 3.2, 0.02, D - 2.0, gravel);
  box(0, 0.02, -D / 2 + 3.0, 6.0, 0.02, 5.0, m(0xd8ccb0));
  // scattered grass tufts so the lawn is not a flat sheet
  for (let i = 0; i < 60; i++) {
    const x = -W / 2 + 0.8 + Math.random() * (W - 1.6);
    const z = -D / 2 + 0.8 + Math.random() * (D - 1.6);
    if (Math.abs(x) < 2.2) continue;
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.26, 4), m(0x6a8a50));
    tuft.position.set(x, 0.13, z);
    scene.add(tuft);
  }

  // ---- hedges for walls, with a gap where the door is
  const doorW = 3.0;
  box(0, 1.1, -D / 2, W, 2.2, 0.7, hedge);
  box(-W / 2, 1.1, 0, 0.7, 2.2, D, hedge);
  box(W / 2, 1.1, 0, 0.7, 2.2, D, hedge);
  [-1, 1].forEach((s) => {
    box((s * (W / 2 + doorW / 2)) / 2, 1.1, D / 2, W / 2 - doorW / 2, 2.2, 0.7, hedge);
  });
  // the hedge tops get a slightly lighter crown so they read as foliage
  box(0, 2.22, -D / 2, W, 0.14, 0.8, m(0x4a7040));
  box(-W / 2, 2.22, 0, 0.8, 0.14, D, m(0x4a7040));
  box(W / 2, 2.22, 0, 0.8, 0.14, D, m(0x4a7040));

  // ---- the arch: two posts, a curved top, white drape and flowers
  const az = -D / 2 + 3.0;
  [-1.7, 1.7].forEach((x) => {
    box(x, 1.5, az, 0.24, 3.0, 0.24, wood);
    box(x, 3.0, az, 0.3, 0.12, 0.3, cream);
  });
  // the arch itself: a half torus spanning x, standing upright in the xy plane
  const arc = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.11, 8, 24, Math.PI), wood);
  arc.position.set(0, 3.0, az);
  scene.add(arc);
  // the drape: cloth panels hanging from the arch, gathered at the posts
  [-1.2, -0.6, 0, 0.6, 1.2].forEach((x, i) => {
    const h = 1.9 - Math.abs(x) * 0.3;
    const panel = box(x, 3.0 - h / 2 + 0.05, az + 0.06, 0.42, h, 0.05, white);
    panel.rotation.z = (i - 2) * 0.04;
  });
  // flowers along the arch and bunches at the posts
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI;
    const fx = Math.cos(a) * 1.7;
    const fy = 3.0 + Math.sin(a) * 1.7;
    const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), i % 3 === 0 ? m(0xf0d0d8) : rose);
    bloom.position.set(fx, fy, az + 0.08);
    scene.add(bloom);
    if (i % 2 === 0) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 4), m(0x4a7a44));
      leaf.position.set(fx + 0.1, fy - 0.14, az + 0.1);
      scene.add(leaf);
    }
  }
  [-1.7, 1.7].forEach((x) => {
    for (let i = 0; i < 5; i++) {
      const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), i % 2 ? rose : m(0xf0d0d8));
      bloom.position.set(x + (i - 2) * 0.08, 2.0 + i * 0.16, az + 0.16);
      scene.add(bloom);
    }
  });

  // ---- the chairs: rows either side of the path, facing the arch
  const chairAt = (x, z) => {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.05, 0.44), white);
    seat.position.y = 0.45;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.42, 0.05), white);
    back.position.set(0, 0.68, -0.19);
    g.add(back);
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.45, 0.4), m(0xdad4c6));
    legs.position.y = 0.22;
    g.add(legs);
    g.position.set(x, 0, z);
    scene.add(g);
  };
  for (let row = 0; row < 6; row++) {
    for (let c = 0; c < 3; c++) {
      chairAt(-2.2 - c * 0.62, -5.4 + row * 1.5);
      chairAt(2.2 + c * 0.62, -5.4 + row * 1.5);
    }
  }
  // a white aisle runner laid over the gravel
  box(0, 0.025, -0.6, 1.9, 0.015, 12.0, m(0xe8e0d0));

  // ---- flower beds along the hedges
  const bed = (x, z, w, d) => {
    box(x, 0.12, z, w, 0.24, d, m(0x6a5a44));
    const n = Math.max(3, Math.round(w * d * 1.6));
    for (let i = 0; i < n; i++) {
      const bx = x + (Math.random() - 0.5) * (w - 0.3);
      const bz = z + (Math.random() - 0.5) * (d - 0.3);
      const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), [rose, m(0xf0d0a0), m(0xd8a0d8), m(0xf0f0e0)][i % 4]);
      bloom.position.set(bx, 0.32, bz);
      scene.add(bloom);
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 4), m(0x4a7a44));
      leaf.position.set(bx, 0.24, bz + 0.06);
      scene.add(leaf);
    }
  };
  bed(-W / 2 + 1.4, -4.0, 1.6, 8.0);
  bed(W / 2 - 1.4, -4.0, 1.6, 8.0);
  bed(-W / 2 + 1.4, 6.4, 1.6, 4.0);
  bed(W / 2 - 1.4, 6.4, 1.6, 4.0);

  // ---- poles with string lights, and the bulbs between them
  const poles = [[-6.6, 4.0], [-6.6, -4.0], [6.6, 4.0], [6.6, -4.0]];
  poles.forEach(([x, z]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 3.4, 8), wood);
    p.position.set(x, 1.7, z);
    scene.add(p);
  });
  const stringLight = (x1, z1, x2, z2) => {
    const steps = 14;
    // the wire itself, as short segments following the sag
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps;
      const t1 = (i + 1) / steps;
      const xa = x1 + (x2 - x1) * t0;
      const za = z1 + (z2 - z1) * t0;
      const ya = 3.3 - Math.sin(t0 * Math.PI) * 0.45;
      const xb = x1 + (x2 - x1) * t1;
      const zb = z1 + (z2 - z1) * t1;
      const yb = 3.3 - Math.sin(t1 * Math.PI) * 0.45;
      const len = Math.hypot(xb - xa, yb - ya, zb - za);
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, len, 4), m(0x2a2a2a));
      seg.position.set((xa + xb) / 2, (ya + yb) / 2, (za + zb) / 2);
      seg.lookAt(xb, yb, zb);
      seg.rotateX(Math.PI / 2);
      scene.add(seg);
    }
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const x = x1 + (x2 - x1) * t;
      const z = z1 + (z2 - z1) * t;
      const y = 3.3 - Math.sin(t * Math.PI) * 0.45;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe0a8 }));
      bulb.position.set(x, y - 0.06, z);
      scene.add(bulb);
    }
  };
  stringLight(-6.6, 4.0, 6.6, 4.0);
  stringLight(-6.6, -4.0, 6.6, -4.0);
  stringLight(-6.6, 4.0, -6.6, -4.0);
  stringLight(6.6, 4.0, 6.6, -4.0);
  const l1 = new THREE.PointLight(0xffdca8, 0.6, 18, 1.3);
  l1.position.set(0, 3.2, 2.0);
  scene.add(l1);
  const l2 = new THREE.PointLight(0xffdca8, 0.55, 16, 1.3);
  l2.position.set(0, 3.0, -5.0);
  scene.add(l2);

  // ---- a table by the door with a punch bowl and glasses
  box(4.6, 0.5, 6.4, 2.0, 1.0, 0.8, wood);
  box(4.6, 1.02, 6.4, 2.1, 0.06, 0.9, white);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.2, 0.26, 16), m(0xd8e0e8));
  bowl.position.set(4.4, 1.18, 6.4);
  scene.add(bowl);
  for (let i = 0; i < 6; i++) {
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.14, 8), m(0xe0e8ee));
    glass.position.set(5.0 + (i % 3) * 0.18, 1.12, 6.2 + Math.floor(i / 3) * 0.3);
    scene.add(glass);
  }

  // ---- two flower stands flanking the path near the arch
  [-2.9, 2.9].forEach((x) => {
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.0, 8), white);
    stand.position.set(x, 0.5, az + 2.6);
    scene.add(stand);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), i % 2 ? rose : m(0xf0d0d8));
      bloom.position.set(x + Math.sin(a) * 0.16, 1.1 + (i % 3) * 0.06, az + 2.6 + Math.cos(a) * 0.16);
      scene.add(bloom);
    }
  });

  // a garden is open to the sky, so the vestibule must not put a wall over the gate: the
  // opening keeps its full height and the gate gets a flowered arch of its own
  addVestibule(scene, { D, doorW, H: 3.0, floorColor: 0xc8bca0, cap: false });
  const gz = D / 2 - 0.15;
  const gateArc = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.1, 8, 24, Math.PI), wood);
  gateArc.position.set(0, 3.0, gz);
  scene.add(gateArc);
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI;
    const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), i % 3 === 0 ? m(0xf0d0d8) : rose);
    bloom.position.set(Math.cos(a) * 1.65, 3.0 + Math.sin(a) * 1.65, gz + 0.06);
    scene.add(bloom);
    if (i % 2 === 0) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 4), m(0x4a7a44));
      leaf.position.set(Math.cos(a) * 1.65 + 0.1, 3.0 + Math.sin(a) * 1.65 - 0.14, gz + 0.08);
      scene.add(leaf);
    }
  }
  [-2.05, 2.05].forEach((x) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.0, 8), wood);
    post.position.set(x, 1.5, gz);
    scene.add(post);
    const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24), m(0xffe0a8, { emissive: 0xffd090, emissiveIntensity: 0.6 }));
    lantern.position.set(x, 2.5, gz + 0.18);
    scene.add(lantern);
  });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, az + 2.2);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.2, 1.5, 28),
    new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  hotspot.add(ring);
  // the ring read as a pale stain on the floor, not as light: keep the hotspot for gameplay,
  // never draw it
  hotspot.visible = false;
  scene.add(hotspot);

  let t = 0;
  const update = (dt) => {
    t += dt;
    ring.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05);
  };

  return {
    scene,
    bounds: { minX: -W / 2 + 1.0, maxX: W / 2 - 1.0, minZ: -D / 2 + 1.4, maxZ: D / 2 - 1.2 },
    camDist: 9,
    hotspot: { x: 0, z: az + 2.2, r: 1.9 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
