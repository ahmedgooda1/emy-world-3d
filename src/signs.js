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
