import * as THREE from 'three';
import { pickup } from './sound.js';

// ---------------------------------------------------------------- the twelve
// Things that belong to this world, each its own shape and a colour the golden street never
// uses, so a player scanning a block catches one without an arrow pointing at it.
// Street items sit in the open in front of a landmark; place items sit inside that place.
export const ITEMS = [
  { id: 'lantern', name: 'فانوس رمضان', color: 0x3f7bff, kind: 'lantern', street: { near: 'mosque', side: 1 } },
  { id: 'tea', name: 'كوباية شاي', color: 0xff3b52, kind: 'tea', street: { near: 'cafe', side: -1 } },
  { id: 'fez', name: 'طربوش', color: 0xd9203a, kind: 'fez', street: { near: 'cinema', side: 1 } },
  { id: 'rug', name: 'سجادة ملفوفة', color: 0x8a3ff0, kind: 'rug', street: { near: 'mall', side: -1 } },
  { id: 'ball', name: 'كورة قدم', color: 0xf4f4f4, kind: 'ball', street: { near: 'uni', side: 1 } },
  { id: 'cat', name: 'تمثال قط', color: 0x22c8b8, kind: 'cat', place: 'gem', depth: 0.55, side: 1 },
  { id: 'scroll', name: 'بردية', color: 0x1fbf6a, kind: 'scroll', place: 'pyramids', depth: 0.5, side: -1 },
  { id: 'clock', name: 'ساعة منبّه', color: 0x9ae02f, kind: 'clock', place: 'dorm', depth: 0.6, side: 1 },
  { id: 'fan', name: 'مروحة ورقية', color: 0xff4f9a, kind: 'fan', place: 'park', depth: 0.55, side: -1 },
  { id: 'float', name: 'كرة زجاج عائمة', color: 0x2fd6e8, kind: 'float', place: 'nile', depth: 0.5, side: 1 },
  { id: 'drum', name: 'طبل', color: 0xd12fd6, kind: 'drum', place: 'party', depth: 0.45, side: -1 },
  { id: 'reel', name: 'بكرة فيلم', color: 0xd8dfea, kind: 'reel', place: 'cinema', depth: 0.62, side: 1 },
];

export const TOTAL = ITEMS.length;

let glowTex = null;
function glowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.32, 'rgba(255,255,255,0.5)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  glowTex = new THREE.CanvasTexture(c);
  return glowTex;
}

function body(color, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.42,
    roughness: 0.42,
    metalness: 0.08,
    flatShading: true,
    ...extra,
  });
}

// one builder per kind: primitives only, no textures, so nothing extra is fetched and the
// shapes still read at a glance from across a street
function buildModel(kind, color) {
  const g = new THREE.Group();
  const M = body(color);
  const M2 = body(new THREE.Color(color).multiplyScalar(0.62).getHex());

  if (kind === 'lantern') {
    const dark = body(0x1b2f6b);
    // glass body: an eight-sided drum, so the facets catch the light
    const glass = body(color, { transparent: true, opacity: 0.62, depthWrite: false });
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.3, 8), glass);
    drum.position.y = 0.2;
    g.add(drum);
    // the flame inside, seen through the glass
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), body(0xffe9a8));
    flame.position.y = 0.2;
    flame.material.emissiveIntensity = 1.6;
    g.add(flame);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.3, 0.014), dark);
      rib.position.set(Math.sin(a) * 0.128, 0.2, Math.cos(a) * 0.128);
      g.add(rib);
    }
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.1, 8), dark);
    cap.position.y = 0.4;
    g.add(cap);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), dark);
    finial.position.y = 0.47;
    g.add(finial);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.04, 8), dark);
    base.position.y = 0.03;
    g.add(base);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 12), dark);
    handle.position.y = 0.53;
    g.add(handle);
  } else if (kind === 'tea') {
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.058, 0.16, 14), M);
    glass.position.y = 0.1;
    g.add(glass);
    const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.06, 14), body(0x7a2410));
    tea.position.y = 0.12;
    g.add(tea);
    const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.014, 16), M2);
    saucer.position.y = 0.007;
    g.add(saucer);
  } else if (kind === 'fez') {
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.15, 0.17, 14), M);
    hat.position.y = 0.085;
    g.add(hat);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.012, 14), M2);
    top.position.y = 0.175;
    g.add(top);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.07, 5), M2);
    cord.position.set(0.02, 0.215, 0);
    g.add(cord);
    const tassel = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), M2);
    tassel.position.set(0.02, 0.255, 0);
    g.add(tassel);
  } else if (kind === 'rug') {
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.5, 14), M);
    roll.rotation.z = Math.PI / 2;
    roll.position.y = 0.11;
    g.add(roll);
    [-0.25, 0.25].forEach((x) => {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.02, 14), M2);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(x, 0.11, 0);
      g.add(cap);
    });
  } else if (kind === 'ball') {
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 14), M);
    ball.position.y = 0.19;
    g.add(ball);
    const dark = body(0x241f28);
    const dirs = [
      [0, 1, 0],
      [0.9, 0.35, 0.3],
      [-0.8, 0.3, -0.5],
      [0.2, -0.9, 0.35],
      [-0.3, 0.2, 0.95],
    ];
    dirs.forEach(([x, y, z]) => {
      const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.072, 0), dark);
      const v = new THREE.Vector3(x, y, z).normalize().multiplyScalar(0.175);
      p.position.set(v.x, 0.19 + v.y, v.z);
      g.add(p);
    });
  } else if (kind === 'cat') {
    const bodyM = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.14, 4, 10), M);
    bodyM.position.y = 0.2;
    g.add(bodyM);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 10), M);
    head.position.y = 0.36;
    g.add(head);
    [-1, 1].forEach((s) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.07, 4), M2);
      ear.position.set(s * 0.045, 0.425, 0);
      g.add(ear);
    });
    const tail = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 5, 10, Math.PI * 1.1), M2);
    tail.position.set(0, 0.13, -0.07);
    tail.rotation.set(Math.PI / 2, 0, 0.6);
    g.add(tail);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.14), M2);
    plinth.position.y = 0.025;
    g.add(plinth);
  } else if (kind === 'scroll') {
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 14), M);
    roll.rotation.z = Math.PI / 2;
    roll.position.y = 0.16;
    g.add(roll);
    [-0.2, 0.2].forEach((x) => {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.03, 14), M2);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(x, 0.16, 0);
      g.add(cap);
    });
  } else if (kind === 'clock') {
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.09, 18), M);
    bell.rotation.x = Math.PI / 2;
    bell.position.y = 0.18;
    g.add(bell);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.105, 20), body(0xf7f4e6));
    face.position.set(0, 0.18, 0.048);
    g.add(face);
    [-1, 1].forEach((s) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), M2);
      b.position.set(s * 0.06, 0.3, 0);
      g.add(b);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 6), M2);
      foot.position.set(s * 0.06, 0.03, 0.02);
      g.add(foot);
    });
  } else if (kind === 'fan') {
    const leaf = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.012, 16, 1, false, -0.5, 1.0), M);
    leaf.rotation.x = Math.PI / 2;
    leaf.position.y = 0.24;
    g.add(leaf);
    for (let i = 0; i < 5; i++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.27, 0.008), M2);
      const a = -0.5 + (i / 4) * 1.0;
      rib.position.set(Math.sin(a) * 0.13, 0.11 + Math.cos(a) * 0.13, 0);
      rib.rotation.z = -a;
      g.add(rib);
    }
  } else if (kind === 'float') {
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 14), M);
    ball.position.y = 0.19;
    g.add(ball);
    const rope = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.013, 6, 18), M2);
    rope.position.y = 0.19;
    rope.rotation.x = Math.PI / 2;
    g.add(rope);
  } else if (kind === 'drum') {
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 16), M);
    shell.position.y = 0.16;
    g.add(shell);
    const head1 = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.012, 16), body(0xf7f4e6));
    head1.position.y = 0.265;
    g.add(head1);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.014, 6, 20), M2);
    rim.position.y = 0.26;
    rim.rotation.x = Math.PI / 2;
    g.add(rim);
  } else if (kind === 'reel') {
    [-0.03, 0.03].forEach((z) => {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.016, 20), M);
      disc.rotation.x = Math.PI / 2;
      disc.position.set(0, 0.22, z);
      g.add(disc);
    });
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 12), M2);
    hub.rotation.x = Math.PI / 2;
    hub.position.y = 0.22;
    g.add(hub);
    for (let i = 0; i < 3; i++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.012), M2);
      spoke.position.y = 0.22;
      spoke.rotation.z = (i / 3) * Math.PI;
      g.add(spoke);
    }
  }
  return g;
}

// ---------------------------------------------------------------- sound
// the chime goes through the game's one audio context, the one the first tap unlocked. It used to
// build its own context here, which a phone would have created outside a gesture and left
// suspended: the first pickup would have been silent.
function chime(step) {
  pickup(step);
}

// ---------------------------------------------------------------- system
export function createCollectibles({ onPick, onAllFound } = {}) {
  const found = new Set();
  const live = []; // { def, group, glow, mats, baseY, phase, scene }
  const bursts = []; // sparkle particles, short-lived
  let t = 0;
  let unlocked = false;

  function spawn(def, x, y, z, scene) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    const model = buildModel(def.kind, def.color);
    model.scale.setScalar(0.75);
    group.add(model);

    const mats = [];
    model.traverse((o) => {
      if (o.isMesh && o.material && o.material.emissiveIntensity !== undefined) mats.push(o.material);
    });

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture(),
        color: def.color,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.32,
      })
    );
    glow.scale.setScalar(1.2);
    glow.position.y = 0.18;
    group.add(glow);

    // a soft ring on the ground under it, so at eight metres it reads as a pickup and not as litter
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.34, 0.52, 20),
      new THREE.MeshBasicMaterial({
        color: def.color,
        transparent: true,
        opacity: 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -y + 0.03;
    group.add(ring);

    scene.add(group);
    const item = { def, group, glow, ring, mats, baseY: y + 0.18, phase: Math.random() * 6.28, scene };
    live.push(item);
    return item;
  }

  function removeItem(item) {
    item.scene.remove(item.group);
    item.group.traverse((o) => {
      if (o.isMesh) o.geometry.dispose();
    });
    const i = live.indexOf(item);
    if (i >= 0) live.splice(i, 1);
  }

  function sparkle(scene, at, color) {
    const sprites = [];
    for (let i = 0; i < 14; i++) {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTexture(),
          color,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: 1,
        })
      );
      const a = Math.random() * Math.PI * 2;
      const up = 0.6 + Math.random() * 1.4;
      s.position.copy(at);
      s.scale.setScalar(0.14 + Math.random() * 0.1);
      s.userData.v = new THREE.Vector3(Math.cos(a) * (0.6 + Math.random()), up, Math.sin(a) * (0.6 + Math.random()));
      scene.add(s);
      sprites.push(s);
    }
    bursts.push({ sprites, life: 0 });
  }

  function collect(item) {
    const at = item.group.position.clone();
    at.y += 0.25;
    const scene = item.scene;
    const color = item.def.color;
    removeItem(item);
    sparkle(scene, at, color);
    chime(found.size);
    if (!found.has(item.def.id)) found.add(item.def.id);
    if (onPick) onPick(item.def, found.size);
    if (found.size >= TOTAL && !unlocked) {
      unlocked = true;
      if (onAllFound) onAllFound();
    }
  }

  function addStreet(scene, world) {
    ITEMS.filter((d) => d.street).forEach((def) => {
      if (found.has(def.id)) return;
      const spot = world.places.get(def.street.near);
      if (!spot) return;
      // stand the item in the open in front of the landmark, a little to one side
      const dx = spot.entrance.x - spot.center.x;
      const dz = spot.entrance.z - spot.center.z;
      const len = Math.hypot(dx, dz) || 1;
      const ox = dx / len;
      const oz = dz / len;
      const x = spot.entrance.x + ox * 2.6 - oz * def.street.side * 3.4;
      const z = spot.entrance.z + oz * 2.6 + ox * def.street.side * 3.4;
      const y = (world.heightAt(x, z) || 0) + 0.78;
      spawn(def, x, y, z, scene);
    });
  }

  function addInterior(placeId, room) {
    ITEMS.filter((d) => d.place === placeId).forEach((def) => {
      if (found.has(def.id)) return;
      if (live.some((it) => it.def.id === def.id)) return;
      const b = room.bounds;
      const x = def.side * Math.max(1.2, b.maxX - 1.9);
      const z = b.minZ + def.depth * (b.maxZ - b.minZ);
      spawn(def, x, 0.78, z, room.scene);
    });
  }

  function update(dt, playerPos, currentScene) {
    t += dt;
    for (let i = live.length - 1; i >= 0; i--) {
      const it = live[i];
      const inScene = it.scene === currentScene;
      if (!inScene) continue;
      it.group.position.y = it.baseY + Math.sin(t * 1.7 + it.phase) * 0.14;
      it.group.rotation.y += dt * 0.9;
      const pulse = 0.55 + 0.45 * Math.sin(t * 2.4 + it.phase);
      it.glow.scale.setScalar(1.1 + pulse * 0.55);
      it.glow.material.opacity = 0.34 + pulse * 0.3;
      for (const m of it.mats) m.emissiveIntensity = 0.55 + pulse * 0.55;
      if (it.ring) {
        it.ring.scale.setScalar(1 + pulse * 0.12);
        it.ring.material.opacity = 0.18 + pulse * 0.2;
      }
      const dx = it.group.position.x - playerPos.x;
      const dz = it.group.position.z - playerPos.z;
      if (dx * dx + dz * dz < 1.15 * 1.15) collect(it);
    }
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.life += dt;
      const k = b.life / 0.85;
      for (const s of b.sprites) {
        s.position.addScaledVector(s.userData.v, dt);
        s.userData.v.y -= dt * 2.2;
        s.material.opacity = Math.max(0, 1 - k);
      }
      if (k >= 1) {
        for (const s of b.sprites) {
          if (s.parent) s.parent.remove(s);
          s.material.dispose();
        }
        bursts.splice(i, 1);
      }
    }
  }

  function setFound(ids) {
    found.clear();
    (ids || []).forEach((id) => found.add(id));
    for (let i = live.length - 1; i >= 0; i--) {
      if (found.has(live[i].def.id)) removeItem(live[i]);
    }
    unlocked = found.size >= TOTAL;
  }

  return {
    addStreet,
    addInterior,
    update,
    setFound,
    get found() {
      return found;
    },
    get count() {
      return found.size;
    },
    get items() {
      return ITEMS;
    },
    live,
  };
}
