import * as THREE from 'three';

// ---------------------------------------------------------------- daylight, held still
// The game used to walk a clock from golden hour through the night and round again. Ahmed does
// not want a night at all - «مش عاوز جو ليل عاوز اللعبة تكون نهار علطول» - so the clock is gone
// and one clear midday is applied once, when the world is built, and never changes. Sun high
// enough that every front and the street read bright with short shadows, a clean blue sky, and
// the fog pushed far enough out that the town keeps its colour to the far end.

export const START_HOUR = 11.4;

const FIXED = {
  sky: [0x3f86c6, 0x86b4dc, 0xc6dcea, 0xeaf2f4],
  fog: 0xe2ecf2,
  fogNear: 140,
  fogFar: 640,
  sun: 0xfff6e6,
  sunI: 2.7,
  hemiSky: 0xcfe0f0,
  hemiGround: 0xa08b6e,
  hemiI: 2.0,
  fill: 0.5,
  bounce: 0.9,
  disc: 0xffffff,
  discO: 0.5,
  haze: 0xfff2d6,
  hazeO: 0.05,
  exp: 1.12,
  plate: 0xffffff,
};

export function createDayNight({ scene, sun, hemi, fill, bounce, sky, sunDisc, sunHaze, sunDir, renderer }) {
  const uni = sky.material.uniforms;
  const plates = [];

  function apply() {
    ['top', 'mid', 'low', 'bot'].forEach((name, i) => {
      uni[name].value.setHex(FIXED.sky[i]);
    });
    scene.fog.color.setHex(FIXED.fog);
    scene.fog.near = FIXED.fogNear;
    scene.fog.far = FIXED.fogFar;
    scene.background.setHex(FIXED.fog);

    // the sun stands high and in front of the fronts: every facade that faces the street is in
    // direct light, the shadows fall behind the blocks and stay short, and the street is bright
    sunDir.set(0.22, 0.9, 0.4).normalize();
    sun.color.setHex(FIXED.sun);
    sun.intensity = FIXED.sunI;
    hemi.color.setHex(FIXED.hemiSky);
    hemi.groundColor.setHex(FIXED.hemiGround);
    hemi.intensity = FIXED.hemiI;
    fill.intensity = FIXED.fill;
    bounce.intensity = FIXED.bounce;
    sunDisc.material.color.setHex(FIXED.disc);
    sunDisc.material.opacity = FIXED.discO;
    sunHaze.material.color.setHex(FIXED.haze);
    sunHaze.material.opacity = FIXED.hazeO;
    if (renderer) renderer.toneMappingExposure = FIXED.exp;
    // the painted plates are unlit, so they are the one thing that used to carry the hour. Held
    // at full white they keep exactly the fronts that were approved, in full daylight.
    for (let i = 0; i < plates.length; i++) plates[i].color.setHex(FIXED.plate);
  }

  apply();

  return {
    night: 0,
    hour: START_HOUR,
    // the unlit painted materials that would otherwise stay as bright as the sun
    dim(list) {
      plates.length = 0;
      list.forEach((m) => plates.push(m));
      apply();
    },
    // the clock is gone: these stay so an old save or a stray call cannot put a night back
    setHour() {},
    freeze() {},
    update() {},
    restore() {},
  };
}
