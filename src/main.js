import * as THREE from 'three';
import './style.css';
import { PLACES, TOUR, COPY, byId } from './data/places.js';
import { CHAPTERS, chapterOf, currentChapter, chapterProgress, chapterComplete, nextChapter, TOTAL_STOPS } from './data/chapters.js';
import { buildWorld } from './world.js';
import { createCharacter } from './character.js';
import { buildCrowd } from './crowd.js';
import { PEOPLE, JOBS } from './data/people.js';
import { createCar } from './car.js';
import * as talk from './dialogue.js';
import { buildInterior } from './interiors.js';
import { createCollectibles, TOTAL as FOUND_TOTAL } from './collectibles.js';
import { createRide } from './ride.js';
import * as sound from './sound.js';
import { createDayNight } from './daynight.js';

await document.fonts.load('700 64px Tajawal').catch(() => {});

const el = (id) => document.getElementById(id);
const SAVE_KEY = 'emyworld3d.save.v1';
const AR_NUM = (n) => Number(n).toLocaleString('ar-EG', { useGrouping: false });
// a job from one of the locals is paid by how fast it lands: a parcel carried across town
// inside the window pays full, a late one still pays something
const JOB_MS = 240000;
const JOB_PAY = 25;
const JOB_LATE_PAY = 8;

const state = { coins: 0, love: 0, stopsDone: 0, visited: [], found: [], inside: null, introSeen: false, chaptersDone: [], chapterSeen: 0, jobsTaken: [], jobsDone: [], carrying: [], entered: [], fuel: 100, carX: 0, carZ: 2.6, carHeading: -Math.PI / 2 };
// nothing is written until the run has a state worth keeping, so a background tab
// loading the page can never wipe an existing save
let hydrated = false;

// ---------------------------------------------------------------- renderer
const canvas = el('game');
// a phone reports a pixel ratio of 3, which is 9x the pixels of a 1x screen for no visible gain
// at this art scale: cap it, and only pay for MSAA when the screen is coarse enough to need it
const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: DPR <= 1.25, powerPreference: 'high-performance' });
renderer.setPixelRatio(DPR);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true;
// soft PCF is four taps per fragment on every lit pixel; the plain filter is one and reads the
// same at this scale
renderer.shadowMap.type = THREE.PCFShadowMap;

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 500);

// A portrait phone was getting about a 29-degree horizontal field, which is why interiors read as
// cliffs: hold the horizontal field steady and let the vertical fov grow as the frame narrows.
const BASE_FOV = 58;
function fitFov() {
  const aspect = window.innerWidth / window.innerHeight;
  const targetH = 50; // degrees of horizontal field we want at any aspect
  const v = (2 * Math.atan(Math.tan((targetH * Math.PI) / 360) / aspect) * 180) / Math.PI;
  camera.fov = Math.max(BASE_FOV, Math.min(v, 75));
  camera.updateProjectionMatrix();
}
fitFov();

// ---------------------------------------------------------------- street scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf7c690);
scene.fog = new THREE.Fog(0xf7c690, 110, 420); // a long falloff, so the far end is haze over a silhouette rather than a flat wall

const SUN_DIR = new THREE.Vector3(-0.62, 0.30, -0.72).normalize();

const sky = new THREE.Mesh(
  new THREE.SphereGeometry(320, 32, 20),
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      top: { value: new THREE.Color(0x3b2f66) },
      mid: { value: new THREE.Color(0xc9615e) },
      low: { value: new THREE.Color(0xffb87a) },
      bot: { value: new THREE.Color(0xffe0b0) },
      sunDir: { value: SUN_DIR },
    },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `
      uniform vec3 top; uniform vec3 mid; uniform vec3 low; uniform vec3 bot; uniform vec3 sunDir;
      varying vec3 vP;
      void main(){
        vec3 dir = normalize(vP);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 c = mix(bot, low, smoothstep(0.500, 0.525, h));
        c = mix(c, mid, smoothstep(0.525, 0.575, h));
        c = mix(c, top, smoothstep(0.575, 0.660, h));
        float sd = max(dot(dir, sunDir), 0.0);
        c += vec3(1.0, 0.58, 0.24) * pow(sd, 3.0) * 0.55;
        c += vec3(1.0, 0.86, 0.62) * pow(sd, 60.0) * 0.8;
        float band = smoothstep(0.505, 0.545, h) * (1.0 - smoothstep(0.575, 0.660, h));
        float n = 0.5 + 0.5 * sin(dir.x * 8.0 + sin(dir.z * 4.5) * 2.2);
        c = mix(c, vec3(1.0, 0.82, 0.70), band * n * 0.30);
        gl_FragColor = vec4(c, 1.0);
      }`,
  })
);
scene.add(sky);

// the sun itself, plus its haze
const sunDisc = new THREE.Mesh(
  new THREE.CircleGeometry(7, 32),
  new THREE.MeshBasicMaterial({ color: 0xfff4cf, transparent: true, opacity: 0.95, fog: false, depthWrite: false })
);
const sunHaze = new THREE.Mesh(
  new THREE.CircleGeometry(15, 32),
  new THREE.MeshBasicMaterial({ color: 0xffb066, transparent: true, opacity: 0.16, fog: false, depthWrite: false, blending: THREE.AdditiveBlending })
);
sunDisc.renderOrder = -2;
sunHaze.renderOrder = -3;
scene.add(sunHaze);
scene.add(sunDisc);

const hemi = new THREE.HemisphereLight(0xffe2bd, 0xa8875f, 1.75);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffc27a, 2.4);
sun.position.copy(SUN_DIR).multiplyScalar(90);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
// the shadow box only has to cover what he can see around himself. At 42 m it dragged most of the
// block into the map every frame; at 20 m the casters are the ones whose shadows he can read
sun.shadow.camera.left = -20;
sun.shadow.camera.right = 20;
sun.shadow.camera.top = 20;
sun.shadow.camera.bottom = -20;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 130;
// the map is rebuilt every other frame instead of every frame: it halves the shadow pass, and a
// one-frame lag on a sun shadow is invisible
sun.shadow.autoUpdate = false;
sun.shadow.needsUpdate = true;
sun.shadow.bias = -0.0008;
sun.shadow.normalBias = 0.04;
scene.add(sun);
scene.add(sun.target);
const fill = new THREE.DirectionalLight(0x9fb6e0, 0.5);
fill.position.set(30, 18, 40);
scene.add(fill);
// warm bounce off the sunlit side, so the shaded half of every street stays legible
const bounce = new THREE.DirectionalLight(0xffc08a, 0.95);
bounce.position.set(34, 26, 88);
scene.add(bounce);

// the clock: sun arc, sky bands, fog and every outdoor light strength come from one hour value
const dayNight = createDayNight({ scene, sun, hemi, fill, bounce, sky, sunDisc, sunHaze, sunDir: SUN_DIR, renderer });

// distant city silhouette, so the horizon reads as Cairo and not empty sand
const skyline = new THREE.Group();
const farMat = new THREE.MeshBasicMaterial({ color: 0x7d5a52, fog: true });
const farMat2 = new THREE.MeshBasicMaterial({ color: 0x66453f, fog: true });
for (let i = 0; i < 176; i++) {
  const a = (i / 176) * Math.PI * 2 + 0.11;
  // keep the ring out of the street corridor: the avenue ends in its own receding blocks,
  // not on a single silhouette slab standing across the road
  if (Math.abs(Math.sin(a)) < 0.2) continue;
  // three staggered depths, so the horizon steps back in layers instead of standing as one wall
  // the blocks touch, so the horizon reads as a city edge and not as boxes floating on sand
  const r = 300 + ((i * 29) % 5) * 14;
  const hgt = 12 + ((i * 37) % 24);
  const bw = 18 + ((i * 13) % 10);
  const b = new THREE.Mesh(new THREE.BoxGeometry(bw, hgt, bw), i % 3 === 0 ? farMat2 : farMat);
  b.position.set(Math.cos(a) * r, hgt / 2 - 2, Math.sin(a) * r);
  b.rotation.y = -a;
  skyline.add(b);
  if (i % 7 === 0) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.5, hgt + 14, 8), farMat2);
    m.position.set(Math.cos(a) * r + 6, (hgt + 14) / 2 - 1.5, Math.sin(a) * r);
    skyline.add(m);
  }
}
scene.add(skyline);

const world = buildWorld(scene);

// Grazing angles: a painted facade plate is the largest texture in the game and the one the
// player walks along, and at the default anisotropy of 4 it smears into a flat wash a few metres
// down a wall. Every map gets the renderer's maximum instead.
{
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  scene.traverse((o) => {
    if (!o.material) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const mm of mats) {
      for (const key of ['map', 'emissiveMap', 'bumpMap', 'roughnessMap']) {
        const t = mm && mm[key];
        if (t && t.anisotropy !== maxAniso) {
          t.anisotropy = maxAniso;
          t.needsUpdate = true;
        }
      }
    }
  });
}

// the car: on the road, where the avenue starts, so the player walks past it on the way in
const car = createCar({ scene, x: 0, z: 2.6, heading: -Math.PI / 2 });

// every painted surface is unlit: collect them so the clock can dim them after dark
{
  const plates = new Set();
  scene.traverse((o) => {
    const m = o.material;
    if (!m) return;
    const list = Array.isArray(m) ? m : [m];
    list.forEach((mm) => {
      if (mm && mm.isMeshBasicMaterial && mm.map && mm.toneMapped === false) plates.add(mm);
    });
  });
  dayNight.dim([...plates]);
}

// ---------------------------------------------------------------- the twelve
const collectibles = createCollectibles({
  onPick: (def, count) => {
    state.found.push(def.id);
    refreshHud();
    saveGame();
    toast(`وجدت ${def.name} — ${AR_NUM(count)} من ${AR_NUM(FOUND_TOTAL)}`, 3000);
  },
  onAllFound: () => {
    state.unlockedRide = true;
    saveGame();
    toast('لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى', 5200);
  },
});

function shadeAll(root, { cast = true } = {}) {
  root.traverse((o) => {
    if (!o.isMesh || o.name === 'ground') return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    if (mats.some((m) => m && m.isMeshStandardMaterial)) {
      o.castShadow = cast;
      o.receiveShadow = true;
    }
  });
}
shadeAll(scene);
await Promise.race([world.ready, new Promise((res) => setTimeout(res, 5000))]);
collectibles.addStreet(scene, world);

// ---------------------------------------------------------------- the felucca
// the river is off the east edge of the town, past the last street, so its water never floods
// a block. The marina takes you there.
const ride = createRide({ scene, dockX: 150 });

// ---------------------------------------------------------------- characters
const player = createCharacter({
  height: 1.49, // 1.7 m: the painted doors and furniture are sized against him
  girl: false,
  skin: 0xe9be97,
  hair: 0x4a3020,
  top: 0x7fa8d8,
  lower: 0x3e4c6b,
  shoe: 0x5f4430, // dark enough to read against the pale courtyard paving
});

const emy = createCharacter({
  height: 1.42, // ~1.62 m
  girl: true,
  skin: 0xf3caa4,
  hair: 0x5b3a26,
  top: 0xe9a7ae,
  lower: 0xe9a7ae,
  shoe: 0x7a4a32,
  bag: 0x8b5e3c,
  hairLength: 0.15,
});

scene.add(player.root);
scene.add(emy.root);
shadeAll(player.root);
shadeAll(emy.root);

// spawn on the pavement outside the cafe, looking down the street at the corner, so the opening
// frame is a town street with something to walk to in both directions
const START_YAW = Math.PI / 2; // facing east along the street
const cafeSpot = world.places.get('cafe');
const startPos = new THREE.Vector3(cafeSpot.entrance.x - 6, 0.12, cafeSpot.entrance.z - 0.9);
player.root.position.copy(startPos);
player.root.rotation.y = START_YAW;
emy.root.position.set(startPos.x + 1.2, 0.12, startPos.z + 1.6);

// ---------------------------------------------------------------- somebody on the street
// A city with nobody outside reads as empty the moment you walk it, so one person stands on the
// pavement near the cafe and will talk about the street he lives on.
const STREET_FOLK = [
  {
    id: 'sabir',
    // on the pavement in front of the cafe, a step off its door, wherever the cafe ended up
    x: cafeSpot.entrance.x + 2.6,
    z: cafeSpot.entrance.z + 0.5,
    name: 'عم صابر',
    role: 'قاعد على الكرسي قدام القهوة',
    greet: 'أهلاً يا أحمد. اقعد، الدنيا لسه بتفتح والشارع فاضي.',
    lines: [
      'الشارع ده بيفضل هادي لحد المغرب، بعدها يبقى زحمة عربيات وناس.',
      'لو شفت العربية الحمرا اللي واقفة هناك، دي بتاعة ابن عمي.',
      'قهوة القهوة دي أحسن قهوة في المدينة، مش هتلاقي زيها.',
    ],
    look: { top: 0x8a7a5a, lower: 0x3a3630, girl: false, hair: 0x2a2420 },
  },
];

const streetPeople = STREET_FOLK.map((def) => {
  const ch = createCharacter({ top: def.look.top, lower: def.look.lower, girl: def.look.girl, hair: def.look.hair, height: 1.42 });
  const x = def.x;
  const z = def.z;
  ch.root.position.set(x, world.heightAt ? world.heightAt(x, z) : 0, z);
  ch.root.rotation.y = Math.atan2(startPos.x - x, startPos.z - z);
  ch.play('idle');
  scene.add(ch.root);
  const marker = new THREE.Mesh(
    new THREE.ConeGeometry(0.13, 0.2, 4),
    new THREE.MeshBasicMaterial({ color: 0xffb52e, depthWrite: false })
  );
  marker.rotation.x = Math.PI;
  marker.position.y = 1.27;
  ch.root.add(marker);
  return { def, char: ch, marker };
});

// ---------------------------------------------------------------- the crowd
// People walking the pavements and crossing at the zebras, and three standing about the cafe
// door. Each is three meshes with the colours baked in, so the whole crowd costs one material.
const crowd = buildCrowd({ scene, world });

function openStreetTalk(per) {
  sound.talk();
  talk.open({
    name: per.def.name,
    role: per.def.role,
    line: per.def.greet,
    choices: [
      {
        label: 'إيه أخبار الشارع؟',
        onClick: () => {
          sound.talk();
          talk.say(per.def.lines[Math.floor(Math.random() * per.def.lines.length)], [
            { label: 'شكراً عم صابر', onClick: () => talk.close() },
            { label: 'سلام', onClick: () => talk.close() },
          ]);
        },
      },
      { label: 'سلام', onClick: () => talk.close() },
    ],
  });
}

// a soft column of light at the next stop, instead of anything floating over the player, standing
// inside a soft-edged ring on the ground so there is something to walk toward. The ring is a
// painted gradient rather than a torus: a torus fills the frame with a hard cream band when you
// stand on it.
function nextRingTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0.0, 'rgba(255,166,58,0)');
  grd.addColorStop(0.74, 'rgba(255,166,58,0)');
  grd.addColorStop(0.83, 'rgba(255,166,58,0.95)');
  grd.addColorStop(0.90, 'rgba(255,150,44,0.45)');
  grd.addColorStop(0.96, 'rgba(255,150,44,0.10)');
  grd.addColorStop(1.0, 'rgba(255,150,44,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}
const nextMarker = new THREE.Group();
const markerRing = new THREE.Mesh(
  new THREE.PlaneGeometry(3.0, 3.0),
  new THREE.MeshBasicMaterial({
    map: nextRingTexture(),
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
  })
);
markerRing.rotation.x = -Math.PI / 2;
markerRing.position.y = 0.03;
function beamTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const g = c.getContext('2d');
  const img = g.createImageData(64, 256);
  for (let y = 0; y < 256; y++) {
    const vert = Math.pow(y / 255, 1.8); // nothing at the top, brightest at the foot
    for (let x = 0; x < 64; x++) {
      const tx = (x - 31.5) / 31.5;
      const horiz = Math.max(0, 1 - tx * tx);
      const a = vert * Math.pow(horiz, 1.7);
      const i = (y * 64 + x) * 4;
      img.data[i] = 255;
      img.data[i + 1] = 206;
      img.data[i + 2] = 132;
      img.data[i + 3] = Math.round(a * 255);
    }
  }
  g.putImageData(img, 0, 0);
  return new THREE.CanvasTexture(c);
}
// a soft shaft of light, not a glass box: a camera-facing plane whose texture fades to nothing at the
// top and to nothing at both sides, added over the street so it reads as glow with no edge to trace
const markerBeam = new THREE.Mesh(
  new THREE.PlaneGeometry(1.9, 6.4),
  new THREE.MeshBasicMaterial({
    map: beamTexture(),
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  })
);
markerBeam.position.y = 3.2;
// the pale ring on the ground was flagged as a stray shape in a proof frame, so only the soft
// column of light is left to guide the player to the next stop
nextMarker.add(markerRing, markerBeam);
scene.add(nextMarker);

// ---------------------------------------------------------------- camera rig
// the camera rides close behind him: 5.6 m back and a shallow pitch, so he fills a readable part
// of a phone frame and the street ahead is what you see
const cam = { yaw: START_YAW + Math.PI, pitch: 0.19, dist: 4.0 };
const camTarget = new THREE.Vector3(startPos.x, 1.2, startPos.z);
let lastDragAt = -10;
// the camera yaw the movement stick is being read against, latched when he pushes it
let inputYaw = null;
// two camera views: behind the character (default) and first person at eye level
let camMode = 'third';

// a URL can place the camera exactly, for screenshots and for the art pass
const params = new URLSearchParams(location.search);
if (params.has('px')) {
  const px = parseFloat(params.get('px'));
  const pz = parseFloat(params.get('pz'));
  const py = world.heightAt(px, pz);
  player.root.position.set(px, py, pz);
  emy.root.position.set(px + 1.3, py, pz + 1.7);
  cam.yaw = parseFloat(params.get('yaw') || '0');
  cam.pitch = parseFloat(params.get('pitch') || '0.20');
  cam.dist = parseFloat(params.get('dist') || '4.0');
  camTarget.set(px, 1.2, pz);
  if (params.has('pyaw')) player.root.rotation.y = parseFloat(params.get('pyaw'));
}
const forcePyaw = params.has('pyaw') ? parseFloat(params.get('pyaw')) : null;

function cameraBlocked(p) {
  for (const c of world.colliders) {
    // a collider with a vertical span only counts when the camera is inside it: the arch and the
    // sign over a gate must not sit between the camera and the player
    if (c.y0 !== undefined && (p.y < c.y0 || p.y > c.y1)) continue;
    // street furniture - a lamp, a crate, a bench, a tree trunk - stops him walking through it,
    // but it must not shove the camera into his back. A gate pier or a wall is worth pulling in for.
    // a wall, a hedge, a gate wall or the house front all have one long side; a lamp, a tree
    // trunk or a bench does not, and those must not shove the camera in
    if (Math.max(c.maxX - c.minX, c.maxZ - c.minZ) < 1.6) continue;
    if (p.x > c.minX - 0.4 && p.x < c.maxX + 0.4 && p.z > c.minZ - 0.4 && p.z < c.maxZ + 0.4) return true;
  }
  return false;
}

// Debug room views: a free camera that ignores the follow rig, so a room can be looked at
// properly at play distance instead of through a character close-up.
// The villa group is rotated a quarter turn about y, so a local (x, z) maps to world
// (VILLA_AT.x + z, VILLA_AT.z - x). Measured from the built group: origin (-78.2, -27.75),
// rotation.y = 1.571. Adding the origin alone (the old code) put every villa view 45 m out.
const VILLA_AT = { x: -78.2, z: -27.75 };
const ROOM_VIEWS = {
  living: { pos: [0.2, 1.55, 1.9], target: [0.0, 1.05, -6.2] },
  living_back: { pos: [5.0, 1.55, -2.4], target: [-2.0, 1.1, -6.6] },
  bedroom: { pos: [1.6, 1.5, -10.7], target: [-5.2, 1.0, -11.3] },
  bedroom_back: { pos: [-6.6, 1.6, -12.6], target: [1.2, 1.1, -9.8] },
  kitchen: { pos: [1.9, 1.55, -7.9], target: [7.4, 0.95, -10.9] },
  kitchen_back: { pos: [6.2, 1.55, -13.3], target: [2.2, 1.0, -8.2] },
  bathroom: { pos: [-0.9, 1.6, -7.2], target: [-1.4, 1.05, -9.6] },
  bathroom_in: { pos: [0.3, 1.6, -9.4], target: [-2.3, 1.05, -7.4] },
  hall: { pos: [-3.6, 1.6, 6.5], target: [-7.4, 1.35, 4.7] },
  hall_back: { pos: [-5.0, 1.6, 4.2], target: [-3.3, 1.5, 7.9] },
  stairs: { pos: [1.2, 1.7, -1.0], target: [6.8, 3.0, -6.0] },
  emy_room: { pos: [6.9, 5.5, -7.7], target: [6.2, 5.0, -13.3] },
  emy_room_back: { pos: [4.5, 5.5, -9.0], target: [1.4, 5.0, -13.6] },
  emy_room_ward: { pos: [7.4, 5.5, -11.2], target: [1.2, 5.0, -7.4] },
  terrace: { pos: [0.0, 5.4, -7.6], target: [-6.0, 5.0, -11.0] },
  terrace_back: { pos: [-7.4, 6.4, -7.7], target: [-2.8, 5.1, -13.2] },
};
window.__views = Object.fromEntries(
  Object.entries(ROOM_VIEWS).map(([k, v]) => [
    k,
    { pos: [VILLA_AT.x + v.pos[2], v.pos[1], VILLA_AT.z - v.pos[0]], target: [VILLA_AT.x + v.target[2], v.target[1], VILLA_AT.z - v.target[0]] },
  ])
);
window.__setView = (name) => {
  const v = window.__views[name];
  if (!v) return 'no view named ' + name + '; have ' + Object.keys(window.__views).join(',');
  window.__freeCam = v;
  return name;
};
window.__clearView = () => { window.__freeCam = null; return 'follow'; };

function updateCamera(dt) {
  if (window.__freeCam) {
    const f = window.__freeCam;
    camera.position.set(f.pos[0], f.pos[1], f.pos[2]);
    camera.lookAt(f.target[0], f.target[1], f.target[2]);
    // the proof camera looks at rooms, not at the back of the player's head; a passenger riding
    // in the car stays visible, because she is part of what the frame is meant to show
    player.root.visible = false;
    if (emy.root.parent !== car.root) emy.root.visible = false;
    return;
  }
  if (camMode === 'first') {
    // eye level, a hand's width forward of the body so the head does not clip the lens
    const eye = player.root.position.clone();
    eye.y += 1.62;
    const fwd = new THREE.Vector3(Math.sin(player.root.rotation.y), 0, Math.cos(player.root.rotation.y));
    eye.addScaledVector(fwd, 0.14);
    camera.position.copy(eye);
    const dir = new THREE.Vector3(
      -Math.sin(cam.yaw) * Math.cos(cam.pitch),
      -Math.sin(cam.pitch),
      -Math.cos(cam.yaw) * Math.cos(cam.pitch)
    );
    camera.lookAt(eye.clone().add(dir));
    player.root.visible = false;
    return;
  }
  player.root.visible = true;
  // The camera falls in behind him as he walks, so it turns with him instead of him having to
  // swing it by hand. Dragging it still takes over, and it stays where he put it for a moment
  // before easing back in. Pushing straight ahead is a fixed point of this: the camera settling
  // behind him does not turn the world under the stick, so a straight walk stays straight.
  {
    const sinceDrag = performance.now() / 1000 - lastDragAt;
    if (mode === 'street' && moveSpeed > 0.3 && dragId === null && sinceDrag > 1.6) {
      let dy = player.root.rotation.y + Math.PI - cam.yaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      // the further he is off the back of the camera the faster it comes round, so a turn
      // reads as the camera following him and not as the world swinging
      const k = Math.min(1, Math.abs(dy) / 1.2);
      cam.yaw += dy * Math.min(1, dt * (1.4 + 2.2 * k));
    }
  }
  // a room the player has walked into: the camera has to stay inside it, or it backs out
  // through the wall and looks at the house from the street
  // only a room he is actually inside counts: the villa's footprint also holds the first-floor
  // balcony and the roof, and clamping the camera to a 3.9 m ceiling up there put the lens inside
  // the house looking at a blank wall
  const room = (world.interiors || []).find(
    (r) =>
      camTarget.x > r.minX && camTarget.x < r.maxX && camTarget.z > r.minZ && camTarget.z < r.maxZ &&
      camTarget.y < (r.ceilY || 4) - 0.4
  );
  // inside a room the pull-back is short whatever the street list says: the tower is not in
  // world.interiors, so it took the full 12 m and parked the lens in the entrance vestibule,
  // behind its inner wall, framing a blank wall instead of the hall.
  const baseDist = mode === 'interior' ? Math.min(cam.dist, 4.6) : room ? Math.min(cam.dist, 4.4) : cam.dist;
  const off = new THREE.Vector3(
    Math.sin(cam.yaw) * Math.cos(cam.pitch),
    Math.sin(cam.pitch),
    Math.cos(cam.yaw) * Math.cos(cam.pitch)
  ).multiplyScalar(baseDist);
  let desired = camTarget.clone().add(off);
  if (mode === 'interior' && activeInterior) {
    // back off to the first real surface behind her: the tower's lift core and the entrance
    // vestibules are inside the room, so a fixed distance puts the lens on the wrong side of them
    const dir = off.clone().normalize();
    let best = baseDist;
    try {
      const rc = new THREE.Raycaster(camTarget.clone(), dir, 0.2, baseDist + 0.8);
      const hits = rc.intersectObjects(activeInterior.scene.children, true);
      if (hits.length) best = Math.max(1.1, Math.min(baseDist, hits[0].distance - 0.45));
    } catch (e) {
      // a room scene mid-build: keep the fixed distance rather than dropping the frame
    }
    desired = camTarget.clone().add(dir.multiplyScalar(best));
  }
  if (mode === 'street') {
    // pull the camera in to the first wall between it and the player. March outward from the
    // player and keep the last free point: walking inward from the far end picked the first
    // free spot, which was beyond the wall, so inside the villa the camera sat outside the
    // house looking at the back of its wall.
    const dir = off.clone().normalize();
    let best = null;
    for (let t = 0.22; t <= 1.0001; t += 0.04) {
      const probe = camTarget.clone().add(dir.clone().multiplyScalar(baseDist * t));
      if (cameraBlocked(probe)) break;
      best = probe;
    }
    if (best) {
      desired = best;
    } else {
      // nothing free along the line: sit close and above the player rather than inside a wall
      desired = camTarget.clone().add(dir.clone().multiplyScalar(baseDist * 0.22));
      desired.y = camTarget.y + 0.9;
    }
  }
  desired.y = Math.max(desired.y, 1.0);
  if (room) {
    // keep the lens inside the four walls and under the ceiling
    desired.x = THREE.MathUtils.clamp(desired.x, room.minX + 0.45, room.maxX - 0.45);
    desired.z = THREE.MathUtils.clamp(desired.z, room.minZ + 0.45, room.maxZ - 0.45);
    desired.y = Math.min(desired.y, room.ceilY - 0.3);
  }
  if (mode === 'interior' && activeInterior) {
    const b = activeInterior.bounds;
    const cx = THREE.MathUtils.clamp(desired.x, b.minX + 0.4, b.maxX - 0.4);
    const cz = THREE.MathUtils.clamp(desired.z, b.minZ + 0.4, b.maxZ - 0.4);
    // if a wall shortens the pull-back, rise instead: look down the room from above
    // rather than shoving the camera into the character's back. The rise stops under the
    // room's own ceiling: a low room (the dorm is 3.4 m) otherwise put the lens above the
    // ceiling slab, which is a flat grey screen.
    const lost = Math.hypot(desired.x - cx, desired.z - cz);
    // the rise stops at 2.75 m. Measuring each room's ceiling was not reliable (the dorm
    // reported a wardrobe top, the park a table), and the lowest ceiling in the game is the
    // dorm at 3.4 m, so a flat cap keeps the lens under every room's ceiling: above it, the
    // frame was the flat top of the ceiling slab.
    const ceilCap = 2.75;
    desired.x = cx;
    desired.z = cz;
    desired.y = Math.min(desired.y + lost * 0.45, ceilCap);
    desired.y = Math.min(desired.y, ceilCap);
  }
  // last guard: never leave the camera inside geometry, whatever else happened above.
  // Street colliders only: inside a room the building's own footprint still counts as a
  // collider, so this guard shoved the lens to the far wall of the tower and framed a blank
  // wall. A room's own bounds already keep the camera indoors.
  if (mode === 'street' && cameraBlocked(desired)) {
    const away = desired.clone().sub(camTarget);
    const len = away.length();
    if (len > 0.001) {
      away.divideScalar(len);
      for (let d = len; d > 0.5; d -= 0.15) {
        const probe = camTarget.clone().add(away.clone().multiplyScalar(d));
        if (!cameraBlocked(probe)) {
          desired = probe;
          break;
        }
      }
    }
  }
  const k = 1 - Math.pow(0.0015, dt);
  camera.position.lerp(desired, k);
  camera.lookAt(camTarget);
}

// ---------------------------------------------------------------- input
// audio has to be born from a gesture: this runs on the first tap, and again on any tap after the
// phone suspends the context, so sound is there on the first press rather than the second
['pointerdown', 'touchstart', 'keydown', 'click'].forEach((ev) => {
  window.addEventListener(
    ev,
    () => {
      sound.unlock();
      // a fresh load never entered or left a building, so the bed has to be set here or the
      // street is silent until the first door
      sound.setScene(state.inside || null);
    },
    { passive: true, capture: true }
  );
});

const input = { x: 0, y: 0, active: false };
const keys = new Set();
const joyBase = el('joyBase');
const joyKnob = el('joyKnob');
let joyId = null;
let joyCenter = { x: 0, y: 0 };
const JOY_MAX = 62; // the ring is bigger, so his thumb has room before it hits the rim

function setKnob(dx, dy) {
  joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
}

joyBase.addEventListener('pointerdown', (e) => {
  joyId = e.pointerId;
  // the stick is read from where his thumb actually landed, not from the middle of the ring:
  // landing off-centre used to snap the knob across and fire a full-tilt push in a direction he
  // never picked, which is most of why the control felt wrong in the hand
  joyCenter = { x: e.clientX, y: e.clientY };
  joyBase.setPointerCapture(e.pointerId);
  setKnob(0, 0);
  input.x = 0;
  input.y = 0;
  input.active = true;
  e.preventDefault();
});
joyBase.addEventListener('pointermove', (e) => {
  if (e.pointerId === joyId) moveJoy(e);
});
function endJoy(e) {
  if (e.pointerId !== joyId) return;
  joyId = null;
  input.x = 0;
  input.y = 0;
  input.active = false;
  setKnob(0, 0);
}
joyBase.addEventListener('pointerup', endJoy);
joyBase.addEventListener('pointercancel', endJoy);

const JOY_DEAD = 14; // a thumb rests with a few pixels of wobble; that must not be a push
function moveJoy(e) {
  let dx = e.clientX - joyCenter.x;
  let dy = e.clientY - joyCenter.y;
  const len = Math.hypot(dx, dy);
  if (len < JOY_DEAD) {
    setKnob(dx, dy);
    input.x = 0;
    input.y = 0;
    input.active = true;
    return;
  }
  const clamped = Math.min(len, JOY_MAX);
  const kn = clamped / len;
  setKnob(dx * kn, dy * kn);
  // magnitude ramps from the dead zone to the rim, so a small nudge is a slow walk
  const mag = Math.min(1, (clamped - JOY_DEAD) / (JOY_MAX - JOY_DEAD));
  input.x = (dx / len) * mag;
  input.y = -(dy / len) * mag;
  input.active = true;
}

// drag on the canvas orbits the camera
let dragId = null;
let dragLast = { x: 0, y: 0 };
canvas.addEventListener('pointerdown', (e) => {
  dragId = e.pointerId;
  dragLast = { x: e.clientX, y: e.clientY };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerId !== dragId) return;
  const dx = e.clientX - dragLast.x;
  const dy = e.clientY - dragLast.y;
  dragLast = { x: e.clientX, y: e.clientY };
  cam.yaw -= dx * 0.006;
  cam.pitch = THREE.MathUtils.clamp(cam.pitch + dy * 0.004, 0.08, 1.0);
  lastDragAt = performance.now() / 1000;
});
canvas.addEventListener('pointerup', (e) => {
  if (e.pointerId === dragId) dragId = null;
});
canvas.addEventListener('pointercancel', () => { dragId = null; });

window.addEventListener('keydown', (e) => keys.add(e.key.toLowerCase()));
window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

// ---------------------------------------------------------------- collisions
function resolve(pos, radius, colliders) {
  for (const c of colliders) {
    // a collider with a vertical span belongs to one level: skip it when the player is not on it
    if (c.y0 !== undefined && (pos.y < c.y0 - 0.7 || pos.y > c.y1)) continue;
    const minX = c.minX - radius;
    const maxX = c.maxX + radius;
    const minZ = c.minZ - radius;
    const maxZ = c.maxZ + radius;
    if (pos.x > minX && pos.x < maxX && pos.z > minZ && pos.z < maxZ) {
      const dl = pos.x - minX;
      const dr = maxX - pos.x;
      const dt2 = pos.z - minZ;
      const db = maxZ - pos.z;
      const m = Math.min(dl, dr, dt2, db);
      if (m === dl) pos.x = minX;
      else if (m === dr) pos.x = maxX;
      else if (m === dt2) pos.z = minZ;
      else pos.z = maxZ;
    }
  }
}

// ---------------------------------------------------------------- HUD helpers
let toastTimer = null;
function toast(text, ms = 3600) {
  const t = el('toast');
  t.textContent = text;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), ms);
}

function refreshHud() {
  el('coins').textContent = AR_NUM(state.coins);
  el('stops').textContent = `محطة ${frac(state.stopsDone, 13)}`;
  {
    const ch = currentChapter(state.visited);
    if (ch) {
      const p = chapterProgress(ch, state.visited);
      el('chapter').textContent = `الفصل ${AR_NUM(ch.n)} · ${frac(p.done, p.total)}`;
    } else {
      el('chapter').textContent = 'خلصت الحدوتة';
    }
  }
  const tier = state.love >= 15 ? 3 : state.love >= 10 ? 2 : state.love >= 5 ? 1 : 0;
  el('love').textContent = `القرب: ${COPY.loveTiers[tier]}`;
  el('found').textContent = frac(state.found.length, FOUND_TOTAL);
}

// the job chip: what he is carrying, where it goes and how long is left. It is the only place
// the clock shows, so a delivery has a visible deadline instead of a rule he has to remember.
let lastChip = '';
function updateJobChip() {
  const chip = el('jobChip');
  if (!chip) return;
  const parcel = state.carrying[0];
  if (!parcel) {
    if (lastChip !== '') {
      chip.classList.add('hidden');
      lastChip = '';
    }
    return;
  }
  const to = byId(parcel.to);
  // a parcel picked up before the clock existed has no deadline on it: give it one now rather
  // than showing a timer that has already run out
  if (!parcel.due) parcel.due = Date.now() + JOB_MS;
  const left = Math.max(0, parcel.due - Date.now());
  const mm = Math.floor(left / 60000);
  const ss = Math.floor((left % 60000) / 1000);
  const clock = `${AR_NUM(mm)}:${String(AR_NUM(ss)).padStart(2, '٠')}`;
  const txt = left > 0 ? `⏱ ${clock} · ${to ? to.name : parcel.to}` : `⏱ خلص الوقت · ${to ? to.name : parcel.to}`;
  if (txt !== lastChip) {
    chip.textContent = txt;
    chip.classList.remove('hidden');
    lastChip = txt;
  }
}

const AR_ORD = ['الأول', 'التاني', 'التالت', 'الرابع', 'الخامس'];
let chapterCardTimer = 0;
function showChapterCard(kicker, name, line, ms = 5200) {
  el('chapterKicker').textContent = kicker;
  el('chapterName').textContent = name;
  el('chapterLine').textContent = line;
  el('chapterCard').classList.remove('hidden');
  clearTimeout(chapterCardTimer);
  chapterCardTimer = setTimeout(() => el('chapterCard').classList.add('hidden'), ms);
}

// a fraction has to stay in reading order inside an RTL line, or the phone flips it
const frac = (a, b) => `\u2066${AR_NUM(a)} / ${AR_NUM(b)}\u2069`;

// Every on-screen control answers on its own pointer-down instead of a synthesized click.
// With a click, a second finger tapping a button while the first held the stick was simply not
// delivered - he had to let go of the accelerator to sound the horn - and the button also waited
// for the finger to lift before doing anything.
function tap(node, fn) {
  if (!node) return;
  let stamp = -1e9;
  node.addEventListener('pointerdown', (e) => {
    stamp = performance.now();
    e.stopPropagation();
    e.preventDefault();
    fn(e);
  }, { passive: false });
  node.addEventListener('click', (e) => {
    if (performance.now() - stamp < 900) { e.preventDefault(); e.stopPropagation(); return; }
    fn(e);
  });
}

function setAction(label, onClick) {
  const btn = el('actionBtn');
  if (!label) {
    btn.classList.add('hidden');
    btn.onpointerdown = null;
    btn.onclick = null;
    return;
  }
  btn.textContent = label;
  btn.classList.remove('hidden');
  btn.onpointerdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    sound.ui();
    onClick(e);
  };
  btn.onclick = null;
}

// ---------------------------------------------------------------- save / load
function saveGame() {
  if (!hydrated) return;
  try {
    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({
        v: 2,
        coins: state.coins,
        love: state.love,
        stopsDone: state.stopsDone,
        chaptersDone: state.chaptersDone,
        jobsTaken: state.jobsTaken,
        jobsDone: state.jobsDone,
        carrying: state.carrying,
        entered: state.entered,
        fuel: state.fuel,
        carX: state.carX,
        carZ: state.carZ,
        carHeading: state.carHeading,
        chapterSeen: state.chapterSeen,
        visited: state.visited,
        found: state.found,
        x: player.root.position.x,
        z: player.root.position.z,
        inside: state.inside,
        cam: camMode,
        hour: dayNight.hour,
        introSeen: state.introSeen,
        savedAt: Date.now(),
      })
    );
  } catch (err) {
    /* storage can be blocked in private mode */
  }
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    // v2 moved the world from one street to a town: a position saved against the old street
    // would put him inside a building, so v1 saves keep their progress and lose their position
    if (!d || (d.v !== 1 && d.v !== 2)) return null;
    return d;
  } catch (err) {
    return null;
  }
}

function applySave(d) {
  state.coins = d.coins || 0;
  state.love = d.love || 0;
  state.stopsDone = d.stopsDone || 0;
  state.chaptersDone = Array.isArray(d.chaptersDone) ? d.chaptersDone.slice() : [];
  state.jobsTaken = Array.isArray(d.jobsTaken) ? d.jobsTaken.slice() : [];
  state.jobsDone = Array.isArray(d.jobsDone) ? d.jobsDone.slice() : [];
  state.carrying = Array.isArray(d.carrying) ? d.carrying.slice() : [];
  state.entered = Array.isArray(d.entered) ? d.entered.slice() : [];
  state.fuel = typeof d.fuel === 'number' ? d.fuel : 100;
  car.state.fuel = state.fuel;
  if (d.v === 2 && typeof d.carX === 'number') {
    car.state.x = d.carX;
    car.state.z = d.carZ;
    car.state.heading = d.carHeading || 0;
    car.root.position.set(d.carX, world.heightAt(d.carX, d.carZ), d.carZ);
    car.root.rotation.y = car.state.heading;
  }
  state.chapterSeen = typeof d.chapterSeen === 'number' ? d.chapterSeen : 0;
  state.visited = Array.isArray(d.visited) ? d.visited.slice() : [];
  state.found = Array.isArray(d.found) ? d.found.slice() : [];
  collectibles.setFound(state.found);
  state.introSeen = !!d.introSeen;
  if (d.cam) setCamMode(d.cam, true);
  dayNight.restore(d.hour);
  if (d.v === 2 && typeof d.x === 'number' && typeof d.z === 'number') {
    player.root.position.set(d.x, world.heightAt(d.x, d.z), d.z);
    emy.root.position.set(d.x + 1.2, world.heightAt(d.x + 1.2, d.z + 1.4), d.z + 1.4);
    camTarget.set(d.x, 1.2, d.z);
  }
  refreshHud();
  if (d.inside && byId(d.inside)) enterPlace(d.inside, true);
}

function resetProgress() {
  state.coins = 0;
  state.love = 0;
  state.stopsDone = 0;
  state.chaptersDone = [];
  state.jobsTaken = [];
  state.jobsDone = [];
  state.carrying = [];
  state.entered = [];
  state.chapterSeen = 0;
  state.visited = [];
  state.found = [];
  collectibles.setFound([]);
  player.root.position.copy(startPos);
  emy.root.position.set(startPos.x + 1.2, 0.12, startPos.z + 1.6);
  camTarget.set(startPos.x, 1.2, startPos.z);
  player.root.rotation.y = START_YAW;
  cam.yaw = START_YAW + Math.PI;
  refreshHud();
}

// ---------------------------------------------------------------- overlay
function showOverlay({ title, lines = [], buttons = [] }) {
  el('ovTitle').textContent = title;
  const linesBox = el('ovLines');
  linesBox.innerHTML = '';
  lines.forEach((text) => {
    const p = document.createElement('p');
    p.className = 'line';
    p.textContent = text;
    linesBox.appendChild(p);
  });
  const row = el('ovButtons');
  row.innerHTML = '';
  buttons.forEach((b) => {
    const btn = document.createElement('button');
    btn.className = b.cls || 'primary';
    btn.textContent = b.label;
    btn.onclick = b.onClick;
    row.appendChild(btn);
  });
  el('overlay').classList.remove('hidden');
}

function hideOverlay() {
  el('overlay').classList.add('hidden');
}

// ---------------------------------------------------------------- places menu
function buildPlacesMenu() {
  const list = el('placesList');
  list.innerHTML = '';
  // where the player is standing: the place they are inside, or the nearest one on the map.
  // between places the row is marked as the nearest, not as the one you are in.
  let hereId = null;
  let hereKind = null;
  if (state.inside) {
    hereId = state.inside;
    hereKind = 'in';
  } else {
    // measured to the entrance, the same distance the on-screen "enter" button uses, so the
    // menu never names a different place than the one the game is offering to let you into
    let bestD = Infinity;
    PLACES.forEach((p) => {
      const spot = world.places.get(p.id);
      if (!spot) return;
      const d = Math.hypot(spot.entrance.x - player.root.position.x, spot.entrance.z - player.root.position.z);
      if (d < bestD) {
        bestD = d;
        hereId = p.id;
      }
    });
    hereKind = bestD < 3 ? 'in' : 'near';
  }
  let hereBtn = null;
  PLACES.forEach((p) => {
    const isHere = p.id === hereId;
    const btn = document.createElement('button');
    btn.className = 'place-item' + (state.visited.includes(p.id) ? ' done' : '') + (isHere ? (hereKind === 'in' ? ' here' : ' near') : '');
    if (isHere) hereBtn = btn;
    const label = document.createElement('span');
    label.textContent = p.name;
    if (isHere) {
      const tag = document.createElement('span');
      tag.className = 'hereTag';
      tag.textContent = hereKind === 'in' ? 'إنت هنا' : 'أقرب مكان ليك';
      label.appendChild(tag);
    }
    const num = document.createElement('span');
    num.className = 'num';
    num.textContent = p.tour ? AR_NUM(p.tour) : '•';
    btn.appendChild(label);
    btn.appendChild(num);
    btn.onclick = () => {
      el('placesPanel').classList.add('hidden');
      if (state.inside) exitInterior(true);
      const spot = world.places.get(p.id);
      player.root.position.set(spot.entrance.x, world.heightAt(spot.entrance.x, spot.entrance.z), spot.entrance.z);
      emy.root.position.set(spot.entrance.x + 1.5, 0.12, spot.entrance.z + 1.6);
      camTarget.set(spot.entrance.x, 1.2, spot.entrance.z);
      facePlace(spot, spot.entrance.x, spot.entrance.z);
      toast(p.blurb, 5200);
      saveGame();
    };
    list.appendChild(btn);
  });
  // bring the marked row into view, so the answer is on screen when the menu opens
  if (hereBtn) {
    const lb = list.getBoundingClientRect();
    const bb = hereBtn.getBoundingClientRect();
    if (bb.top < lb.top || bb.bottom > lb.bottom) {
      list.scrollTop += bb.top - lb.top - list.clientHeight / 2 + bb.height / 2;
    }
  }
}

tap(el('placesBtn'), () => {
  // show the panel first, so the marked row can be scrolled into view while it builds
  el('placesPanel').classList.remove('hidden');
  buildPlacesMenu();
});
tap(el('closePlaces'), () => el('placesPanel').classList.add('hidden'));

// ---------------------------------------------------------------- interiors
const interiorCache = new Map();
let activeInterior = null;
let mode = 'street';
let driving = false;

// Inside a room the floor was flat everywhere: the movement code always asked the street's
// heightAt, so a raised surface in an interior - the mall's escalator and galleries - was
// decoration you walked under. A room may now register its own surfaces; without any, this
// returns 0 exactly as before.
function roomHeightAt(x, z, fromY) {
  const list = activeInterior && activeInterior.walkables;
  if (!list || !list.length) return 0;
  let best = null;
  let floor = 0;
  for (const wkl of list) {
    if (x > wkl.minX && x < wkl.maxX && z > wkl.minZ && z < wkl.maxZ) {
      let y = wkl.h;
      if (wkl.ramp) {
        const r = wkl.ramp;
        const t = r.axis === 'z'
          ? (z - wkl.minZ) / (wkl.maxZ - wkl.minZ)
          : (x - wkl.minX) / (wkl.maxX - wkl.minX);
        y = r.y0 + (r.y1 - r.y0) * Math.min(1, Math.max(0, t));
      }
      if (fromY === undefined) {
        if (best === null || y > best) best = y;
      } else {
        if (y <= fromY + 0.55 && (best === null || y > best)) best = y;
        if (y <= fromY + 0.06) floor = Math.max(floor, y);
      }
    }
  }
  return best === null ? floor : best;
}

const groundAt = (x, z, fromY) => (mode === 'interior' ? roomHeightAt(x, z, fromY) : world.heightAt(x, z, fromY));

// when the player is dropped at a place, turn both the character and the camera to face
// the place itself, so the first thing you see is the thing you asked to go to
function facePlace(spot, px, pz) {
  const dx = spot.center.x - px;
  const dz = spot.center.z - pz;
  if (!dx && !dz) return;
  player.root.rotation.y = Math.atan2(dx, dz);
  cam.yaw = Math.atan2(-dx, -dz);
}

function enterPlace(id, silent = false) {
  const p = byId(id);
  if (!p) return;
  if (!interiorCache.has(id)) {
    const built = buildInterior(p);
    collectibles.addInterior(id, built);
    interiorCache.set(id, built);
  }
  const room = interiorCache.get(id);
  if (!room.person && PEOPLE[id]) {
    const def = PEOPLE[id];
    const person = createCharacter({ top: def.look.top, lower: def.look.lower, girl: def.look.girl, hair: def.look.hair, height: 0.97 });
    // beside the door, not on the hotspot: the hotspot sits in the middle of the room, which in the
    // cinema means the middle of the seat bank. The entrance walkway is always open floor.
    const dx = room.door ? room.door.x : 0;
    const dz = room.door ? room.door.z : 0;
    const px = dx + 1.9;
    const pz = dz - 2.4;
    person.root.position.set(px, 0, pz);
    person.root.rotation.y = Math.atan2(-px, -pz);
    room.scene.add(person.root);
    person.play('idle');
    // a marker over the head: in a big room the person is small, and a kid will not hunt for them
    const marker = new THREE.Mesh(
      new THREE.ConeGeometry(0.13, 0.2, 4),
      new THREE.MeshBasicMaterial({ color: 0xffb52e, depthWrite: false })
    );
    marker.rotation.x = Math.PI;
    // the room people are ~1.08 m tall, so the marker sits just over the head: 1.08 + a
    // two-finger gap + half the cone. 1.74 measured fine in the source and floated half a
    // metre over his head on the phone, which is what the cafe frame showed.
    marker.position.y = 1.27;
    person.root.add(marker);
    room.person = { def, char: person, place: id, marker };
    room.hotspot = room.hotspot || { x: 0, z: 0, r: 2 };
  }
  activeInterior = room;
  mode = 'interior';
  state.inside = id;
  scene.remove(player.root);
  scene.remove(emy.root);
  scene.remove(nextMarker);
  room.scene.add(player.root);
  room.scene.add(emy.root);
  // some rooms have a solid middle (the tower's lift core), so the spawn point comes from the
  // room when it has one: standing at (0,0,1.6) put her inside the core, looking at its wall
  const sp = room.spawn || { x: 0, z: 1.6 };
  const face = sp.yaw === undefined ? Math.PI : sp.yaw;
  player.root.position.set(sp.x, 0, sp.z);
  player.root.rotation.y = face;
  emy.root.position.set(sp.x + 1.7, 0, sp.z + 1.1);
  camTarget.set(sp.x, 1.25, sp.z);
  cam.dist = room.camDist || 11;
  // the camera sits behind her: opposite the way she faces
  cam.yaw = face + Math.PI;
  // a flatter look into the room: at 0.33 the bottom half of the phone screen was bare floor
  cam.pitch = 0.19;
  el('exitBtn').classList.remove('hidden');
  setAction(null);
  sound.door();
  if (!state.entered.includes(id)) {
    state.entered.push(id);
    const who = PEOPLE[id];
    if (who && !silent) setTimeout(() => toast(`${who.name}: ${who.greet}`, 5200), 1400);
    saveGame();
  }
  sound.setScene(id);
  setRoomHour(room);
  if (!silent) toast(p.blurb, 4200);
  saveGame();
}

function exitInterior(silent = false) {
  const id = state.inside;
  if (!id) return;
  const spot = world.places.get(id);
  activeInterior.scene.remove(player.root);
  activeInterior.scene.remove(emy.root);
  scene.add(player.root);
  scene.add(emy.root);
  scene.add(nextMarker);
  player.root.position.set(spot.entrance.x, world.heightAt(spot.entrance.x, spot.entrance.z), spot.entrance.z + 2.2);
  emy.root.position.set(spot.entrance.x + 1.5, 0.12, spot.entrance.z + 2.4);
  camTarget.set(spot.entrance.x, 1.2, spot.entrance.z);
  facePlace(spot, spot.entrance.x, spot.entrance.z + 2.2);
  cam.dist = 11;
  mode = 'street';
  state.inside = null;
  sound.door();
  sound.setScene(null);
  activeInterior = null;
  el('exitBtn').classList.add('hidden');
  setAction(null);
  if (!silent) saveGame();
}

tap(el('exitBtn'), () => exitInterior(false));
tap(el('hornBtn'), () => { sound.horn(); });
tap(el('callCarBtn'), () => callCar());

function startRide() {
  if (ride.active) return;
  if (mode === 'interior') exitInterior(true);
  ride.start();
  cam.yaw = -Math.PI / 2;
  cam.pitch = 0.26;
  cam.dist = 9.5;
  toast('الفلوكة بقت ليك — اتفرج على البلد من المية', 4600);
}

function endRide() {
  const spot = world.places.get('nile');
  if (!spot) return;
  player.root.position.set(spot.entrance.x, world.heightAt(spot.entrance.x, spot.entrance.z), spot.entrance.z + 2.2);
  emy.root.position.set(spot.entrance.x + 1.5, 0.12, spot.entrance.z + 2.4);
  camTarget.set(spot.entrance.x, 1.2, spot.entrance.z);
  facePlace(spot, spot.entrance.x, spot.entrance.z + 2.2);
  cam.dist = 11;
  toast('وصلنا المرسى تاني', 3600);
  saveGame();
}

// ---------------------------------------------------------------- park rides
// The wheel and the carousel are real rides: walk up to the boarding point, get on, and the
// machine carries him round with the camera stuck to the seat, so it reads as riding it and not
// as watching it. The ride parks itself before letting him off.
let parkRide = null;
const rideSeatPos = new THREE.Vector3();

function nearRide() {
  const list = world.rides || [];
  let best = null;
  let bd = 3.0;
  for (const r of list) {
    const d = Math.hypot(r.board.x - player.root.position.x, r.board.z - player.root.position.z);
    if (d < bd) { bd = d; best = r; }
  }
  return best;
}

function boardRide(r) {
  if (parkRide || !r) return;
  if (mode === 'interior') exitInterior(true);
  r.prepare();
  parkRide = r;
  player.play('idle');
  setAction('انزل', () => {
    if (!parkRide) return;
    parkRide.stopping = true;
    setAction(null);
  });
  toast(r.id === 'wheel' ? 'العجلة طلعت بيك — بص على المدينة من فوق' : 'الكاروسيل لفي بيك', 2800);
}

function updateParkRide() {
  const r = parkRide;
  if (!r) return;
  r.seat.getWorldPosition(rideSeatPos);
  player.root.position.set(rideSeatPos.x, rideSeatPos.y + (r.seatY || 0), rideSeatPos.z);
  player.root.rotation.y = r.faceYaw(rideSeatPos.x, rideSeatPos.z);
  player.play('idle');
  camTarget.set(rideSeatPos.x, rideSeatPos.y + 1.0, rideSeatPos.z);
  if (!r.arrived) return;
  // the ride has stopped with him back at the bottom: put him on the ground beside it
  r.arrived = false;
  parkRide = null;
  const b = r.board;
  const gy = world.heightAt(b.x, b.z, 0.4);
  player.root.position.set(b.x, gy, b.z);
  player.root.rotation.y = Math.atan2((r.centre ? r.centre.x : b.x - 1) - b.x, (r.centre ? r.centre.z : b.z) - b.z);
  emy.root.position.set(b.x + 1.2, world.heightAt(b.x + 1.2, b.z + 0.9, 0.4), b.z + 0.9);
  camTarget.set(b.x, gy + 1.1, b.z);
  setAction(null);
  toast('نزلت — اركب تاني لو عايز تلف مرة كمان', 2600);
  saveGame();
}

// ---------------------------------------------------------------- riding the bus
// He gets on at the stop like anyone else, stands in the aisle while it runs the street, and
// steps down when it stops again. The bus is a moving object with its own state machine, so while
// he is aboard this keeps the crowd and the world ticking and pins him to a spot inside the cabin.
let busRide = null;
let busWasDwelling = false;
const busLocal = new THREE.Vector3();
const busWorld = new THREE.Vector3();
const busEye = new THREE.Vector3();
const busLook = new THREE.Vector3();
const BUS_SPOT = [0.3, 0.46, 0.55]; // the aisle, just inside the door
// the empty kerb-side front seat: he rides sitting in it, by the door, so the pavement can see
// him in there rather than standing in the aisle for the whole run
const BUS_SEAT = [-0.72, 0.56, 1.5];

function busAtStop() {
  const b = crowd.bus;
  const stop = world.busStop;
  if (!b || !stop) return null;
  return { bus: b, stop };
}

// the stop it is standing at right now, whichever one that is
function busStopNow() {
  const b = crowd.bus;
  if (!b) return null;
  return b.stopNow || world.busStop || null;
}

function nearBusDoor() {
  const at = busAtStop();
  if (!at) return false;
  if (at.bus.state !== 'dwell') return false;
  if ((at.bus.doorOpen ?? 1) < 0.5) return false; // the door has to be open to get in
  const here = busStopNow() || at.stop;
  const dx = here.x + 2.5 - player.root.position.x;
  const dz = here.z - 1.2 - player.root.position.z;
  return Math.hypot(dx, dz) < 3.2;
}

function boardBus() {
  const at = busAtStop();
  if (busRide || !at || at.bus.state !== 'dwell') return;
  if ((at.bus.doorOpen ?? 1) < 0.5) return;
  if (mode === 'interior') exitInterior(true);
  busRide = { t: 0, from: player.root.position.clone() };
  player.play('idle');
  setAction('انزل', () => {
    const b = crowd.bus;
    if (!b || b.state !== 'dwell') {
      toast('استنى لحد ما الأتوبيس يقف عند المحطة', 2200);
      return;
    }
    if ((b.doorOpen ?? 1) < 0.5) {
      toast('استنى الباب يفتح', 1600);
      return;
    }
    exitBus();
  });
  toast('ركبت الأتوبيس — استنى المحطة الجاية', 2600);
}

function exitBus() {
  const at = busAtStop();
  busRide = null;
  setAction(null);
  if (!at) return;
  const here = busStopNow() || at.stop;
  const x = here.x + 2.5 + 0.9;
  const z = here.z - 1.1;
  const gy = world.heightAt ? world.heightAt(x, z, 0.4) : 0;
  player.root.position.set(x, gy, z);
  player.root.rotation.y = Math.PI / 2;
  camTarget.set(x, gy + 1.2, z);
  player.play('idle');
  toast('نزلت من الأتوبيس', 2000);
  saveGame();
}

function updateBusRide(dt) {
  const at = busAtStop();
  if (!at) {
    busRide = null;
    return;
  }
  const { bus } = at;
  // the street does not stop just because he is on the bus
  crowd.update(dt);
  world.update(dt);

  busLocal.set(BUS_SEAT[0], BUS_SEAT[1], BUS_SEAT[2]);
  bus.root.updateMatrixWorld(true);
  bus.root.localToWorld(busWorld.set(BUS_SEAT[0], BUS_SEAT[1], BUS_SEAT[2]));

  if (busRide.t < 1) {
    // up the step and through the door
    busRide.t = Math.min(1, busRide.t + dt / 0.75);
    const k = busRide.t;
    const from = busRide.from;
    player.root.position.set(
      from.x + (busWorld.x - from.x) * k,
      from.y + (busWorld.y - from.y) * k + Math.sin(k * Math.PI) * 0.5,
      from.z + (busWorld.z - from.z) * k
    );
  } else {
    player.root.position.copy(busWorld);
  }
  // facing the way it is going: the bus runs -x on this street
  player.root.rotation.y = bus.dir < 0 ? -Math.PI / 2 : Math.PI / 2;
  if (busRide.t >= 1) {
    // in the seat, not standing in the aisle: the same sit clip the car's passenger seat uses
    if (player.current !== 'sit') player.play('sit');
    camTarget.set(player.root.position.x, player.root.position.y + 0.85, player.root.position.z);
  } else {
    player.play('idle');
    camTarget.set(player.root.position.x, player.root.position.y + 1.2, player.root.position.z);
  }
}

function setCamMode(next, silent) {
  camMode = next === 'first' ? 'first' : 'third';
  player.root.visible = camMode === 'third';
  el('camBtn').textContent = camMode === 'third' ? 'أول شخص' : 'خلف الشخص';
  if (!silent) saveGame();
}
tap(el('camBtn'), () => setCamMode(camMode === 'third' ? 'first' : 'third', false));

// ---------------------------------------------------------------- tour
function nextStop() {
  return TOUR.find((p) => !state.visited.includes(p.id)) || null;
}

function visitStop(p) {
  if (state.visited.includes(p.id)) return;
  state.visited.push(p.id);
  state.stopsDone = state.visited.length;
  state.coins += 5;
  refreshHud();
  const left = TOTAL_STOPS - state.stopsDone;
  toast(`محطة ${AR_NUM(p.tour)}: ${p.name} — ٥ عملات${left > 0 ? ` · فاضل ${AR_NUM(left)}` : ' · خلصت الجولة!'}`, 4200);
  checkChapters();
  saveGame();
}

// a room answers the hour: the villa's kitchen at three in the morning should not be lit
// exactly like the same kitchen at noon
function setRoomHour(room) {
  if (!room.lights) {
    room.lights = [];
    room.scene.traverse((o) => {
      if (o.isAmbientLight || o.isHemisphereLight) room.lights.push({ light: o, base: o.intensity });
    });
  }
  const n = dayNight.night;
  room.lights.forEach(({ light, base }) => {
    light.intensity = base * (1 - n * 0.34);
  });
}

// ---------------------------------------------------------------- the car
// call the car from the places menu: it comes to the nearest road beside him, not to the
// pavement he is standing on, so he can walk two steps off the kerb and get in
function callCar() {
  const p = player.root.position;
  let best = null;
  for (const h of [-44, 0, 44]) {
    const d = Math.abs(p.z - h);
    if (!best || d < best.d) best = { d, x: p.x, z: h, heading: Math.PI / 2, along: 'x' };
  }
  for (const v of [-50, 0, 50]) {
    const d = Math.abs(p.x - v);
    if (!best || d < best.d) best = { d, x: v, z: p.z, heading: 0, along: 'z' };
  }
  if (!best) return;
  if (best.along === 'x') best.x = Math.max(-116, Math.min(116, best.x + 5));
  else best.z = Math.max(-108, Math.min(108, best.z + 5));
  car.state.x = best.x;
  car.state.z = best.z;
  car.state.heading = best.heading;
  car.state.speed = 0;
  car.state.engine = false;
  car.root.position.set(best.x, world.heightAt(best.x, best.z), best.z);
  car.root.rotation.y = best.heading;
  el('placesPanel').classList.add('hidden');
  sound.ui();
  toast('العربية جاية على أقرب طريق ليك', 3200);
}

function nearCar() {
  return Math.hypot(player.root.position.x - car.state.x, player.root.position.z - car.state.z) < 3.6;
}

function toggleDrive() {
  if (driving) {
    driving = false;
    el('hornBtn').classList.add('hidden');
    sound.engineStop();
    player.root.visible = true;
    if (emy.root.parent === car.root) {
      car.root.remove(emy.root);
      scene.add(emy.root);
      emy.play('idle');
    }
    emy.root.visible = true;
    // step out on the kerb side, not into the road
    player.root.position.set(car.state.x + Math.cos(car.state.heading) * 1.6, 0, car.state.z - Math.sin(car.state.heading) * 1.6);
    emy.root.position.set(player.root.position.x + 1.2, 0.12, player.root.position.z + 1.0);
    cam.dist = 11;
    setAction(null);
    saveGame();
    return;
  }
  if (state.fuel <= 0.01) {
    toast('العربية مافيهاش بنزين. عبّيها من المحطة', 3200);
    return;
  }
  driving = true;
  car.root.add(emy.root);
  emy.root.position.copy(car.seat);
  emy.root.rotation.set(0, 0, 0);
  emy.play('sit');
  sound.engineStart();
  cam.dist = 9;
  toast('دوس بالچويستيك عشان تمشي', 3000);
}

// ---------------------------------------------------------------- talking and jobs
function carryingFor(placeId) {
  return state.carrying.find((c) => c.to === placeId) || null;
}

function openTalk(per) {
  const id = per.place;
  const def = per.def;
  sound.talk();
  const job = def.job;
  const taken = job && state.jobsTaken.includes(job.id);
  const done = job && state.jobsDone.includes(job.id);
  const parcel = carryingFor(id);
  const choices = [];

  // a parcel for this person is the first thing to offer
  if (parcel) {
    choices.push({
      label: `سلّم ${parcel.item}`,
      primary: true,
      onClick: () => deliver(parcel),
    });
  }
  if (job && !taken) {
    choices.push({
      label: 'عندك شغل؟',
      onClick: () => {
        sound.ui();
        talk.say(job.ask, [
          { label: 'أيوه، هخده', primary: true, onClick: () => takeJob(job, id) },
          { label: 'مش دلوقتي', onClick: () => talk.close() },
        ]);
      },
    });
  }
  if (job && taken && !done) {
    choices.push({ label: 'الشغل اللي بعتّه معايا', onClick: () => talk.say(`الشغل ده لـ${PEOPLE[job.to] ? PEOPLE[job.to].name : job.to}. خده هناك.`, [{ label: 'تمام', onClick: () => talk.close() }]) });
  }
  if (id === 'station') {
    choices.push({
      label: `عبّي بنزين (٥ عملات)`,
      onClick: () => {
        if (state.coins < 5) {
          talk.say('معاكش ٥ عملات يا أحمد. تعالى لما يبقى معاك.', [{ label: 'ماشي', onClick: () => talk.close() }]);
          return;
        }
        state.coins -= 5;
        state.fuel = 100;
        car.state.fuel = 100;
        refreshHud();
        saveGame();
        sound.pickup(1);
        talk.say('الاستان شغال، العربية بقت مليانة. خد بالك من نفسك.', [{ label: 'تمام', primary: true, onClick: () => talk.close() }]);
      },
    });
  }
  choices.push({
    label: 'اسأل عن المكان',
    onClick: () => {
      sound.talk();
      const line = def.lines[Math.floor(Math.random() * def.lines.length)];
      talk.say(line, [{ label: 'شكراً', onClick: () => talk.close() }, { label: 'سلام', onClick: () => talk.close() }]);
    },
  });
  choices.push({ label: 'سلام', onClick: () => talk.close() });

  const greet = parcel ? `وصلت! ${parcel.item}؟` : done ? def.job.done : def.greet;
  talk.open({ name: def.name, role: def.role, line: greet, choices });
}

function takeJob(job, fromId) {
  if (!state.jobsTaken.includes(job.id)) state.jobsTaken.push(job.id);
  state.carrying.push({ jobId: job.id, to: job.to, item: job.item, from: fromId, due: Date.now() + JOB_MS });
  sound.pickup(2);
  refreshHud();
  saveGame();
  talk.say(`خد ${job.item}. ${PEOPLE[job.to] ? PEOPLE[job.to].name : job.to} مستني.`, [{ label: 'ماشي', primary: true, onClick: () => talk.close() }]);
  toast(`شغل جديد: وصّل ${job.item} لـ${PEOPLE[job.to] ? PEOPLE[job.to].name : job.to} — ${AR_NUM(JOB_PAY)} عملة في ٤ دقايق`, 5200);
}

function deliver(parcel) {
  const late = parcel.due ? Date.now() > parcel.due : false;
  const pay = late ? JOB_LATE_PAY : JOB_PAY;
  state.carrying = state.carrying.filter((c) => c.jobId !== parcel.jobId);
  if (!state.jobsDone.includes(parcel.jobId)) state.jobsDone.push(parcel.jobId);
  state.coins += pay;
  state.love += late ? 1 : 2;
  refreshHud();
  updateJobChip();
  saveGame();
  sound.pickup(late ? 3 : 6);
  const line = late
    ? `وصلت ${parcel.item}، بس اتأخرت. خد ${AR_NUM(pay)} عملات، والمرة الجاية بدري.`
    : `وصلت ${parcel.item} في وقته. خد ${AR_NUM(pay)} عملة، ومتشكرين.`;
  talk.say(line, [{ label: 'العفو', primary: true, onClick: () => talk.close() }]);
}

function checkChapters() {
  const done = chapterOf(state.visited[state.visited.length - 1]);
  if (done && chapterComplete(done, state.visited) && !state.chaptersDone.includes(done.id)) {
    state.chaptersDone.push(done.id);
    state.coins += 12;
    state.love += 2;
    refreshHud();
    const nx = nextChapter(done);
    showChapterCard(`خلص الفصل ${AR_ORD[done.index]}`, done.name, done.done, 4600);
    sound.pickup(state.chaptersDone.length + 4);
    if (nx) {
      // the next chapter gets its own card once this one has been read
      state.chapterSeen = Math.max(state.chapterSeen, nx.index - 1);
      setTimeout(() => {
        if (currentChapter(state.visited) !== nx) return;
        state.chapterSeen = nx.index;
        showChapterCard(`الفصل ${AR_ORD[nx.index]}`, nx.name, nx.line, 5200);
      }, 4900);
    }
    return;
  }
  // a chapter opening for the first time: say what it is before the player walks into it
  const ch = currentChapter(state.visited);
  if (ch && ch.index > state.chapterSeen) {
    state.chapterSeen = ch.index;
    showChapterCard(`الفصل ${AR_ORD[ch.index]}`, ch.name, ch.line, 6200);
  }
}

// ---------------------------------------------------------------- movement
const tmpDir = new THREE.Vector3();
const moveDir = new THREE.Vector3(0, 0, 1);
let moveSpeed = 0;
let lastDryToast = 0;
let lastStickAng = null;
let emyLineIdx = 0;
let emyLineTimer = 0;
let walked = 0;

function readInput() {
  let ix = input.x;
  let iy = input.y;
  let mag = Math.hypot(ix, iy);
  // nothing moves until the stick is a quarter of the way out: a resting thumb is not a walk
  if (mag < 0.26) {
    ix = (keys.has('d') || keys.has('arrowright') ? 1 : 0) - (keys.has('a') || keys.has('arrowleft') ? 1 : 0);
    iy = (keys.has('w') || keys.has('arrowup') ? 1 : 0) - (keys.has('s') || keys.has('arrowdown') ? 1 : 0);
    mag = Math.hypot(ix, iy);
  }
  return { ix, iy, mag };
}

function lerpAngle(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

function moveCharacter(char, dir, speed, dt, colliders, heightFn) {
  char.root.position.x += dir.x * speed * dt;
  char.root.position.z += dir.z * speed * dt;
  resolve(char.root.position, 0.34, colliders);
  // the surface he is on is chosen from where he already is, so a stair or a roof over the
  // courtyard cannot pull him up from underneath
  char.root.position.y = heightFn(char.root.position.x, char.root.position.z, char.root.position.y);
  const targetYaw = Math.atan2(dir.x, dir.z);
  char.root.rotation.y = lerpAngle(char.root.rotation.y, targetYaw, Math.min(1, dt * 12));
}

function updateStreet(dt) {
  const { ix, iy, mag } = readInput();

  if (driving) {
    // joystick up is throttle, left and right is steering
    car.state.fuel = state.fuel;
    car.update(dt, { throttle: iy, steer: ix }, world);
    state.fuel = car.state.fuel;
    state.carX = car.state.x;
    state.carZ = car.state.z;
    state.carHeading = car.state.heading;
    sound.engine(car.state.speed, iy);
    player.root.position.set(car.state.x, car.state.y || 0, car.state.z);
    player.root.rotation.y = car.state.heading;
    player.root.visible = false;
    // Emy rides along in the passenger seat: this game is the two of them, and she should not
    // vanish the moment he drives off
    if (emy.root.parent !== car.root) {
      car.root.add(emy.root);
      emy.root.position.copy(car.seat);
      emy.root.rotation.set(0, 0, 0);
      emy.play('sit');
    }
    emy.root.visible = true;
    camTarget.set(car.state.x, 1.5, car.state.z);
    cam.yaw = car.state.heading + Math.PI;
    setAction('انزل', () => toggleDrive());
    el('hornBtn').classList.remove('hidden');
    if (state.fuel <= 0.01 && performance.now() - lastDryToast > 6000) {
      lastDryToast = performance.now();
      toast('العربية مافيهاش بنزين', 2600);
    }
    return;
  }

  const moving = mag > 0.12;
  let running = false;

  if (moving) {
    const nx = ix / mag;
    const ny = iy / mag;
    // The stick is read against the camera, but only latched when he points it somewhere new.
    // Latching every frame would curve him as the camera swings in behind; latching once and
    // never again meant that after the camera swung, "up" no longer matched what he could see,
    // and the character walked off in a direction he never asked for. Re-latching on a change of
    // direction gives him: push up walks where he is looking, keep holding walks straight even
    // though the camera swings, push another way turns him that way from where the camera is now.
    // his thumb wanders a few degrees either side of the way he means to go, and that was the
    // drift he felt. A push within 13 degrees of one of the eight clean directions is taken as
    // that direction, so a walk is a straight line and the diagonals are really 45 degrees.
    const rawAng = Math.atan2(nx, ny);
    const SNAP = Math.PI / 4;
    const nearest = Math.round(rawAng / SNAP) * SNAP;
    const stickAng = Math.abs(rawAng - nearest) < 0.227 ? nearest : rawAng;
    const snx = Math.sin(stickAng);
    const sny = Math.cos(stickAng);
    if (lastStickAng === null) {
      inputYaw = cam.yaw;
    } else {
      let dAng = stickAng - lastStickAng;
      while (dAng > Math.PI) dAng -= Math.PI * 2;
      while (dAng < -Math.PI) dAng += Math.PI * 2;
      if (Math.abs(dAng) > 0.22) inputYaw = cam.yaw;
    }
    lastStickAng = stickAng;
    if (inputYaw === null) inputYaw = cam.yaw;
    const forward = new THREE.Vector3(-Math.sin(inputYaw), 0, -Math.cos(inputYaw));
    const right = new THREE.Vector3(Math.cos(inputYaw), 0, -Math.sin(inputYaw));
    tmpDir.copy(forward).multiplyScalar(sny).add(right.multiplyScalar(snx)).normalize();
    // the heading he is asking for eases in, so the first frame of a push is not a snap
    if (moveDir.lengthSq() < 0.01) moveDir.copy(tmpDir);
    else moveDir.lerp(tmpDir, Math.min(1, dt * 13)).normalize();
  } else {
    lastStickAng = null;
    inputYaw = null;
  }

  running = mag > 0.9 || keys.has('shift');
  // a light push is a careful step, not a jog: the ramp starts at 30% of the walk
  const push = THREE.MathUtils.clamp((mag - 0.26) / 0.62, 0, 1);
  const wantSpeed = moving ? (running ? 4.8 : 2.15) * (0.3 + 0.7 * push) : 0;
  // ease in and out: no instant full speed, and no dead stop that reads as a slide
  moveSpeed += (wantSpeed - moveSpeed) * Math.min(1, dt * (wantSpeed > moveSpeed ? 11 : 15));
  if (moveSpeed < 0.04) moveSpeed = 0;

  if (moveSpeed > 0.02) {
    moveCharacter(player, moveDir, moveSpeed, dt, world.colliders, groundAt);
    player.play(moveSpeed > 3.4 ? 'run' : 'walk');
    player.mixer.timeScale = THREE.MathUtils.clamp(moveSpeed / (moveSpeed > 3.4 ? 3.23 : 1.60), 0.6, 1.9);
    walked += moveSpeed * dt;

    // the camera no longer swings in behind him while he walks. It swam under his thumb, and
    // because "up" is read against the camera, every swing turned a straight push into a curve.
    // Now the yaw only changes when he drags it, so a direction means one thing the whole way.

    // Emy follows a step behind and to the side
    // she walks a step behind and to the side. The side offset was 0.7, which put her on the
    // very edge of a phone's 30-degree view and cut her in half when they stood together.
    // she stands at his shoulder, not a stride behind: 0.35 back and 0.5 to the side puts her
    // about 0.6 m from him, close enough to read as standing together
    const behind = new THREE.Vector3(-tmpDir.x, 0, -tmpDir.z).multiplyScalar(0.35);
    const side = new THREE.Vector3(tmpDir.z, 0, -tmpDir.x).multiplyScalar(0.5);
    const goal = player.root.position.clone().add(behind).add(side);
    const toGoal = goal.clone().sub(emy.root.position);
    toGoal.y = 0;
    const dist = toGoal.length();
    if (dist > 14) {
      // she was left behind a wall (a doorway, a teleport): put her back beside him rather
      // than let her walk into the house from outside for a minute
      emy.root.position.set(goal.x, player.root.position.y, goal.z);
      emy.play('idle');
    } else if (dist > 0.35) {
      const edir = toGoal.normalize();
      const espeed = Math.min(moveSpeed * 1.15, 6.2);
      moveCharacter(emy, edir, espeed, dt, world.colliders, groundAt);
      emy.play(running ? 'run' : 'walk');
      emy.mixer.timeScale = emy.current === 'run' ? 1.05 : 0.95 + Math.min(mag, 1) * 0.35;
    } else {
      emy.play('idle');
      emy.root.rotation.y = lerpAngle(emy.root.rotation.y, player.root.rotation.y, Math.min(1, dt * 4));
    }

    emyLineTimer += dt;
    if (emyLineTimer > 17) {
      emyLineTimer = 0;
      const ch = currentChapter(state.visited);
      const pool = ch && ch.emyLines && ch.emyLines.length ? ch.emyLines : COPY.emyLines;
      toast(pool[emyLineIdx % pool.length], 4200);
      sound.talk();
      emyLineIdx += 1;
    }
  } else {
    player.play('idle');
    // standing still, she closes up and stands at his shoulder. She used to stop dead where
    // his walk ended and stay two or three metres off, which read as a stranger across the room.
    const fdir = new THREE.Vector3(Math.sin(player.root.rotation.y), 0, Math.cos(player.root.rotation.y));
    const goal = player.root.position
      .clone()
      .add(fdir.clone().multiplyScalar(-0.35))
      .add(new THREE.Vector3(fdir.z, 0, -fdir.x).multiplyScalar(0.5));
    const toGoal = goal.clone().sub(emy.root.position);
    toGoal.y = 0;
    const gap = toGoal.length();
    if (gap > 8) {
      emy.root.position.set(goal.x, player.root.position.y, goal.z);
      emy.root.rotation.y = player.root.rotation.y;
      emy.play('idle');
    } else if (gap > 0.26) {
      const edir = toGoal.normalize();
      moveCharacter(emy, edir, 1.9, dt, world.colliders, groundAt);
      emy.play('walk');
      emy.mixer.timeScale = 1.15;
    } else {
      emy.play('idle');
      emy.root.rotation.y = lerpAngle(emy.root.rotation.y, player.root.rotation.y, Math.min(1, dt * 4));
    }
    emyLineTimer = 0;
  }

  camTarget.lerp(
    new THREE.Vector3(player.root.position.x, player.root.position.y + 1.25, player.root.position.z),
    Math.min(1, dt * 8)
  );

  // the next stop is marked on the ground, with a soft column of light so it is findable from a distance
  const next = nextStop();
  if (next) {
    const spot = world.places.get(next.id);
    // lift the ring clear of the 18 cm kerb lip, or the kerb slices the arc in half
    nextMarker.position.set(spot.entrance.x, world.heightAt(spot.entrance.x, spot.entrance.z) + 0.20, spot.entrance.z);
    // the shaft turns to face the player, so it never shows a side edge
    markerBeam.rotation.y = Math.atan2(camera.position.x - nextMarker.position.x, camera.position.z - nextMarker.position.z);
    markerBeam.material.opacity = 0.42 + Math.sin(walked * 1.6) * 0.07;
    markerRing.material.opacity = 0.5 + Math.sin(walked * 1.6) * 0.1;
    nextMarker.visible = true;
  } else {
    nextMarker.visible = false;
  }

  // somebody on the street: they breathe, they turn to you, and they will talk
  let nearFolk = null;
  let folkD = 1e9;
  for (const f of streetPeople) {
    f.char.mixer.update(dt);
    if (f.marker) f.marker.rotation.y += dt * 1.6;
    const d = Math.hypot(f.char.root.position.x - player.root.position.x, f.char.root.position.z - player.root.position.z);
    if (d < 3.4) {
      const want = Math.atan2(player.root.position.x - f.char.root.position.x, player.root.position.z - f.char.root.position.z);
      f.char.root.rotation.y = lerpAngle(f.char.root.rotation.y, want, Math.min(1, dt * 5));
    }
    if (d < folkD) { folkD = d; nearFolk = f; }
  }

  crowd.update(dt);
  // the bus door: the slide as it opens at a stop and the clunk as it shuts behind it, close
  // enough to hear. The door itself is animated in the crowd, this only rides along with it.
  if (crowd.bus) {
    const dwelling = crowd.bus.state === 'dwell';
    if (dwelling !== busWasDwelling) {
      busWasDwelling = dwelling;
      const bd = Math.hypot(crowd.bus.root.position.x - player.root.position.x, crowd.bus.root.position.z - player.root.position.z);
      if (bd < 26) sound.busDoor(dwelling);
    }
  }
  if (world.inTunnel) sound.setReverb(world.inTunnel(player.root.position.x, player.root.position.z) || world.inTunnel(car.root.position.x, car.root.position.z));

  // nearest place: walk up and the enter button appears
  let nearest = null;
  let best = 1e9;
  for (const p of PLACES) {
    const spot = world.places.get(p.id);
    const d = Math.hypot(spot.entrance.x - player.root.position.x, spot.entrance.z - player.root.position.z);
    if (d < 12 && d < best) {
      best = d;
      nearest = { place: p, spot };
    }
  }
  // the bed follows the street you are on: walking past the cafe, the mosque or the park picks
  // up that place's sound before you go in, so a city of many streets does not sound like one
  sound.setScene(nearest && best < 12 ? nearest.place.id : null);

  if (nearCar()) {
    setAction('اركب العربية', () => toggleDrive());
    collectibles.update(dt, player.root.position, scene);
    world.update(dt);
    return;
  }
  if (nearFolk && folkD < 2.6) {
    setAction(`كلّم ${nearFolk.def.name}`, () => openStreetTalk(nearFolk));
    collectibles.update(dt, player.root.position, scene);
    world.update(dt);
    return;
  }
  if (nearBusDoor()) {
    setAction('اركب الأتوبيس', () => boardBus());
    collectibles.update(dt, player.root.position, scene);
    world.update(dt);
    return;
  }
  const rideHere = nearRide();
  if (rideHere) {
    setAction(`اركب ${rideHere.name}`, () => boardRide(rideHere));
    collectibles.update(dt, player.root.position, scene);
    world.update(dt);
    return;
  }
  if (nearest) {
    if (best < 9) visitStop(nearest.place);
    // the villa is walked into through its own gate and door, so it offers no enter button
    if (nearest.place.id === 'villa') setAction(null);
    else setAction(nearest.place.enterLabel, () => enterPlace(nearest.place.id));
  } else {
    setAction(null);
  }

  collectibles.update(dt, player.root.position, scene);
  world.update(dt);
}

function updateInterior(dt) {
  const { ix, iy, mag } = readInput();
  const moving = mag > 0.12;
  if (moving) {
    const nx = ix / mag;
    const ny = iy / mag;
    const forward = new THREE.Vector3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw));
    const right = new THREE.Vector3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
    tmpDir.copy(forward).multiplyScalar(ny).add(right.clone().multiplyScalar(nx)).normalize();
    const speed = 2.4;
    const before = player.root.position.clone();
    moveCharacter(player, tmpDir, speed, dt, [], () => 0);
    const b = activeInterior.bounds;
    // keep 1.6 m off the door wall: the camera pulls back behind the player, and at the door
    // line it would have no room left and go over his head. The exit is the button anyway.
    player.root.position.x = THREE.MathUtils.clamp(player.root.position.x, b.minX, b.maxX);
    player.root.position.z = THREE.MathUtils.clamp(player.root.position.z, b.minZ, b.maxZ - 1.6);
    player.play('walk');
    player.mixer.timeScale = THREE.MathUtils.clamp(speed / 1.60, 0.7, 1.9);

    const toGoal = before.clone().sub(emy.root.position);
    toGoal.y = 0;
    if (toGoal.length() > 0.5) {
      const edir = toGoal.normalize();
      emy.root.position.addScaledVector(edir, Math.min(speed * 1.1, 4) * dt);
      emy.root.rotation.y = lerpAngle(emy.root.rotation.y, Math.atan2(edir.x, edir.z), Math.min(1, dt * 10));
      emy.play('walk');
    } else {
      emy.play('idle');
    }
  } else {
    player.play('idle');
    emy.play('idle');
  }

  camTarget.lerp(
    new THREE.Vector3(player.root.position.x, player.root.position.y + 1.15, player.root.position.z),
    Math.min(1, dt * 8)
  );

  const hs = activeInterior.hotspot;
  const dHot = Math.hypot(player.root.position.x - hs.x, player.root.position.z - hs.z);
  const place = byId(state.inside);

  // the person in the room is the first thing the button offers when you are near them
  const per = activeInterior.person;
  if (per) {
    per.char.mixer.update(dt);
    const dPer = Math.hypot(player.root.position.x - per.char.root.position.x, player.root.position.z - per.char.root.position.z);
    // the marker breathes so it reads as a marker and not as a hat
    if (per.marker) {
      per.marker.position.y = 1.27 + Math.sin(walked * 2.4) * 0.02;
      per.marker.rotation.y += dt * 1.6;
    }
    // someone you are talking to looks at you; standing with your back turned reads as scenery
    if (dPer < 3.4) {
      const want = Math.atan2(player.root.position.x - per.char.root.position.x, player.root.position.z - per.char.root.position.z);
      per.char.root.rotation.y = lerpAngle(per.char.root.rotation.y, want, Math.min(1, dt * 6));
    }
    if (dPer < 2.4 && !talk.isOpen()) {
      setAction(`كلّم ${per.def.name}`, () => openTalk(per));
      collectibles.update(dt, player.root.position, activeInterior.scene);
      activeInterior.update(dt);
      return;
    }
  }

  if (dHot < hs.r + 0.8) {
    if (state.inside === 'nile' && state.found.length >= FOUND_TOTAL) {
      // all twelve found: the marina's action is the reward, not another coin tap
      setAction('اركب الفلوكة', () => startRide());
    } else {
      setAction(place.hotspotLabel, () => {
        // the pump said «عبّي بنزين» and only paid out coins, so he filled up, walked to the car
        // and it was still dry. The station's own button fills the tank, and says so.
        if (place.id === 'station') {
          state.fuel = 100;
          car.state.fuel = 100;
          refreshHud();
          sound.pickup(1);
          toast('التانك مليان — العربية جاهزة تمشي', 3200);
          saveGame();
          return;
        }
        state.coins += 2;
        state.love += 1;
        refreshHud();
        toast(`${place.hotspotLabel} — +٢ عملة`, 3200);
        saveGame();
      });
    }
  } else {
    setAction(COPY.exit, () => exitInterior(false));
  }

  collectibles.update(dt, player.root.position, activeInterior.scene);
  activeInterior.update(dt);
}

// ---------------------------------------------------------------- loop
const clock = new THREE.Clock();
let shadowFrame = 0;
const lastStepAt = new THREE.Vector3();
let started = false;

function tick() {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (world.rides) for (const r of world.rides) r.tick(dt);
  if (ride.active) {
    const st = ride.update(dt, player.root, emy.root);
    camTarget.lerp(
      new THREE.Vector3(player.root.position.x, player.root.position.y + 1.15, player.root.position.z),
      Math.min(1, dt * 8)
    );
    player.play('idle');
    emy.play('idle');
    if (st && st.done) endRide();
  } else if (parkRide) {
    updateParkRide();
  } else if (busRide) {
    updateBusRide(dt);
  } else if (mode === 'street') updateStreet(dt);
  else updateInterior(dt);
  // the job clock runs wherever he is, indoors or out
  updateJobChip();
  if (forcePyaw !== null) player.root.rotation.y = forcePyaw;

  {
    const pp = player.root.position;
    const d = Math.hypot(pp.x - lastStepAt.x, pp.z - lastStepAt.z);
    lastStepAt.set(pp.x, 0, pp.z);
    // in the car or on a ride his feet are not on the ground, so the footstep loop stops dead:
    // the engine is the only thing he should hear moving
    if (!driving && !parkRide && !busRide) sound.moved(d, mode === 'interior' ? state.inside : null, world.surfaceAt ? world.surfaceAt(player.root.position.x, player.root.position.z) : null);
  }

  sound.tick();
  dayNight.update(dt);
  world.setNight(dayNight.night);
  updateCamera(dt);
  if (busRide) {
    // inside the cabin: over his shoulder down the aisle, out through the windscreen
    crowd.bus.root.localToWorld(busEye.set(0.02, 1.9, -2.5));
    crowd.bus.root.localToWorld(busLook.set(0.3, 1.42, 1.6));
    camera.position.lerp(busEye, Math.min(1, dt * 8));
    camera.lookAt(busLook);
  } else if (parkRide) {
    // the camera is bolted to the seat: it climbs with him on the wheel and swings round with
    // him on the carousel, and it never gets shoved in by the ride's own structure
    const pp2 = player.root.position;
    const co = parkRide.camOffset || [3.1, 1.7, 3.1];
    camera.position.set(pp2.x + co[0], pp2.y + co[1], pp2.z + co[2]);
    camera.lookAt(pp2.x, pp2.y + 0.7, pp2.z);
  }
  player.mixer.update(dt);
  emy.mixer.update(dt);

  // the shadow frustum follows the player, so 1k of shadow map covers the block he is on
  const pp = player.root.position;
  sun.position.copy(pp).addScaledVector(SUN_DIR, 90);
  sun.target.position.copy(pp);
  sun.target.updateMatrixWorld();
  // shadow map every other frame (see the sun setup): the frustum moves with him, so it cannot
  // be a one-off bake, but half the updates is half the pass
  shadowFrame = (shadowFrame + 1) % 2;
  sun.shadow.needsUpdate = shadowFrame === 0;

  // sky and sun ride with the camera so the horizon never clips
  sky.position.copy(camera.position);
  sunHaze.position.copy(camera.position).addScaledVector(SUN_DIR, 300);
  sunDisc.position.copy(camera.position).addScaledVector(SUN_DIR, 300);
  sunHaze.lookAt(camera.position);
  sunDisc.lookAt(camera.position);

  renderer.render(mode === 'street' ? scene : activeInterior.scene, camera);

  if (!started) {
    started = true;
    el('loading').classList.add('hidden');
    startFlow();
  }
  requestAnimationFrame(tick);
}

function startFlow() {
  if (params.has('px')) {
    // a shot URL never stops at the overlay
    hideOverlay();
    state.introSeen = true;
    hydrated = true;
    refreshHud();
    return;
  }
  const saved = loadSave();
  if (saved && saved.introSeen) {
    showOverlay({
      title: COPY.resume,
      lines: [],
      buttons: [
        { label: COPY.resumeYes, cls: 'primary', onClick: () => { hideOverlay(); hydrated = true; applySave(saved); } },
        {
          label: COPY.resumeNo,
          cls: 'ghost',
          onClick: () => {
            hideOverlay();
            resetProgress();
            state.introSeen = true;
            hydrated = true;
            saveGame();
          },
        },
      ],
    });
  } else {
    showOverlay({
      title: COPY.title,
      lines: COPY.intro,
      buttons: [
        {
          label: COPY.start,
          cls: 'primary',
          onClick: () => {
            hideOverlay();
            state.introSeen = true;
            hydrated = true;
            saveGame();
          },
        },
      ],
    });
  }
  refreshHud();
}

// interior rooms render their own scene and drive the follow camera through camTarget, so a
// frame from inside a room has to be aimed in room-local coordinates. Neither the target nor
// the room was reachable from the console, which is why every interior frame missed.
window.__roomCam = (lx, lz, tx, tz, dist, pitch) => {
  if (!activeInterior) return 'not inside a room';
  player.root.position.set(lx, 0, lz);
  camTarget.set(tx, 1.25, tz);
  cam.dist = dist === undefined ? 4 : dist;
  cam.yaw = Math.atan2(tx - lx, tz - lz) + Math.PI;
  cam.pitch = pitch === undefined ? 0.12 : pitch;
  return { room: state.inside, at: [lx, lz], look: [tx, tz] };
};
window.__dbg = { THREE, roomHeightAt, player, emy, cam, camera, scene, renderer, input, get moveDir() { return moveDir; }, get moveSpeed() { return moveSpeed; }, get camTarget() { return camTarget; }, get activeInterior() { return activeInterior; }, updateStreet, enterPlace, collectibles, ride, startRide, state, sound, dayNight, showChapterCard, checkChapters, visitStop, openTalk, talk, car, toggleDrive, crowd, world,
  get driving() { return driving; },
  get room() { return activeInterior; }, exitPlace: (typeof exitPlace === 'function' ? exitPlace : null) };

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  fitFov();
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) saveGame();
});
window.addEventListener('pagehide', saveGame);

refreshHud();
tick();
