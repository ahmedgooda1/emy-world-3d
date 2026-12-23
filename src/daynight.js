import * as THREE from 'three';

// ---------------------------------------------------------------- daylight, held still
// The game used to walk a clock from golden hour through the night and round again. Ahmed does
// not want a night at all - «مش عاوز جو ليل عاوز اللعبة تكون نهار علطول» - so the clock is gone
// and one clear midday is applied once, when the world is built, and never changes. Sun high
// enough that every front and the street read bright with short shadows, a clean blue sky, and
// the fog pushed far enough out that the town keeps its colour to the far end.

export const START_HOUR = 11.4;

const FIXED = {
  sky: [0x2a6bb4, 0x6f9fd0, 0xb9d2e4, 0xe6eef2],
  fog: 0xdde8ee,
  fogNear: 130,
  fogFar: 620,
  sun: 0xfff5e2,
  sunI: 2.65,
  hemiSky: 0xb9d2ea,
  hemiGround: 0x9a886c,
  hemiI: 1.95,
  fill: 0.45,
  bounce: 0.85,
  disc: 0xffffff,
  discO: 0.5,
  haze: 0xfff2d6,
  hazeO: 0.05,
  exp: 1.1,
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

    // the sun stands high and a little to the south-east: short shadows, every front lit
    sunDir.set(-0.34, 0.9, -0.62).normalize();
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
