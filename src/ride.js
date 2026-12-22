import * as THREE from 'three';

// ---------------------------------------------------------------- the Nile
// The world had no water: the marina's jetty is a painted front on the street row, so the
// felucca needs a river to sit on. The river starts where the avenue ends, which is the point
// of the ride: you go out and look back down the street you have been walking all evening.

function waterTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#2c5a72');
  grad.addColorStop(0.5, '#356c85');
  grad.addColorStop(1, '#2a5468');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  // long soft highlights, so the surface reads as moving water rather than blue paint
  for (let i = 0; i < 90; i++) {
    const y = Math.random() * 256;
    const w = 20 + Math.random() * 90;
    const x = Math.random() * 256;
    g.fillStyle = `rgba(255, 214, 160, ${0.03 + Math.random() * 0.09})`;
    g.fillRect(x, y, w, 1.5 + Math.random() * 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  return tex;
}

function boat() {
  const g = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: 0x6b4a2e, roughness: 0.85 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xd9c8a4, roughness: 0.8 });
  const sailMat = new THREE.MeshStandardMaterial({
    color: 0xf2e6cd,
    roughness: 0.95,
    side: THREE.DoubleSide,
    emissive: 0xffd9a0,
    emissiveIntensity: 0.12,
  });

  // hull: a box with tapered ends, long enough for two people standing
  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.62, 5.4), hullMat);
  hull.position.y = 0.2;
  g.add(hull);
  [-1, 1].forEach((s) => {
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.05, 1.6, 8, 1, false, 0, Math.PI), hullMat);
    bow.rotation.x = -Math.PI / 2;
    bow.rotation.y = Math.PI / 2;
    bow.position.set(0, 0.2, s * 3.4);
    g.add(bow);
  });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 5.0), trimMat);
  deck.position.y = 0.52;
  g.add(deck);
  // gunwale rail
  [-1, 1].forEach((s) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 5.2), trimMat);
    rail.position.set(s * 1.1, 0.6, 0);
    g.add(rail);
  });

  // mast and lateen sail
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 6.4, 8), hullMat);
  mast.position.set(0, 3.6, -0.6);
  g.add(mast);
  const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 4.6, 6), hullMat);
  yard.position.set(0, 5.2, -0.9);
  yard.rotation.z = 0.42;
  yard.rotation.x = -0.12;
  g.add(yard);
  const sail = new THREE.Mesh(new THREE.BufferGeometry(), sailMat);
  const sailGeo = new THREE.BufferGeometry();
  sailGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([0, 6.0, -1.1, 0, 1.3, -1.6, -2.0, 2.4, -1.0], 3)
  );
  sailGeo.setIndex([0, 1, 2]);
  sailGeo.computeVertexNormals();
  sail.geometry = sailGeo;
  g.add(sail);

  // a small stern lantern, so the boat reads at dusk and gives the deck a light
  const lamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xffe3b0, emissive: 0xffb347, emissiveIntensity: 1.4 })
  );
  lamp.position.set(0, 1.5, -3.0);
  g.add(lamp);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 6), hullMat);
  post.position.set(0, 1.0, -3.0);
  g.add(post);
  const glow = new THREE.PointLight(0xffc98a, 8, 9, 2);
  glow.position.set(0, 1.6, -3.0);
  g.add(glow);
  return g;
}

export function createRide({ scene, dockX, groundHeight = 0 }) {
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(300, 340),
    new THREE.MeshStandardMaterial({ map: waterTexture(), roughness: 0.35, metalness: 0.25, color: 0x9ec6d8 })
  );
  water.rotation.x = -Math.PI / 2;
  // the river has to sit ON the desert floor, not under it: the ground plane is sand at zero,
  // so water at -0.35 was buried and the felucca sailed across dry sand
  water.position.set(dockX + 140, groundHeight + 0.04, 0);
  scene.add(water);

  // the bank: a stone edge and a short pier, so the water has a shore to meet
  const bankMat = new THREE.MeshStandardMaterial({ color: 0xbda67e, roughness: 1 });
  const edge = new THREE.Mesh(new THREE.BoxGeometry(4, 1.1, 60), bankMat);
  edge.position.set(dockX - 2, groundHeight - 0.2, 0);
  scene.add(edge);
  const pierMat = new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 0.95 });
  const pier = new THREE.Mesh(new THREE.BoxGeometry(14, 0.25, 3.2), pierMat);
  pier.position.set(dockX + 5, groundHeight + 0.35, 0);
  scene.add(pier);
  for (let i = 0; i < 4; i++) {
    [-1, 1].forEach((s) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.6, 7), pierMat);
      post.position.set(dockX + 1.5 + i * 4, groundHeight + 0.1, s * 1.5);
      scene.add(post);
    });
  }

  const boatGroup = boat();
  boatGroup.visible = false;
  scene.add(boatGroup);

  // the loop: out from the pier, a long sweep across the river, and back
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(dockX + 8, 0, 0),
    new THREE.Vector3(dockX + 26, 0, 6),
    new THREE.Vector3(dockX + 48, 0, -18),
    new THREE.Vector3(dockX + 40, 0, -52),
    new THREE.Vector3(dockX + 10, 0, -46),
    new THREE.Vector3(dockX + 2, 0, -8),
    new THREE.Vector3(dockX + 8, 0, 0),
  ]);

  let t = 0;
  let active = false;
  const DURATION = 42;
  const tmp = new THREE.Vector3();
  const ahead = new THREE.Vector3();

  return {
    get active() {
      return active;
    },
    get dock() {
      return { x: dockX + 5, z: 0 };
    },
    start() {
      active = true;
      t = 0;
      boatGroup.visible = true;
      boatGroup.position.copy(curve.getPoint(0));
      boatGroup.position.y = groundHeight - 0.18;
    },
    stop() {
      active = false;
      boatGroup.visible = false;
    },
    // returns the deck spot the player stands on
    update(dt, playerRoot, emyRoot) {
      if (!active) return null;
      t = Math.min(1, t + dt / DURATION);
      curve.getPoint(t, tmp);
      curve.getPoint(Math.min(1, t + 0.002), ahead);
      boatGroup.position.set(tmp.x, groundHeight - 0.18 + Math.sin(performance.now() / 900) * 0.04, tmp.z);
      const heading = Math.atan2(ahead.x - tmp.x, ahead.z - tmp.z);
      boatGroup.rotation.y = heading;
      boatGroup.rotation.z = Math.sin(performance.now() / 1400) * 0.012;
      // stand the pair on the deck, facing the way the boat is going
      const fwd = new THREE.Vector3(Math.sin(heading), 0, Math.cos(heading));
      const deckY = boatGroup.position.y + 0.56;
      playerRoot.position.set(tmp.x + fwd.x * 0.6, deckY, tmp.z + fwd.z * 0.6);
      playerRoot.rotation.y = heading;
      if (emyRoot) {
        emyRoot.position.set(tmp.x - fwd.x * 1.1 + fwd.z * 0.5, deckY, tmp.z - fwd.z * 1.1 - fwd.x * 0.5);
        emyRoot.rotation.y = heading;
      }
      if (t >= 1) {
        active = false;
        boatGroup.visible = false;
        return { done: true };
      }
      return { done: false, progress: t };
    },
  };
}
