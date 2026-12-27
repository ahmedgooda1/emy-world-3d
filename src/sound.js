// ---------------------------------------------------------------- sound
// Everything here is synthesised in the browser: no files to download, so it works offline and
// starts on the first tap rather than waiting on a fetch. One AudioContext, unlocked by the first
// gesture anywhere on the page, and every play call resumes it again in case the phone suspended it.

let ctx = null;
let master = null;
let noiseBuf = null;
let amb = null;
let ambZone = null;
let meter = null;
let meterBuf = null;
let peakHold = 0;

function makeNoise(c) {
  const len = Math.floor(c.sampleRate * 2);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

export function unlock() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.8;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -6;
      comp.ratio.value = 4;
      master.connect(comp);
      comp.connect(ctx.destination);
      noiseBuf = makeNoise(ctx);
      // a meter on the master bus, sampled every frame: one-shot sounds are too short to catch
      // from a timer, but the game loop never misses one
      meter = ctx.createAnalyser();
      meter.fftSize = 1024;
      master.connect(meter);
      meterBuf = new Float32Array(meter.fftSize);
      buildReverb();
      buildAmbient();
      if (ambZone) applyZone(ambZone, 0.8);
    }
    if (ctx.state === 'suspended') ctx.resume();
  } catch (e) {
    // a phone that refuses audio must not take the game down with it
  }
}

// ---------------------------------------------------------------- the tunnel
// A synthesised impulse: noise with a fast decay. Nothing in the town has any tail, so a road
// under a rock ridge sounded exactly like an open street. Inside the tunnel the one-shots go
// through this as well as straight out.
function buildReverb() {
  const len = Math.floor(ctx.sampleRate * 1.15);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3.4);
    }
  }
  const conv = ctx.createConvolver();
  conv.buffer = buf;
  const wet = ctx.createGain();
  wet.gain.value = 0.0001;
  const send = ctx.createGain();
  send.gain.value = 1;
  send.connect(conv);
  conv.connect(wet);
  wet.connect(master);
  reverb = { send, conv, wet };
}

let reverb = null;

export function setReverb(on) {
  if (!ctx || !reverb || on === revOn) return;
  revOn = on;
  reverb.wet.gain.setTargetAtTime(on ? 0.55 : 0.0001, ctx.currentTime, 0.22);
}

// ---------------------------------------------------------------- one-shot voices
const SURFACE = {
  tile: { filter: 'bandpass', freq: 1500, q: 0.7, decay: 0.085, gain: 1.1, thump: 150, thumpGain: 0.14 },
  stone: { filter: 'bandpass', freq: 1050, q: 0.7, decay: 0.11, gain: 1.15, thump: 120, thumpGain: 0.15 },
  wood: { filter: 'lowpass', freq: 760, q: 0.7, decay: 0.105, gain: 0.8, thump: 140, thumpGain: 0.14 },
  carpet: { filter: 'lowpass', freq: 400, q: 0.6, decay: 0.07, gain: 0.5, thump: 110, thumpGain: 0.11 },
  sand: { filter: 'highpass', freq: 1700, q: 0.6, decay: 0.125, gain: 0.55, thump: 90, thumpGain: 0.07 },
  street: { filter: 'bandpass', freq: 880, q: 0.7, decay: 0.1, gain: 1.1, thump: 100, thumpGain: 0.15 },
  // outdoors, by what he is actually standing on: asphalt is dull and heavy, paving rings, sand
  // gives way under the foot
  road: { filter: 'lowpass', freq: 620, q: 0.6, decay: 0.09, gain: 0.95, thump: 104, thumpGain: 0.17 },
  pave: { filter: 'bandpass', freq: 1280, q: 0.75, decay: 0.1, gain: 1.08, thump: 132, thumpGain: 0.13 },
};

const PLACE_SURFACE = {
  cinema: 'carpet',
  gem: 'stone',
  pyramids: 'sand',
  mosque: 'stone',
  uni: 'stone',
  dorm: 'wood',
  ashrafco: 'stone',
  villa: 'tile',
  cafe: 'wood',
  park: 'stone',
  mall: 'tile',
  nile: 'wood',
  party: 'wood',
  rest: 'tile',
  zoo: 'street',
  station: 'stone',
  bday: 'wood',
  tower: 'tile',
  wed: 'carpet',
  flat: 'wood',
  train: 'stone',
  airport: 'tile',
};

function noiseHit(spec, when, level) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  src.playbackRate.value = 0.85 + Math.random() * 0.3;
  const f = ctx.createBiquadFilter();
  f.type = spec.filter;
  f.frequency.value = spec.freq * (0.9 + Math.random() * 0.2);
  f.Q.value = spec.q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(Math.min(0.85, spec.gain * level * 2.6), when + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, when + spec.decay);
  src.connect(f);
  f.connect(g);
  g.connect(master);
  if (reverb) g.connect(reverb.send);
  src.start(when, Math.random() * 1.2);
  src.stop(when + spec.decay + 0.02);
  if (spec.thump) {
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(spec.thump * 1.6, when);
    o.frequency.exponentialRampToValueAtTime(spec.thump * 0.8, when + 0.06);
    const og = ctx.createGain();
    og.gain.setValueAtTime(spec.thumpGain || 0.12, when);
    og.gain.exponentialRampToValueAtTime(0.0001, when + 0.09);
    o.connect(og);
    og.connect(master);
    o.start(when);
    o.stop(when + 0.1);
  }
}

function tone(freq, when, dur, level, type = 'sine', endFreq = null) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, when);
  if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, when + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(level, when + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  o.connect(g);
  g.connect(master);
  if (reverb) g.connect(reverb.send);
  o.start(when);
  o.stop(when + dur + 0.02);
}

let lastSurface = null;
let revOn = false;
let stepAcc = 0;
let stepSide = 0;
let steps = 0;
let doors = 0;

// distance walked this frame, in metres, plus which room he is in and, outdoors, what is
// under his feet (road, pavement or sand)
export function moved(dist, placeId, surface) {
  if (!ctx || dist <= 0) return;
  stepAcc += dist;
  if (stepAcc < 0.66) return;
  stepAcc = 0;
  stepSide = 1 - stepSide;
  steps++;
  lastSurface = surface || null;
  const surf = placeId ? PLACE_SURFACE[placeId] || 'stone' : surface || 'street';
  const spec = SURFACE[surf];
  const when = ctx.currentTime + 0.005;
  noiseHit(spec, when, 1.5 + Math.random() * 0.4);
  // a second, quieter scuff a hair later so a step is not a single click
  noiseHit(spec, when + 0.045 + Math.random() * 0.02, 0.45);
}

export function door() {
  if (!ctx) return;
  doors++;
  const t = ctx.currentTime;
  // a wooden door: a low creak sweeping up, then the latch
  tone(150, t, 0.32, 0.16, 'sawtooth', 96);
  noiseHit({ filter: 'lowpass', freq: 620, q: 0.8, decay: 0.16, gain: 0.3 }, t + 0.02, 1);
  noiseHit({ filter: 'bandpass', freq: 2400, q: 1.4, decay: 0.05, gain: 0.22 }, t + 0.3, 1);
}

export function busDoor(open) {
  if (!ctx) return;
  doors++;
  const t = ctx.currentTime;
  // a minibus door: a runner sliding in its track, then the leaf meeting its stop
  noiseHit({ filter: 'bandpass', freq: open ? 1500 : 1150, q: 1.0, decay: 0.44, gain: 0.22 }, t, 1);
  noiseHit({ filter: 'lowpass', freq: 430, q: 0.9, decay: 0.12, gain: 0.26 }, t + 0.40, 1);
  tone(open ? 190 : 150, t + 0.40, 0.10, 0.10, 'triangle', open ? 132 : 108);
}

export function ui() {
  if (!ctx) return;
  const t = ctx.currentTime;
  tone(880, t, 0.07, 0.22, 'triangle', 1320);
}

export function horn() {
  if (!ctx) return;
  const t = ctx.currentTime;
  // a car horn is two reeds a fifth apart, and it holds: no decay ramp inside the press
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.16, t + 0.02);
  g.gain.setValueAtTime(0.16, t + 0.30);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
  g.connect(master);
  if (reverb) g.connect(reverb.send);
  for (const f of [392, 494, 784]) {
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(f, t);
    const og = ctx.createGain();
    og.gain.setValueAtTime(f > 700 ? 0.25 : 0.5, t);
    o.connect(og);
    og.connect(g);
    o.start(t);
    o.stop(t + 0.44);
  }
}

export function pickup(step = 0) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const k = 1 + (step % 12) * 0.015;
  tone(784 * k, t, 0.14, 0.38, 'triangle');
  tone(1175 * k, t + 0.08, 0.3, 0.32, 'triangle');
}

// ---------------------------------------------------------------- the engine
// one sawtooth through a lowpass, pitched by how fast he is going: enough to feel the car, and it
// costs one oscillator rather than a loop of samples
let eng = null;

export function engineStart() {
  if (!ctx || eng) return;
  const o = ctx.createOscillator();
  o.type = 'sawtooth';
  o.frequency.value = 55;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 420;
  lp.Q.value = 0.8;
  const g = ctx.createGain();
  g.gain.value = 0.0001;
  g.gain.setTargetAtTime(0.055, ctx.currentTime, 0.25);
  o.connect(lp);
  lp.connect(g);
  g.connect(master);
  o.start();
  eng = { o, lp, g };
}

export function engine(speed = 0, throttle = 0) {
  if (!eng || !ctx) return;
  const t = ctx.currentTime;
  const v = Math.abs(speed);
  eng.o.frequency.setTargetAtTime(50 + v * 7 + Math.max(0, throttle) * 9, t, 0.09);
  eng.lp.frequency.setTargetAtTime(400 + v * 45, t, 0.12);
  eng.g.gain.setTargetAtTime(0.05 + Math.min(1, v / 13) * 0.05, t, 0.16);
}

export function engineStop() {
  if (!eng || !ctx) return;
  const e = eng;
  eng = null;
  e.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.16);
  setTimeout(() => {
    try { e.o.stop(); } catch (err) { /* already stopped */ }
  }, 700);
}

export function talk() {
  if (!ctx) return;
  const t = ctx.currentTime;
  for (let i = 0; i < 3; i++) tone(420 + i * 90, t + i * 0.055, 0.07, 0.13, 'square');
}

// ---------------------------------------------------------------- the ambient bed
function buildAmbient() {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 420;
  lp.Q.value = 0.6;
  const g = ctx.createGain();
  g.gain.value = 0.0001;
  src.connect(lp);
  lp.connect(g);
  g.connect(master);
  src.start();

  // slow swell, so the bed breathes instead of hissing
  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.012;
  lfo.connect(lfoGain);
  lfoGain.connect(g.gain);
  lfo.start();

  const drone = ctx.createOscillator();
  drone.type = 'sine';
  drone.frequency.value = 68;
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0.0001;
  drone.connect(droneGain);
  droneGain.connect(master);
  drone.start();

  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = 700;
  band.Q.value = 1.2;

  amb = { src, lp, g, lfo, lfoGain, drone, droneGain, band };
}

const ZONE = {
  street: { lp: 380, gain: 0.055, drone: 66, droneGain: 0.022, lfo: 0.07, swell: 0.014 },
  nile: { lp: 760, gain: 0.085, drone: 0, droneGain: 0.0001, lfo: 0.22, swell: 0.03 },
  pyramids: { lp: 900, gain: 0.06, drone: 0, droneGain: 0.0001, lfo: 0.05, swell: 0.025 },
  cafe: { lp: 520, gain: 0.05, drone: 92, droneGain: 0.008, lfo: 0.13, swell: 0.016 },
  mosque: { lp: 300, gain: 0.028, drone: 0, droneGain: 0.0001, lfo: 0.04, swell: 0.01 },
  cinema: { lp: 220, gain: 0.03, drone: 48, droneGain: 0.012, lfo: 0.05, swell: 0.008 },
  mall: { lp: 470, gain: 0.05, drone: 74, droneGain: 0.014, lfo: 0.09, swell: 0.014 },
  airport: { lp: 500, gain: 0.055, drone: 60, droneGain: 0.016, lfo: 0.06, swell: 0.012 },
  station: { lp: 560, gain: 0.05, drone: 58, droneGain: 0.012, lfo: 0.08, swell: 0.012 },
  train: { lp: 600, gain: 0.055, drone: 54, droneGain: 0.014, lfo: 0.1, swell: 0.014 },
  party: { lp: 640, gain: 0.06, drone: 55, droneGain: 0.03, lfo: 0.35, swell: 0.03 },
  park: { lp: 620, gain: 0.045, drone: 0, droneGain: 0.0001, lfo: 0.16, swell: 0.02 },
  zoo: { lp: 700, gain: 0.045, drone: 0, droneGain: 0.0001, lfo: 0.11, swell: 0.018 },
  villa: { lp: 340, gain: 0.03, drone: 0, droneGain: 0.0001, lfo: 0.05, swell: 0.01 },
  flat: { lp: 330, gain: 0.028, drone: 0, droneGain: 0.0001, lfo: 0.05, swell: 0.01 },
  dorm: { lp: 420, gain: 0.038, drone: 70, droneGain: 0.008, lfo: 0.09, swell: 0.012 },
  uni: { lp: 420, gain: 0.04, drone: 0, droneGain: 0.0001, lfo: 0.07, swell: 0.012 },
  gem: { lp: 300, gain: 0.026, drone: 52, droneGain: 0.01, lfo: 0.04, swell: 0.008 },
  rest: { lp: 480, gain: 0.05, drone: 88, droneGain: 0.01, lfo: 0.14, swell: 0.014 },
  ashrafco: { lp: 400, gain: 0.04, drone: 0, droneGain: 0.0001, lfo: 0.07, swell: 0.012 },
  bday: { lp: 560, gain: 0.05, drone: 78, droneGain: 0.014, lfo: 0.2, swell: 0.018 },
  tower: { lp: 820, gain: 0.06, drone: 0, droneGain: 0.0001, lfo: 0.05, swell: 0.022 },
  wed: { lp: 480, gain: 0.042, drone: 0, droneGain: 0.0001, lfo: 0.1, swell: 0.014 },
};

function applyZone(zone, fade = 0.9) {
  if (!ctx || !amb) return;
  const z = ZONE[zone] || ZONE.street;
  const t = ctx.currentTime;
  amb.lp.frequency.setTargetAtTime(z.lp, t, fade);
  amb.g.gain.setTargetAtTime(z.gain, t, fade);
  amb.drone.frequency.setTargetAtTime(z.drone || 60, t, fade);
  amb.droneGain.gain.setTargetAtTime(z.droneGain, t, fade);
  amb.lfo.frequency.setTargetAtTime(z.lfo, t, fade);
  amb.lfoGain.gain.setTargetAtTime(z.swell, t, fade);
}

// the room he is in decides the bed; null means the street
export function setScene(placeId) {
  const zone = placeId || 'street';
  if (zone === ambZone) return;
  ambZone = zone;
  if (ctx && amb) applyZone(zone, 0.7);
}

// calibration: play a known sine straight into the master bus and measure it back, so a quiet
// reading can be told apart from a broken meter
export function probe(amp = 0.3, freq = 660, ms = 200) {
  if (!ctx) return Promise.resolve(-1);
  const o = ctx.createOscillator();
  o.type = 'sine';
  o.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.value = amp;
  o.connect(g);
  g.connect(master);
  o.start(ctx.currentTime);
  return level(ms).then((p) => {
    try { o.stop(); } catch (e) { /* already stopped */ }
    return p;
  });
}

// called from the game loop every frame
export function tick() {
  if (!meter) return;
  meter.getFloatTimeDomainData(meterBuf);
  for (let i = 0; i < meterBuf.length; i++) {
    const v = Math.abs(meterBuf[i]);
    if (v > peakHold) peakHold = v;
  }
}

// the loudest thing the master bus has put out since the last call, then reset
export function peakSince() {
  const p = peakHold;
  peakHold = 0;
  return p;
}

export function current() {
  return { unlocked: !!ctx, state: ctx ? ctx.state : 'none', zone: ambZone, steps, doors, surface: lastSurface, reverb: revOn, rate: ctx ? ctx.sampleRate : 0 };
}

// peak level of what the master bus is actually putting out, measured off the live graph. This is
// how a screenshot-free check can tell a silent build from a sounding one.
export async function level(ms = 240) {
  if (!ctx) return 0;
  const an = ctx.createAnalyser();
  an.fftSize = 2048;
  master.connect(an);
  const buf = new Float32Array(an.fftSize);
  let peak = 0;
  const end = performance.now() + ms;
  while (performance.now() < end) {
    await new Promise((r) => setTimeout(r, 12));
    an.getFloatTimeDomainData(buf);
    for (let i = 0; i < buf.length; i++) {
      const v = Math.abs(buf[i]);
      if (v > peak) peak = v;
    }
  }
  master.disconnect(an);
  return peak;
}
