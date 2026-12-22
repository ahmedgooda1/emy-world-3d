import * as THREE from 'three';

const texCache = new Map();
const AR = 'Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';

function canvasTex(canvas, repeat) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

export function signTexture(text, opts = {}) {
  const { w = 512, h = 160, bg = '#FFF6E2', fg = '#2B1B3A', border = '#E2B25F' } = opts;
  const key = `s|${text}|${w}|${h}|${bg}|${fg}|${border}`;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  const lw = Math.max(6, h * 0.055);
  g.strokeStyle = border;
  g.lineWidth = lw;
  g.strokeRect(lw / 2, lw / 2, w - lw, h - lw);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.direction = 'rtl';
  let size = Math.floor(h * 0.52);
  g.font = `700 ${size}px ${AR}`;
  while (g.measureText(text).width > w * 0.86 && size > 14) {
    size -= 2;
    g.font = `700 ${size}px ${AR}`;
  }
  g.fillText(text, w / 2, h / 2 + h * 0.04);
  const t = canvasTex(c);
  texCache.set(key, t);
  return t;
}

export function windowTexture() {
  const key = 'win';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#E7D3B0';
  g.fillRect(0, 0, 64, 64);
  const grad = g.createLinearGradient(0, 0, 0, 44);
  grad.addColorStop(0, '#4A3A55');
  grad.addColorStop(1, '#2B1B3A');
  g.fillStyle = grad;
  g.fillRect(10, 10, 44, 30);
  g.fillStyle = 'rgba(255,217,138,0.55)';
  g.fillRect(12, 12, 18, 12);
  g.strokeStyle = '#C9A882';
  g.lineWidth = 4;
  g.strokeRect(10, 10, 44, 30);
  g.fillStyle = '#D9C4A0';
  g.fillRect(0, 52, 64, 12);
  const t = canvasTex(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  texCache.set(key, t);
  return t;
}

export function sandTexture() {
  const key = 'sand';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#E7D2A8';
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 128, y = Math.random() * 128;
    g.fillStyle = Math.random() > 0.5 ? 'rgba(196,166,116,0.35)' : 'rgba(255,246,226,0.35)';
    g.fillRect(x, y, 2, 2);
  }
  const t = canvasTex(c, [40, 40]);
  texCache.set(key, t);
  return t;
}

export function stoneTexture() {
  const key = 'stone';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#D8C6A4';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(150,126,94,0.5)';
  g.lineWidth = 2;
  for (let y = 0; y <= 128; y += 32) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(128, y); g.stroke();
    const off = (y / 32) % 2 ? 32 : 0;
    for (let x = off; x <= 128; x += 64) {
      g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke();
    }
  }
  const t = canvasTex(c, [1, 1]);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  texCache.set(key, t);
  return t;
}

// Paving slabs for the plazas and courtyards: the shared stone tile is deliberately faint so
// it never fights a painted facade, but at play distance a plaza needs joints you can see and
// slabs that are not all the same colour. Each slab gets its own tone and a dark joint.
export function pavingTexture() {
  const key = 'paving';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  const TONES = ['#d9c8a6', '#d3c09c', '#dfcfae', '#cdb995', '#d6c3a1', '#e2d3b3'];
  let seed = 20261222;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  g.fillStyle = '#8d7a5c';
  g.fillRect(0, 0, 256, 256);
  const S = 64;
  for (let r = 0; r < 4; r++) {
    for (let cix = 0; cix < 4; cix++) {
      const off = r % 2 ? S / 2 : 0;
      const x = cix * S + off;
      g.fillStyle = TONES[Math.floor(rnd() * TONES.length)];
      g.fillRect(x + 2, r * S + 2, S - 4, S - 4);
      if (x + S > 256) g.fillRect(x - 256 + 2, r * S + 2, S - 4, S - 4);
      // a little grain, so a slab is not a flat rectangle of colour
      for (let k = 0; k < 26; k++) {
        g.fillStyle = rnd() > 0.5 ? 'rgba(120,100,74,0.10)' : 'rgba(255,246,228,0.12)';
        g.fillRect(x + 3 + rnd() * (S - 8), r * S + 3 + rnd() * (S - 8), 1 + rnd() * 3, 1 + rnd() * 3);
      }
    }
  }
  const t = canvasTex(c, [1, 1]);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  texCache.set(key, t);
  return t;
}

export function textCardTexture(title, lines, opts = {}) {
  const { w = 1024, h = 512, bg = '#FFF6E2', fg = '#2B1B3A' } = opts;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.direction = 'rtl';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = fg;
  g.font = `700 ${Math.floor(h * 0.14)}px ${AR}`;
  g.fillText(title, w / 2, h * 0.3);
  g.fillStyle = '#D65C80';
  g.fillRect(w * 0.32, h * 0.42, w * 0.36, 6);
  g.fillStyle = fg;
  g.font = `400 ${Math.floor(h * 0.075)}px ${AR}`;
  lines.forEach((line, i) => {
    g.fillText(line, w / 2, h * (0.56 + i * 0.13));
  });
  return canvasTex(c);
}

// A whole side-wall window painted into one texture: sky-reflecting glass, a frame,
// optional shutters or a mashrabiya screen, and weather staining under the sill.
// One plane per window keeps a phone-friendly triangle count while reading far better
// than a flat dark rectangle.
export function sideWindowTexture(variant = 'plain') {
  const key = `sidewin-${variant}`;
  if (texCache.has(key)) return texCache.get(key);
  const W = 128;
  const H = 192;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');

  // wall plaster around the opening
  g.fillStyle = '#E3CFAC';
  g.fillRect(0, 0, W, H);

  const gx = 26, gy = 18, gw = 76, gh = 132;

  // reveal: a dark inner edge so the opening has depth
  g.fillStyle = '#8d7654';
  g.fillRect(gx - 5, gy - 5, gw + 10, gh + 10);

  // glass: dusty blue-violet at the top fading to warm sand low down
  const grad = g.createLinearGradient(0, gy, 0, gy + gh);
  grad.addColorStop(0, '#6f6194');
  grad.addColorStop(0.45, '#8a7a9c');
  grad.addColorStop(1, '#b9906f');
  g.fillStyle = grad;
  g.fillRect(gx, gy, gw, gh);

  // a soft diagonal sheen, like sky reflected off the pane
  g.save();
  g.globalAlpha = 0.18;
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.moveTo(gx, gy + gh * 0.55);
  g.lineTo(gx + gw, gy + gh * 0.12);
  g.lineTo(gx + gw, gy + gh * 0.3);
  g.lineTo(gx, gy + gh * 0.78);
  g.closePath();
  g.fill();
  g.restore();

  // frame and mullions
  g.strokeStyle = '#8a6b4a';
  g.lineWidth = 6;
  g.strokeRect(gx, gy, gw, gh);
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(gx + gw / 2, gy);
  g.lineTo(gx + gw / 2, gy + gh);
  g.moveTo(gx, gy + gh * 0.42);
  g.lineTo(gx + gw, gy + gh * 0.42);
  g.stroke();

  if (variant === 'shutters') {
    // two open shutters, painted beside the opening
    for (const x0 of [4, W - 22]) {
      g.fillStyle = '#6b4630';
      g.fillRect(x0, gy - 2, 18, gh + 4);
      g.fillStyle = '#57381f';
      for (let i = 0; i < 9; i += 1) {
        g.fillRect(x0 + 3, gy + 6 + i * (gh / 9), 12, 4);
      }
    }
  } else if (variant === 'mashrabiya') {
    // turned-wood lattice over the lower panes
    g.save();
    g.beginPath();
    g.rect(gx, gy + gh * 0.42, gw, gh * 0.58);
    g.clip();
    g.strokeStyle = '#4a2f1f';
    g.lineWidth = 3;
    for (let i = -6; i < 12; i += 1) {
      g.beginPath();
      g.moveTo(gx + i * 12, gy + gh * 0.42);
      g.lineTo(gx + i * 12 + 60, gy + gh);
      g.stroke();
      g.beginPath();
      g.moveTo(gx + i * 12, gy + gh);
      g.lineTo(gx + i * 12 + 60, gy + gh * 0.42);
      g.stroke();
    }
    g.restore();
  }

  // weathering: staining running down from the sill, plus a shadow line under it
  g.save();
  g.globalAlpha = 0.22;
  g.fillStyle = '#6b5540';
  for (let i = 0; i < 7; i += 1) {
    const x = gx + 4 + i * 11;
    const len = 12 + ((i * 7) % 20);
    g.fillRect(x, gy + gh + 6, 3 + (i % 3), len);
  }
  g.restore();
  g.save();
  g.globalAlpha = 0.35;
  g.fillStyle = '#4a3524';
  g.fillRect(gx - 6, gy + gh + 2, gw + 12, 5);
  g.restore();

  const t = canvasTex(c);
  texCache.set(key, t);
  return t;
}

// Cairo plaster: warm sand and ochre, mottled rather than blocked, with patchy
// staining and a few repaired patches. No repeating brick grid.
export function plasterTexture() {
  const key = 'plaster';
  if (texCache.has(key)) return texCache.get(key);
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const g = c.getContext('2d');
  const base = g.createLinearGradient(0, 0, 0, S);
  base.addColorStop(0, '#dcc49a');
  base.addColorStop(0.5, '#d3b98d');
  base.addColorStop(1, '#c9ad82');
  g.fillStyle = base;
  g.fillRect(0, 0, S, S);

  // large soft blotches, so the wall varies at a scale bigger than the texture
  for (let i = 0; i < 90; i += 1) {
    const x = Math.random() * S;
    const y = Math.random() * S;
    const r = 24 + Math.random() * 90;
    const light = Math.random() > 0.5;
    const rad = g.createRadialGradient(x, y, 0, x, y, r);
    rad.addColorStop(0, light ? 'rgba(238,222,190,0.30)' : 'rgba(160,132,96,0.24)');
    rad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rad;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }

  // staining running down the wall
  for (let i = 0; i < 26; i += 1) {
    const x = Math.random() * S;
    const w = 3 + Math.random() * 14;
    const h = 40 + Math.random() * 200;
    const y = Math.random() * (S - h);
    const st = g.createLinearGradient(0, y, 0, y + h);
    st.addColorStop(0, 'rgba(120,95,66,0.20)');
    st.addColorStop(1, 'rgba(120,95,66,0)');
    g.fillStyle = st;
    g.fillRect(x, y, w, h);
  }

  // a few repaired patches, slightly off in tone
  for (let i = 0; i < 6; i += 1) {
    const x = Math.random() * (S - 120);
    const y = Math.random() * (S - 90);
    const w = 40 + Math.random() * 90;
    const h = 30 + Math.random() * 70;
    g.fillStyle = Math.random() > 0.5 ? 'rgba(226,206,172,0.55)' : 'rgba(188,160,120,0.45)';
    g.fillRect(x, y, w, h);
    g.strokeStyle = 'rgba(150,124,88,0.35)';
    g.lineWidth = 1.5;
    g.strokeRect(x, y, w, h);
  }

  const t = canvasTex(c, [1, 1]);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  texCache.set(key, t);
  return t;
}
