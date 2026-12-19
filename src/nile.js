import * as THREE from 'three';
import { addVestibule } from './vestibule.js';

// ---------------------------------------------------------- مرسى النيل
// The Nile marina: a stone quay, the river running away from you, a felucca with its lateen
// sail up at the mooring, the far bank with palms, and the river light at golden hour.

const W = 16;
const D = 20;
const H = 7;

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...extra });
}

export function buildNile(place) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe8b98a);
  scene.fog = new THREE.Fog(0xe8b98a, 40, 92);

  scene.add(new THREE.AmbientLight(0xffe6cc, 1.05));
  scene.add(new THREE.HemisphereLight(0xffd8b0, 0x4a6a70, 0.8));
  const sun = new THREE.DirectionalLight(0xffc890, 0.9);
  sun.position.set(-9, 8, -12);
  scene.add(sun);

  const stone = m(0xc8b696);
  const stoneDark = m(0xa8977a);
  const wood = m(0x8a6440);
  const darkWood = m(0x6a4a30);
  const sailCloth = m(0xf2e8d4, { side: THREE.DoubleSide });
  const water = m(0x2e6a7a, { roughness: 0.25, metalness: 0.35 });
  const leaf = m(0x3e6a3c);

  const box = (x, y, z, w, h, d, mat) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };
  const cyl = (x, y, z, rt, rb, h, mat, seg = 12) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  };
  const ball = (x, y, z, r, mat, sy = 1) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), mat);
    mesh.position.set(x, y, z);
    mesh.scale.y = sy;
    scene.add(mesh);
    return mesh;
  };

  // the low sun and two bands of haze, so the sky is a golden hour and not a flat peach
  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(1.9, 30), new THREE.MeshBasicMaterial({ color: 0xfff0c0 }));
  sunDisc.position.set(-4.0, 6.2, -34.0);
  scene.add(sunDisc);
  [[9.0, 0.14], [11.6, 0.1], [14.2, 0.07]].forEach(([y, o], i) => {
    const band = new THREE.Mesh(
      new THREE.PlaneGeometry(W + 26, 1.6 + i * 0.9),
      new THREE.MeshBasicMaterial({ color: 0xffd8a8, transparent: true, opacity: o })
    );
    band.position.set(0, y, -33.0 + i * 0.5);
    scene.add(band);
  });

  // ---- the river: a wide sheet of water with a lighter band of reflected sky
  const river = new THREE.Mesh(new THREE.PlaneGeometry(W + 26, 26), water);
  river.rotation.x = -Math.PI / 2;
  river.position.set(0, -0.35, -13.0);
  scene.add(river);
  const sheen = new THREE.Mesh(
    new THREE.PlaneGeometry(W + 26, 7),
    new THREE.MeshBasicMaterial({ color: 0xf0c89a, transparent: true, opacity: 0.22 })
  );
  sheen.rotation.x = -Math.PI / 2;
  sheen.position.set(0, -0.33, -22.0);
  scene.add(sheen);
  // ripples: thin light strips that slide along the water
  const ripples = [];
  for (let i = 0; i < 22; i++) {
    const w = 0.8 + Math.random() * 2.6;
    const r = new THREE.Mesh(
      new THREE.PlaneGeometry(w, 0.1),
      new THREE.MeshBasicMaterial({ color: 0xffe0c0, transparent: true, opacity: 0.18 + Math.random() * 0.18 })
    );
    r.rotation.x = -Math.PI / 2;
    r.position.set(-9 + Math.random() * 18, -0.32, -3.5 - Math.random() * 17);
    scene.add(r);
    ripples.push({ mesh: r, speed: 0.12 + Math.random() * 0.2, x0: r.position.x });
  }

  // ---- the quay: stone paving from the gate to the water, a kerb, and the embankment face
  box(0, -0.1, 3.2, W, 0.2, D - 3.0, stone);
  box(0, -0.28, -2.1, W, 0.9, 0.5, stoneDark);
  box(0, -0.02, -1.85, W, 0.16, 0.16, stone);
  // paving joints, so the quay is not one blank sheet
  for (let i = 0; i < 9; i++) {
    box(-7.2 + i * 1.8, 0.005, 3.2, 0.06, 0.01, D - 3.2, stoneDark);
  }
  for (let i = 0; i < 6; i++) {
    box(0, 0.005, -1.6 + i * 1.9, W, 0.01, 0.06, stoneDark);
  }

  // ---- bollards and a mooring rope along the edge
  for (let i = 0; i < 5; i++) {
    const x = -6.4 + i * 3.2;
    cyl(x, 0.35, -1.7, 0.14, 0.18, 0.7, stoneDark, 10);
    ball(x, 0.72, -1.7, 0.15, stoneDark, 0.8);
  }

  // ---- the felucca: hull, mast, lateen sail, deck, tiller
  const boat = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.SphereGeometry(1.0, 16, 12), darkWood);
  hull.scale.set(1.1, 0.45, 3.0);
  hull.position.y = 0.1;
  boat.add(hull);
  const gunwale = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.16, 5.6), wood);
  gunwale.position.y = 0.42;
  boat.add(gunwale);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.1, 5.3), m(0xb08a5a));
  deck.position.y = 0.4;
  boat.add(deck);
  // the raised stern and bow
  box(0, 0.55, -2.5, 1.9, 0.3, 0.7, wood);
  boat.add(box(0, 0.55, 2.5, 1.7, 0.26, 0.6, wood));
  // the mast, stepped forward of centre
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 5.6, 8), wood);
  mast.position.set(0, 3.1, 0.5);
  boat.add(mast);
  // the lateen yard, slung steeply from the masthead
  const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 5.3, 6), wood);
  yard.position.set(1.3, 3.4, 0.08);
  yard.rotation.z = 0.515;
  boat.add(yard);
  // the sail: a triangle hanging off the yard, billowing a little
  const sailShape = new THREE.Shape();
  sailShape.moveTo(-0.35, 5.5);
  sailShape.lineTo(2.5, 0.9);
  sailShape.lineTo(-2.4, 1.35);
  sailShape.closePath();
  const sail = new THREE.Mesh(new THREE.ShapeGeometry(sailShape), sailCloth);
  sail.position.set(0.1, 0.2, 0.05);
  sail.rotation.y = 0.12;
  sail.rotation.z = 0.03;
  boat.add(sail);
  // a red pennant at the masthead
  const pennant = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.22), m(0xc0453f, { side: THREE.DoubleSide }));
  pennant.position.set(0.4, 5.7, 0.5);
  boat.add(pennant);
  // a small cabin aft and a coil of rope forward
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 1.1), m(0xd8c8a8));
  cabin.position.set(0, 0.85, -1.5);
  boat.add(cabin);
  const cabinRoof = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.1, 1.25), wood);
  cabinRoof.position.set(0, 1.3, -1.5);
  boat.add(cabinRoof);
  const rope = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 6, 14), m(0xc8b48a));
  rope.rotation.x = -Math.PI / 2;
  rope.position.set(0, 0.48, 1.9);
  boat.add(rope);
  // the tiller at the stern
  const tiller = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.2, 6), wood);
  tiller.position.set(0, 0.75, -2.7);
  tiller.rotation.x = 0.5;
  boat.add(tiller);
  boat.position.set(0, 0.1, -5.4);
  boat.rotation.y = 0.12;
  scene.add(boat);
  // the mooring line from the bow to the quay
  const line = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 3.1, 5), m(0xc8b48a));
  line.position.set(0, 0.55, -2.7);
  line.rotation.x = 1.25;
  scene.add(line);

  // ---- a second felucca further out, smaller, so the river has depth
  const far = new THREE.Group();
  const fhull = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.4, 3.0), darkWood);
  far.add(fhull);
  const fmast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.4, 6), wood);
  fmast.position.y = 1.8;
  far.add(fmast);
  const fsailShape = new THREE.Shape();
  fsailShape.moveTo(-0.2, 3.2);
  fsailShape.lineTo(1.5, 0.5);
  fsailShape.lineTo(-1.4, 0.7);
  fsailShape.closePath();
  const fsail = new THREE.Mesh(new THREE.ShapeGeometry(fsailShape), sailCloth);
  fsail.rotation.y = 0.35;
  far.add(fsail);
  far.position.set(-6.2, 0.0, -11.5);
  far.rotation.y = 0.5;
  scene.add(far);

  // ---- the far bank: a dark strip of land with palms and low roofs
  box(0, 0.4, -24.0, W + 26, 1.6, 3.0, m(0x6a7a52));
  for (let i = 0; i < 12; i++) {
    const x = -13 + i * 2.4 + (i % 2) * 0.6;
    const s = 0.7 + (i % 3) * 0.12;
    cyl(x, 2.0 * s, -23.6, 0.1 * s, 0.15 * s, 4.0 * s, m(0x7a6a4a), 6);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.24 * s, 1.7 * s, 4), leaf);
      frond.position.set(x + Math.cos(a) * 0.7 * s, 4.0 * s, -23.6 + Math.sin(a) * 0.7 * s);
      frond.rotation.z = Math.cos(a) * 0.95;
      frond.rotation.x = -Math.sin(a) * 0.95;
      frond.scale.set(1, 1, 0.35);
      scene.add(frond);
    }
  }
  // low roofs behind the palms, warm and hazy
  for (let i = 0; i < 7; i++) {
    const x = -12 + i * 4.0;
    const h = 1.4 + (i % 3) * 0.8;
    box(x, h / 2 + 1.0, -26.5, 3.2, h, 2.4, m(0xb09a80));
  }

  // ---- the quay furniture: a tea kiosk, benches, lanterns on posts, a stack of crates
  box(5.6, 0.6, 5.2, 2.2, 1.2, 1.6, m(0xe0d4b8));
  box(5.6, 1.24, 5.2, 2.4, 0.12, 1.8, wood);
  for (let i = 0; i < 5; i++) {
    box(4.7 + i * 0.45, 2.0, 5.2, 0.44, 0.1, 2.0, i % 2 ? m(0xf0e8d4) : m(0x4a7a7a));
  }
  [-1, 1].forEach((s) => cyl(5.6 + s * 0.95, 1.6, 5.2, 0.05, 0.05, 0.9, wood, 6));
  box(5.6, 1.1, 4.55, 1.2, 0.06, 0.5, m(0x3a3430));
  // the tea glasses on the counter
  for (let i = 0; i < 4; i++) {
    cyl(5.1 + i * 0.3, 1.36, 4.6, 0.05, 0.04, 0.14, m(0xe8d8b0), 8);
  }
  const bench = (x, z, ry) => {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 0.45), wood);
    seat.position.y = 0.48;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.42, 0.08), wood);
    back.position.set(0, 0.76, -0.2);
    g.add(back);
    [-0.7, 0.7].forEach((dx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.4), darkWood);
      leg.position.set(dx, 0.24, 0);
      g.add(leg);
    });
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
  };
  bench(-4.4, 1.4, Math.PI);
  bench(4.2, 2.6, Math.PI);
  bench(-3.6, 6.4, 0.2);
  // lanterns on posts along the edge
  const lampAt = (x, z) => {
    cyl(x, 1.6, z, 0.06, 0.08, 3.2, darkWood, 8);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.26), m(0xffe0a8, { emissive: 0xffd090, emissiveIntensity: 0.8 }));
    lamp.position.set(x, 3.3, z);
    scene.add(lamp);
    const light = new THREE.PointLight(0xffd8a0, 0.55, 11, 1.4);
    light.position.set(x, 3.3, z);
    scene.add(light);
  };
  lampAt(-3.0, -1.2);
  lampAt(3.0, -1.2);
  lampAt(-6.6, 3.4);
  lampAt(6.6, 3.4);
  // crates and a coil of rope by the kiosk
  box(3.0, 0.25, 6.6, 0.6, 0.5, 0.6, wood);
  box(3.0, 0.72, 6.6, 0.55, 0.44, 0.55, m(0xa8865a));
  box(3.7, 0.22, 6.9, 0.5, 0.44, 0.5, wood);

  // ---- the entrance: the standard vestibule, open sky over the gate
  const doorW = 3.0;
  addVestibule(scene, { D, doorW, H: 3.2, floorColor: 0xc8b696, cap: false });
  const gz = D / 2 - 0.2;
  [-1.9, 1.9].forEach((x) => {
    box(x, 1.9, gz, 0.34, 3.8, 0.34, stoneDark);
    box(x, 3.86, gz, 0.5, 0.16, 0.5, stone);
  });
  box(0, 4.1, gz, 4.2, 0.34, 0.34, stone);
  box(0, 4.6, gz, 2.8, 0.7, 0.14, m(0xe8dcc0));
  box(0, 4.6, gz - 0.09, 2.3, 0.16, 0.03, m(0x4a7a7a));
  // shrubs hide the vestibule's side walls
  [-2.7, 2.7].forEach((x) => {
    ball(x, 0.85, gz, 0.85, m(0x4a6a3c), 1.1);
    ball(x + 0.1, 1.75, gz, 0.6, m(0x557844), 1.1);
    ball(x - 0.1, 2.45, gz, 0.42, m(0x4a6a3c), 1.1);
  });

  const hotspot = new THREE.Group();
  hotspot.position.set(0, 0, -1.0);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.0, 1.25, 26),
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
    // the boat rides at its mooring, the pennant lifts, the water moves
    boat.position.y = 0.1 + Math.sin(t * 0.9) * 0.05;
    boat.rotation.z = Math.sin(t * 0.7) * 0.012;
    pennant.rotation.y = Math.sin(t * 1.6) * 0.35;
    far.position.y = Math.sin(t * 0.8 + 1.2) * 0.05;
    ripples.forEach((r) => {
      r.mesh.position.x = r.x0 + Math.sin(t * r.speed * 2) * 0.9;
      r.mesh.material.opacity = 0.12 + Math.abs(Math.sin(t * r.speed * 3)) * 0.22;
    });
    ring.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05);
  };

  return {
    scene,
    bounds: { minX: -W / 2 + 1.0, maxX: W / 2 - 1.0, minZ: -1.2, maxZ: D / 2 - 1.2 },
    camDist: 9,
    hotspot: { x: 0, z: -1.0, r: 1.8 },
    door: { x: 0, z: D / 2 - 1.6, r: 1.8 },
    update,
  };
}
