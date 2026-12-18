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
