import * as THREE from 'three';

// ---------------------------------------------------------------- day and night
// One clock drives the sun's arc, the sky's four colour bands, the fog, and the strength of every
// outdoor light. The world was painted at golden hour, so 17.2 is the anchor look: that is what the
// game opens on, and every other hour is a walk away from it and back.

export const START_HOUR = 17.2;
const MINUTES_PER_GAME_HOUR = 0.62; // a full day is about fifteen real minutes

const KEYS = [
  { h: 0, sky: [0x05070f, 0x080c1a, 0x0e1424, 0x151b2b], fog: 0x0b1018, sun: 0x8fa8d8, sunI: 0.55, hemiSky: 0x3a4a68, hemiGround: 0x24262c, hemiI: 1.0, fill: 0.44, bounce: 0.38, disc: 0xdfe8ff, discO: 0.5, haze: 0x2a3a5a, hazeO: 0.05, exp: 1.14, plate: 0x5a4a48, night: 1 },
  { h: 4.6, sky: [0x0b1024, 0x1a1c3a, 0x33304a, 0x5a4450], fog: 0x2a2634, sun: 0x9aa8d0, sunI: 0.5, hemiSky: 0x44506e, hemiGround: 0x2a262c, hemiI: 1.0, fill: 0.42, bounce: 0.34, disc: 0xffd8b0, discO: 0.35, haze: 0x6a4a5a, hazeO: 0.08, exp: 1.12, plate: 0x6a5a58, night: 1 },
  { h: 6.4, sky: [0x1e2b4e, 0x4a3f62, 0x9c5f62, 0xe09878], fog: 0xa07a72, sun: 0xff9a5e, sunI: 1.1, hemiSky: 0x6a7098, hemiGround: 0x4a3a34, hemiI: 1.05, fill: 0.3, bounce: 0.42, disc: 0xffd0a0, discO: 0.85, haze: 0xff9a5e, hazeO: 0.2, exp: 1.06, plate: 0xb08a90, night: 0.45 },
  { h: 8.4, sky: [0x2f5c96, 0x6f9ac0, 0xbcc8c8, 0xeee2c2], fog: 0xd8d4c0, sun: 0xffd2a0, sunI: 1.9, hemiSky: 0x9fb6d0, hemiGround: 0x8a7660, hemiI: 1.5, fill: 0.4, bounce: 0.7, disc: 0xfff2d8, discO: 0.8, haze: 0xffc890, hazeO: 0.1, exp: 1.08, plate: 0xc8d4e8, night: 0 },
  { h: 12.4, sky: [0x2a66b0, 0x74a4d4, 0xc4d6e2, 0xeef0e4], fog: 0xdfe6e2, sun: 0xfff0d8, sunI: 2.5, hemiSky: 0xa8c0dc, hemiGround: 0x94826a, hemiI: 1.8, fill: 0.45, bounce: 0.8, disc: 0xffffff, discO: 0.7, haze: 0xfff0d0, hazeO: 0.07, exp: 1.1, plate: 0xd0dcea, night: 0 },
  { h: 15.6, sky: [0x35619c, 0x8c9cb4, 0xdcc4a4, 0xf6e2bc], fog: 0xe8d8ba, sun: 0xffdca8, sunI: 2.3, hemiSky: 0xa8b4c4, hemiGround: 0x9c8464, hemiI: 1.72, fill: 0.4, bounce: 0.9, disc: 0xfff0d0, discO: 0.85, haze: 0xffc080, hazeO: 0.12, exp: 1.11, plate: 0xe8e0d8, night: 0 },
  { h: 17.2, sky: [0x3b2f66, 0xc9615e, 0xffb87a, 0xffe0b0], fog: 0xf7c690, sun: 0xffc27a, sunI: 2.4, hemiSky: 0xffe2bd, hemiGround: 0xa8875f, hemiI: 1.75, fill: 0.5, bounce: 0.95, disc: 0xfff4cf, discO: 0.95, haze: 0xffb066, hazeO: 0.16, exp: 1.12, plate: 0xffffff, night: 0 },
  { h: 18.8, sky: [0x2b2650, 0xa04f5a, 0xff8a4e, 0xffc890], fog: 0xe08a70, sun: 0xff8a52, sunI: 1.5, hemiSky: 0xd8a890, hemiGround: 0x8a6050, hemiI: 1.25, fill: 0.34, bounce: 0.6, disc: 0xffc890, discO: 0.9, haze: 0xff7a40, hazeO: 0.22, exp: 1.08, plate: 0xffd8c0, night: 0.35 },
  { h: 20.1, sky: [0x141838, 0x3a2a4a, 0x7a4a52, 0xa06a5e], fog: 0x5a4048, sun: 0xb07a70, sunI: 0.5, hemiSky: 0x5a5878, hemiGround: 0x3a2c2a, hemiI: 1.05, fill: 0.36, bounce: 0.42, disc: 0xffb090, discO: 0.4, haze: 0xa05a50, hazeO: 0.12, exp: 1.08, plate: 0x9a7a80, night: 0.8 },
  { h: 21.8, sky: [0x080c1e, 0x0e1430, 0x1a2038, 0x222a40], fog: 0x1a2030, sun: 0x8fa8d8, sunI: 0.55, hemiSky: 0x3a4a68, hemiGround: 0x24262c, hemiI: 1.0, fill: 0.44, bounce: 0.38, disc: 0xdfe8ff, discO: 0.5, haze: 0x2a3a5a, hazeO: 0.06, exp: 1.14, plate: 0x5a4a48, night: 1 },
];

const c1 = new THREE.Color();
const c2 = new THREE.Color();

function mixInto(target, hexA, hexB, t) {
  c1.setHex(hexA);
  c2.setHex(hexB);
  target.copy(c1).lerp(c2, t);
}

export function createDayNight({ scene, sun, hemi, fill, bounce, sky, sunDisc, sunHaze, sunDir, renderer }) {
  const uni = sky.material.uniforms;
  const plates = [];
  const tmp = new THREE.Color();
  let hour = START_HOUR;
  let nightAmt = 0;
  let frozen = false;

  function sample(h) {
    const hh = ((h % 24) + 24) % 24;
    let a = KEYS[KEYS.length - 1];
    let b = KEYS[0];
    for (let i = 0; i < KEYS.length; i++) {
      const k = KEYS[i];
      const next = KEYS[(i + 1) % KEYS.length];
      const hn = next.h + (i === KEYS.length - 1 ? 24 : 0);
      const hk = k.h;
      if (hh >= hk && hh < hn) {
        a = k;
        b = next;
        break;
      }
    }
    const span = (b.h + (b.h < a.h ? 24 : 0)) - a.h;
    const t = span > 0 ? THREE.MathUtils.clamp((hh - a.h) / span, 0, 1) : 0;
    return { a, b, t };
  }

  function apply(h) {
    const { a, b, t } = sample(h);
    // sky bands
    ['top', 'mid', 'low', 'bot'].forEach((name, i) => {
      mixInto(tmp, a.sky[i], b.sky[i], t);
      uni[name].value.copy(tmp);
    });
    mixInto(tmp, a.fog, b.fog, t);
    scene.fog.color.copy(tmp);
    scene.background.copy(tmp);

    // the sun: an arc from east to west, and a moon on the opposite side when it is down
    const ang = ((h - 6) / 24) * Math.PI * 2;
    const elev = Math.sin(ang);
    const az = -Math.cos(ang);
    if (elev > -0.04) {
      sunDir.set(az * 0.8, Math.max(elev, 0.02) * 0.95, -0.7).normalize();
    } else {
      sunDir.set(-az * 0.8, Math.max(-elev, 0.06) * 0.9, 0.7).normalize();
    }

    const lerp = (k) => THREE.MathUtils.lerp(a[k], b[k], t);
    mixInto(tmp, a.sun, b.sun, t);
    sun.color.copy(tmp);
    sun.intensity = lerp('sunI');
    mixInto(tmp, a.hemiSky, b.hemiSky, t);
    hemi.color.copy(tmp);
    mixInto(tmp, a.hemiGround, b.hemiGround, t);
    hemi.groundColor.copy(tmp);
    hemi.intensity = lerp('hemiI');
    fill.intensity = lerp('fill');
    bounce.intensity = lerp('bounce');
    mixInto(tmp, a.disc, b.disc, t);
    sunDisc.material.color.copy(tmp);
    sunDisc.material.opacity = lerp('discO');
    mixInto(tmp, a.haze, b.haze, t);
    sunHaze.material.color.copy(tmp);
    sunHaze.material.opacity = lerp('hazeO');
    if (renderer) renderer.toneMappingExposure = lerp('exp');
    // the painted plates are unlit, so without this the street goes dark at night and every
    // building stays as bright as noon
    mixInto(tmp, a.plate, b.plate, t);
    nightAmt = THREE.MathUtils.lerp(a.night, b.night, t);
    for (let i = 0; i < plates.length; i++) plates[i].color.copy(tmp);
  }

  apply(hour);

  return {
    get night() {
      return nightAmt;
    },
    get hour() {
      return hour;
    },
    // the unlit painted materials that have to dim with the sun
    dim(list) {
      plates.length = 0;
      list.forEach((m) => plates.push(m));
      apply(hour);
    },
    setHour(h) {
      hour = ((h % 24) + 24) % 24;
      apply(hour);
    },
    freeze(on = true) {
      frozen = on;
    },
    // game hours per real second
    update(dt) {
      if (frozen) return;
      hour = (hour + dt / (MINUTES_PER_GAME_HOUR * 60)) % 24;
      apply(hour);
    },
    // a saved hour, so a run continues at the time it left off
    restore(h) {
      if (typeof h === 'number' && isFinite(h)) this.setHour(h);
    },
  };
}
