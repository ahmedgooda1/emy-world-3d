import * as THREE from 'three';
import { signTexture } from './signs.js';
import { buildMuseum } from './museum.js';
import { addVestibule } from './vestibule.js';
import { buildMosque } from './mosque.js';
import { buildPyramids } from './pyramids.js';
import { buildUni } from './uni.js';
import { buildMall } from './mall.js';
import { buildCinema } from './cinema.js';
import { buildParty } from './party.js';
import { buildStation } from './station.js';
import { buildAirport } from './airport.js';
import { buildTrain } from './train.js';
import { buildTower } from './tower.js';
import { buildAshrafco } from './ashrafco.js';
import { buildCafe } from './cafe.js';
import { buildRest } from './rest.js';
import { buildDorm } from './dorm.js';
import { buildFlat } from './flat.js';
import { buildBday } from './bday.js';
import { buildWed } from './wed.js';
import { buildZoo } from './zoo.js';
import { buildPark } from './park.js';
import { buildNile } from './nile.js';

const VARIANTS = {
  cinema: 'auditorium',
  gem: 'gallery',
  pyramids: 'gallery',
  mosque: 'room',
  uni: 'room',
  dorm: 'room',
  flat: 'room',
  bday: 'room',
  wed: 'room',
  ashrafco: 'room',
  villa: 'room',
  cafe: 'room',
  rest: 'room',
  dorm: 'room',
  park: 'midway',
  mall: 'room',
  nile: 'terrace',
  party: 'hall',
};

function m(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...extra });
}

// the midway floor: warm stone slabs with grout, matching the paving in the painting
let stoneTex = null;
function midwayStone() {
  if (stoneTex) return stoneTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#8a7256';
  g.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) {
    for (let q = 0; q < 4; q++) {
      const off = (r % 2) * 16;
      const x = q * 64 + off - 32;
      const y = r * 64;
      const shade = 150 + ((r * 7 + q * 13) % 5) * 9;
      g.fillStyle = `rgb(${shade + 22},${shade},${shade - 34})`;
      g.fillRect(x + 2, y + 2, 60, 60);
      g.fillStyle = 'rgba(255,240,210,0.10)';
      g.fillRect(x + 2, y + 2, 60, 6);
    }
  }
  stoneTex = new THREE.CanvasTexture(c);
  stoneTex.colorSpace = THREE.SRGBColorSpace;
  stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
  stoneTex.repeat.set(5, 12);
  return stoneTex;
}

let deckTex = null;
function deckPlanks() {
  if (deckTex) return deckTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#6b4a30';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) {
    const shade = 118 + ((i * 11) % 4) * 10;
    g.fillStyle = `rgb(${shade + 26},${shade - 6},${shade - 40})`;
    g.fillRect(0, i * 32 + 1, 256, 30);
    g.fillStyle = 'rgba(40,24,14,0.45)';
    g.fillRect(0, i * 32, 256, 2);
    g.fillStyle = 'rgba(255,226,180,0.07)';
    g.fillRect(0, i * 32 + 3, 256, 3);
  }
  deckTex = new THREE.CanvasTexture(c);
  deckTex.colorSpace = THREE.SRGBColorSpace;
  deckTex.wrapS = deckTex.wrapT = THREE.RepeatWrapping;
  deckTex.repeat.set(4, 14);
  return deckTex;
}

// the hall's own floor: dark red-brown boards, matched to the painted floor in the party
// plate so the join at the door does not read as two rooms
let hallFloorTex = null;
function hallFloor() {
  if (hallFloorTex) return hallFloorTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#3d241c';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 8; i++) {
    const shade = 70 + ((i * 13) % 4) * 7;
    g.fillStyle = `rgb(${shade + 18},${shade - 8},${shade - 20})`;
    g.fillRect(0, i * 32 + 1, 256, 30);
    g.fillStyle = 'rgba(24,10,8,0.5)';
    g.fillRect(0, i * 32, 256, 2);
  }
  hallFloorTex = new THREE.CanvasTexture(c);
  hallFloorTex.colorSpace = THREE.SRGBColorSpace;
  hallFloorTex.wrapS = hallFloorTex.wrapT = THREE.RepeatWrapping;
  hallFloorTex.repeat.set(4, 14);
  return hallFloorTex;
}

// the runner: the painted carpet is deep red with a gold border and a repeating pattern, so
// the real carpet that runs into the plate's carpet carries the same border and pattern
let runnerTex = null;
function carpetRunner() {
  if (runnerTex) return runnerTex;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#7d1a22';
  g.fillRect(0, 0, 128, 512);
  g.fillStyle = '#b98a3a';
  g.fillRect(0, 0, 8, 512);
  g.fillRect(120, 0, 8, 512);
  g.fillStyle = '#c9a45c';
  g.fillRect(14, 0, 3, 512);
  g.fillRect(111, 0, 3, 512);
  for (let y = 0; y < 512; y += 64) {
    g.fillStyle = 'rgba(190,140,70,0.55)';
    g.beginPath();
    g.moveTo(64, y + 14); g.lineTo(94, y + 32); g.lineTo(64, y + 50); g.lineTo(34, y + 32);
    g.closePath(); g.fill();
    g.fillStyle = 'rgba(120,20,28,0.9)';
    g.beginPath();
    g.moveTo(64, y + 24); g.lineTo(80, y + 32); g.lineTo(64, y + 40); g.lineTo(48, y + 32);
    g.closePath(); g.fill();
  }
  runnerTex = new THREE.CanvasTexture(c);
  runnerTex.colorSpace = THREE.SRGBColorSpace;
  runnerTex.wrapS = runnerTex.wrapT = THREE.RepeatWrapping;
  runnerTex.repeat.set(1, 6);
  return runnerTex;
}

export function buildInterior(place) {
  // the museum is a proper hall now: floor, four walls, ceiling and exhibits to walk round,
  // with the painting hung on the back wall instead of being the whole view
  if (place.id === 'gem') return buildMuseum(place);
  // the mosque is a prayer hall now: carpet, arcade of arches, mihrab, minbar, lanterns
  if (place.id === 'mosque') return buildMosque(place);
  // the pyramid is a real burial gallery: corbelled ceiling, reliefs, braziers, sarcophagus
  if (place.id === 'pyramids') return buildPyramids(place);
  // the university is a lecture hall: dais, board, lectern, tiered rows of desks
  if (place.id === 'uni') return buildUni(place);
  // the mall is a two-level concourse under a glass roof
  if (place.id === 'mall') return buildMall(place);
  // the cinema is one raked auditorium facing a big screen
  if (place.id === 'cinema') return buildCinema(place);
  // the party hall: stage, spots, dance floor, bar
  if (place.id === 'party') return buildParty(place);
  // the petrol station: canopy, pumps, kiosk, a car at the middle pump
  if (place.id === 'station') return buildStation(place);
  // the airport: check-in desks, departure board, seating, window wall with a tail fin outside
  if (place.id === 'airport') return buildAirport(place);
  // محطة مصر: a train shed with a train standing at the platform
  if (place.id === 'train') return buildTrain(place);
  // برج القاهرة: the observation deck, glass all round, the city below
  if (place.id === 'tower') return buildTower(place);
  // أشرفكو للدهانات: shelves of tins, the mixing bench, the colour-fan wall
  if (place.id === 'ashrafco') return buildAshrafco(place);
  // كافيه إيمي: counter, banquette, round tables, pendant lamps
  if (place.id === 'cafe') return buildCafe(place);
  // مطعم إيمي: tables in cloths, the pass, the bar, the day's board
  if (place.id === 'rest') return buildRest(place);
  // المدينة الجامعية: the dorm room - bed, desk under the window, wardrobe, books
  if (place.id === 'dorm') return buildDorm(place);
  // شقة أحمد: sofa, kitchenette, the shelf of things he collected
  if (place.id === 'flat') return buildFlat(place);
  // عيد ميلاد إيمي: the cake, the presents, the balloons
  if (place.id === 'bday') return buildBday(place);
  // جنينة الفرح: the aisle, the chairs, the flowered arch
  if (place.id === 'wed') return buildWed(place);
  // حديقة الحيوانات: the elephant down the middle, the lion on its rock, the giraffe at the rail
  if (place.id === 'zoo') return buildZoo(place);
  // مدينة الملاهي: the big wheel turning down the middle, the carousel and the little train
  if (place.id === 'park') return buildPark(place);
  // مرسى النيل: the quay, the river running away, the felucca at its mooring
  if (place.id === 'nile') return buildNile(place);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x241826);
  scene.fog = new THREE.Fog(0x241826, 26, 48);

  const variant = VARIANTS[place.id] || 'room';
  // the midway is a corridor you walk down to the painted view, not a room: deep, so the
  // painting sits at the far end instead of pressed against your back
  const midway = variant === 'midway';
  // the terrace is the marina's version of the same idea: a deep, narrow run of floor that
  // leads to the painting instead of a room with the plate pressed against your back
  const terrace = variant === 'terrace';
  // the party plate is itself a one-point view down a marquee hall: carpet down the middle,
  // tables either side, stage at the end. so the hall gets the same deep run of floor
  const hall = variant === 'hall';
  const deep = midway || terrace || hall;
  const W = 11, D = deep ? 26 : 13, H = deep ? 7 : 6.5;
  const bounds = { minX: -W / 2 + 0.5, maxX: W / 2 - 0.5, minZ: -D / 2 + 0.5, maxZ: D / 2 - 0.5 };

  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.2, D), m(0x54423a));
  const runner = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.04, D - 1), m(0x5f2431));
  runner.position.y = 0.02;
  floor.position.y = -0.1;
  scene.add(floor);
  if (!deep || hall) {
    if (hall) runner.material = new THREE.MeshStandardMaterial({ map: carpetRunner(), roughness: 1 });
    scene.add(runner);
  }

  const wallMat = m(deep ? (hall ? 0x6a4a44 : terrace ? 0x6f5a44 : 0x6b5140) : 0x6b5140);
  if (!deep) {
    const walls = [
      [0, H / 2, -D / 2, W, H, 0.3],
      [-W / 2, H / 2, 0, 0.3, H, D],
      [W / 2, H / 2, 0, 0.3, H, D],
    ];
    walls.forEach(([x, y, z, w, h, d]) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      wall.position.set(x, y, z);
      scene.add(wall);
    });
  }
  // front wall with a door gap
  const doorW = 3;
  [[-(W / 2 + doorW / 2) / 2, D / 2], [(W / 2 + doorW / 2) / 2, D / 2]].forEach(([x, z]) => {
    const seg = new THREE.Mesh(new THREE.BoxGeometry(W / 2 - doorW / 2, H, 0.3), wallMat);
    seg.position.set(x, H / 2, z);
    scene.add(seg);
  });
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorW, 0.8, 0.3), wallMat);
  lintel.position.set(0, H - 0.4, D / 2);
  scene.add(lintel);
  // every interior door opens onto a vestibule, the standard for the rooms still to come
  addVestibule(scene, { D, doorW, H });
  // looking back out of the door used to be a black void. this puts the place's own painted
  // front in the opening, at the size of the doorway, so the street you came from is there
  // no painted plate in the doorway: the 3D street outside is the view, and a photograph
  // of the front against low-poly walls clashes harder than a bright empty opening


  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(W, 0.2, D), m(deep ? 0x3f2f2a : 0x241a20));
  ceiling.position.y = H;
  scene.add(ceiling);
  if (deep) {
    // the room used to end in a black band at the top of the frame: beams, a warm ceiling
    // light and festoon bulbs carry the glow up so the ceiling reads as a ceiling
    for (let i = 0; i < 5; i++) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(W, 0.22, 0.3), m(0x2a1e1a));
      beam.position.set(0, H - 0.16, -D / 2 + 2.6 + i * 5.2);
      scene.add(beam);
    }
    [6, -2, -9].forEach((bz) => {
      const cl = new THREE.PointLight(0xffc98a, 7, 14, 2);
      cl.position.set(0, H - 0.8, bz);
      scene.add(cl);
    });
    [-1, 1].forEach((sx) => {
      for (let i = 0; i < 9; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 5), m(0xffd9a0, { emissive: 0xffb347, emissiveIntensity: 1.6 }));
        b.position.set(sx * (W / 2 - 1.9), H - 0.7, -D / 2 + 2 + i * 2.8);
        scene.add(b);
      }
    });
  }

  // the approved painted interior becomes the room's back wall
  if (place.interior) {
    const tex = new THREE.TextureLoader().load(import.meta.env.BASE_URL + place.interior);
    tex.colorSpace = THREE.SRGBColorSpace;
    const plateAspect = 960 / 1200;
    const wallAspect = W / H;
    if (hall) {
      // show the middle of the composition: tables, festoon lights and the stage at the end,
      // with the painted carpet cut where the real runner takes over
      tex.repeat.set(1, (H / W) * plateAspect);
      tex.offset.set(0, 0.22);
    } else if (terrace) {
      // the marina plate is a deck looking out over the water: show its lower half so the
      // painted decking runs into the wooden floor and the awning and river sit ahead
      tex.repeat.set(1, (H / W) * plateAspect);
      tex.offset.set(0, 0.30);
    } else if (midway) {
      // full width of the painting across the end wall, showing its lower half so the paved
      // foreground carries on into the room floor instead of a pale band at the wall base
      // show the upper half of the painting, so the wheel and the kiosk roofline are what you
      // walk toward, and only a thin strip of its own paving meets the floor
      tex.repeat.set(1, (H / W) * plateAspect);
      tex.offset.set(0, 0.47);
    } else if (wallAspect > plateAspect) {
      tex.repeat.set(plateAspect / wallAspect, 1);
      tex.offset.set((1 - plateAspect / wallAspect) / 2, 0);
    } else {
      tex.repeat.set(1, wallAspect / plateAspect);
      tex.offset.set(0, (1 - wallAspect / plateAspect) / 2);
    }
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(W - 0.3, H - 0.2),
      new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })
    );
    plate.position.set(0, (H - 0.2) / 2, -D / 2 + 0.19);
    scene.add(plate);
  }

  // sign over the door
  const nameSign = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 1.7),
    new THREE.MeshBasicMaterial({ map: signTexture(place.name), toneMapped: false })
  );
  nameSign.position.set(0, H - 0.9, D / 2 - 0.16);
  nameSign.rotation.y = Math.PI;
  // the name board used to hang inside over the door, right where the doorway sliver now
  // shows the real sign over the entrance: two signs in one doorway. it is gone.
  // scene.add(nameSign);

  // the pale blue disc that used to sit on the floor here was a floating marker with no job:
  // the door and the اخرج button are the exit. it read as a UI shape lying on the deck, so it is gone.

  if (variant === 'auditorium') {
    if (!place.interior) {
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(11, 5.4), new THREE.MeshBasicMaterial({ color: 0xfff2cf }));
      screen.position.set(0, 2.6, -D / 2 + 0.3);
      scene.add(screen);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(11.8, 6.2, 0.3), m(0x1b1220));
      frame.position.set(0, 2.6, -D / 2 + 0.05);
      scene.add(frame);
    }
    const seatMat = m(0x5c2632);
    const seatBackMat = m(0x6a2c3a);
    const frameMat = m(0x2a1018);
    const rows = 5;
    const perSide = 4;
    // a few seats are taken, so the hall is not empty
    const taken = new Set(['1-1-0', '2-1-2', '2-0-1', '3-0-3', '3-1-1']);
    const personTop = m(0x2b3550);
    const personSkin = m(0x8a5f45);
    for (let row = 0; row < rows; row++) {
      for (const side of [-1, 1]) {
        for (let i = 0; i < perSide; i++) {
          const x = side * (1.7 + i * 0.92);
          const z = -4.9 + row * 1.5;
          const floorY = 0.06 + row * 0.13;
          const g = new THREE.Group();
          g.position.set(x, floorY, z);
          scene.add(g);
          // plinth under the seat
          const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.66, floorY + 0.06, 0.7), frameMat);
          plinth.position.y = -(floorY + 0.06) / 2 + 0.02;
          g.add(plinth);
          // cushion
          const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.16, 0.6), seatMat);
          cushion.position.set(0, 0.30, 0.02);
          g.add(cushion);
          // back, leaning back a little
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.62, 0.13), seatBackMat);
          back.position.set(0, 0.60, -0.24);
          back.rotation.x = -0.14;
          g.add(back);
          // headrest
          const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.14), seatMat);
          head.position.set(0, 0.92, -0.28);
          head.rotation.x = -0.14;
          g.add(head);
          // arms
          for (const ax of [-1, 1]) {
            const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.58), frameMat);
            arm.position.set(ax * 0.365, 0.44, 0.0);
            g.add(arm);
          }
          if (taken.has(`${row}-${side > 0 ? 1 : 0}-${i}`)) {
            // a seated silhouette: shoulders, head, and knees
            const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.22, 3, 10), personTop);
            body.position.set(0, 0.62, -0.06);
            body.scale.set(1, 1, 0.7);
            g.add(body);
            const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), personSkin);
            headMesh.position.set(0, 0.94, -0.08);
            g.add(headMesh);
            const hairMesh = new THREE.Mesh(new THREE.SphereGeometry(0.098, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), m(0x2a1c14));
            hairMesh.position.set(0, 0.95, -0.09);
            g.add(hairMesh);
            for (const kx of [-1, 1]) {
              const knee = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.22, 3, 8), personTop);
              knee.position.set(kx * 0.10, 0.40, 0.20);
              knee.rotation.x = Math.PI * 0.42;
              g.add(knee);
            }
          }
        }
      }
    }
  } else if (deep) {
    // the floor is the painting's paving, and the walls step in twice so the corridor narrows
    // the way the one-point view in the plate does
    floor.material = new THREE.MeshStandardMaterial({ map: hall ? hallFloor() : terrace ? deckPlanks() : midwayStone(), roughness: 1 });
    const plaster = m(0x7d6247);
    const STEP = [
      { z0: D / 2, z1: 6, x: W / 2 },
      { z0: 6, z1: -4, x: W / 2 - 1.2 },
      { z0: -4, z1: -D / 2, x: W / 2 - 2.2 },
    ];
    STEP.forEach((st) => {
      [-1, 1].forEach((sx) => {
        const len = st.z0 - st.z1;
        const wall = new THREE.Mesh(new THREE.BoxGeometry(0.4, H, len), plaster);
        wall.position.set(sx * st.x, H / 2, (st.z0 + st.z1) / 2);
        scene.add(wall);
        // a striped fascia at eye height on the kiosk side, so the walls are not blank
        if (st.x > W / 2 - 2.5) {
          const fascia = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, len - 0.4), m(hall ? 0x8c2f3a : terrace ? 0x2f6f7a : 0xb8483f));
          fascia.position.set(sx * (st.x - 0.24), 2.9, (st.z0 + st.z1) / 2);
          scene.add(fascia);
        }
      });
    });
    // the end wall behind the painting
    const endWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.4), plaster);
    endWall.position.set(0, H / 2, -D / 2 - 0.1);
    scene.add(endWall);

    // two props in the near third, echoing what is painted: a striped kiosk and a bench
    if (midway) {
    const kiosk = new THREE.Group();
    kiosk.position.set(-3.1, 0, 7.5);
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.5, 2.2), m(0xf0e2c8));
    body.position.y = 1.25;
    kiosk.add(body);
    for (let i = 0; i < 5; i++) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.5, 2.22), m(i % 2 ? 0xb8483f : 0xf0e2c8));
      stripe.position.set(-1.04 + i * 0.52, 1.25, 0);
      kiosk.add(stripe);
    }
    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 2.4), m(0xe8d4ae));
    counter.position.y = 1.05;
    kiosk.add(counter);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.12, 1.1), m(0xb8483f));
    awning.position.set(0, 2.7, 1.5);
    awning.rotation.x = -0.22;
    kiosk.add(awning);
    scene.add(kiosk);

    const bench = new THREE.Group();
    bench.position.set(3.2, 0, 5.5);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.1, 0.5), m(0x8a6a44));
    seat.position.y = 0.45;
    bench.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 0.1), m(0x8a6a44));
    back.position.set(0, 0.75, -0.2);
    bench.add(back);
    [-0.7, 0.7].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 0.42), m(0x6b4f31));
      leg.position.set(lx, 0.22, 0);
      bench.add(leg);
    });
    scene.add(bench);
    }
    if (terrace || hall) {
      // two café tables on the deck, plus planters, in the near third
      [-2.6, 2.6].forEach((tx, ti) => {
        const g = new THREE.Group();
        g.position.set(tx, 0, hall ? (ti ? 0.4 : 3.8) : ti ? 4.6 : 8.4);
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.08, 20), m(0xe6d3b0));
        top.position.y = 0.74;
        g.add(top);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.74, 8), m(0x4a3a2c));
        col.position.y = 0.37;
        g.add(col);
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.06, 12), m(0x3a2e24));
        foot.position.y = 0.03;
        g.add(foot);
        [-1, 1].forEach((cs) => {
          const chair = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), m(0x8a6a44));
          chair.position.set(cs * 0.95, 0.46, 0);
          g.add(chair);
          const cb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.5), m(0x8a6a44));
          cb.position.set(cs * 1.18, 0.72, 0);
          g.add(cb);
          const cl = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.44, 0.06), m(0x6b4f31));
          cl.position.set(cs * 0.95, 0.22, 0);
          g.add(cl);
        });
        scene.add(g);
      });
      [-1, 1].forEach((sx) => {
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.7, 10), m(0xa8694a));
        pot.position.set(sx * (W / 2 - 1.6), 0.35, 2.2);
        scene.add(pot);
        const bush = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), m(0x3f6b3a));
        bush.position.set(sx * (W / 2 - 1.6), 1.05, 2.2);
        scene.add(bush);
      });
    }

    // lamp posts down the midway, so the corridor has pools of light and nothing is a silhouette
    [8, 1, -6].forEach((lz) => {
      [-1, 1].forEach((sx) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.2, 8), m(0x3a3026));
        post.position.set(sx * (W / 2 - 0.9), 1.6, lz);
        scene.add(post);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), m(0xffd9a0, { emissive: 0xffb347, emissiveIntensity: 1.4 }));
        bulb.position.set(sx * (W / 2 - 0.9), 3.3, lz);
        scene.add(bulb);
        const glow = new THREE.PointLight(0xffc07a, 5, 11, 2);
        glow.position.set(sx * (W / 2 - 0.9), 3.2, lz);
        scene.add(glow);
      });
    });
  } else if (variant === 'gallery') {
    for (let i = 0; i < 4; i++) {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.1, 1.6), m(0xe6d6b8));
      plinth.position.set(-3.9 + i * 2.6, 0.55, -4.6);
      scene.add(plinth);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), m(0x9fd6e8, { transparent: true, opacity: 0.35, roughness: 0.1 }));
      glass.position.set(-3.9 + i * 2.6, 1.8, -4.6);
      scene.add(glass);
      const relic = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 0), m(0xffd98a, { emissive: 0x6a5220 }));
      relic.position.set(-3.9 + i * 2.6, 1.8, -4.6);
      scene.add(relic);
    }
    [-1, 1].forEach((s) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.55, H, 10), m(0xe6d6b8));
      col.position.set(s * (W / 2 - 0.8), H / 2, 2);
      scene.add(col);
    });
  } else {
    const table = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.15, 16), m(0xe6d6b8));
    table.position.set(0, 0.9, -4.5);
    scene.add(table);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.9, 8), m(0x6b5540));
    leg.position.set(0, 0.45, -4.5);
    scene.add(leg);
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(5, 2.4, 0.5), m(0x8b6b4a));
    shelf.position.set(-5, 1.2, -D / 2 + 0.5);
    scene.add(shelf);
    const rug = new THREE.Mesh(new THREE.CircleGeometry(2.4, 20), m(0xd65c80));
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0, 0.02, -2.5);
    scene.add(rug);
  }

  // the hotspot: a glowing marker the player walks up to
  const hotspot = new THREE.Group();
  // on the midway the marker sits off to one side, away from the base of the painting,
  // and glows gently: dead centre it read as a blown-out white pool on the floor
  hotspot.position.set(deep ? -2.7 : 0, 0, deep ? -D / 2 + 3.4 : -D / 2 + 1.7);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(deep ? 0.9 : 1.2, deep ? 0.07 : 0.09, 8, 24), m(0xffd98a, { emissive: 0xffd98a, emissiveIntensity: deep ? 0.5 : 1.2 }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  hotspot.add(ring);
  const pad = new THREE.Mesh(new THREE.CircleGeometry(deep ? 0.55 : 0.75, 20), m(0xffd98a, { emissive: 0xffb347, emissiveIntensity: deep ? 0.35 : 0.9 }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.y = 0.03;
  hotspot.add(pad);
  const spot = new THREE.PointLight(0xffc98a, midway ? 2.5 : 5, 6, 2);
  spot.position.set(0, 1.2, 0);
  hotspot.add(spot);
  if (deep) {
    // the pool of light on the floor needs a source you can see: a pendant lantern hanging
    // over it, so it stops reading as a spotlight disc sitting on nothing
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.2, 6), m(0x2a2320));
    cord.position.y = H - 1.1;
    hotspot.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.42, 12, 1, true), m(0x8a6a3a, { side: THREE.DoubleSide }));
    shade.position.y = H - 2.3;
    hotspot.add(shade);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), m(0xffe3b0, { emissive: 0xffc070, emissiveIntensity: 1.6 }));
    lamp.position.y = H - 2.45;
    hotspot.add(lamp);
  }
  // the ring read as a pale stain on the floor, not as light: keep the hotspot for gameplay,
  // never draw it
  hotspot.visible = false;
  scene.add(hotspot);

  // every room sits at the hall's light level. a dim room has to earn it; before this the
  // small rooms read as black boxes you walked into with a torch.
  const ambient = new THREE.HemisphereLight(0xffe6c4, 0x4a3a34, 1.25);
  scene.add(ambient);
  const warm = new THREE.PointLight(0xffc98a, 15, deep ? 22 : 20, 2);
  warm.position.set(0, H - 0.6, deep ? 6 : 1);
  scene.add(warm);
  if (!deep) {
    // a second lamp toward the door end, so the half of the room you walk in through reads too
    const front = new THREE.PointLight(0xffd2a0, 12, 16, 2);
    front.position.set(0, H - 1.4, D / 2 - 3.2);
    scene.add(front);
  }
  const screenLight = new THREE.PointLight(0xa8c0ff, 40, 20, 2);
  screenLight.position.set(0, 3.0, -D / 2 + 1.4);
  scene.add(screenLight);
  const accent = new THREE.PointLight(0xff9ec0, 24, 18, 2);
  accent.position.set(-5, 2.6, -4);
  scene.add(accent);

  let t = 0;
  const update = (dt) => {
    t += dt;
    pad.scale.setScalar(1 + Math.sin(t * 2.2) * 0.08);
    ring.scale.setScalar(1 + Math.sin(t * 3) * 0.04);
    spot.intensity = 11 + Math.sin(t * 2.2) * 2.5;
  };

  return {
    scene,
    bounds,
    hotspot: { x: hotspot.position.x, z: hotspot.position.z, r: 2.6 },
    door: { x: 0, z: D / 2 - 1.2, r: 1.6 },
    update,
  };
}
