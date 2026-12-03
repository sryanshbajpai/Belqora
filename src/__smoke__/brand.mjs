/* Temporary brand-asset verification (node + jimp). Not part of the shipped app. */
import jimp from 'jimp';
import { subsample, lift } from '../three/brandParticles.js';

const img = await jimp.read('public/images/brand/mark.png');
const { width: W, height: H } = img.bitmap;

const opaque = [];
let minX = Infinity;
let minY = Infinity;
let maxX = -Infinity;
let maxY = -Infinity;

img.scan(0, 0, W, H, function (x, y, idx) {
  if (this.bitmap.data[idx + 3] < 110) return;
  opaque.push({
    x,
    y,
    r: this.bitmap.data[idx] / 255,
    g: this.bitmap.data[idx + 1] / 255,
    b: this.bitmap.data[idx + 2] / 255,
    a: this.bitmap.data[idx + 3] / 255,
  });
  if (x < minX) minX = x;
  if (y < minY) minY = y;
  if (x > maxX) maxX = x;
  if (y > maxY) maxY = y;
});

const bw = maxX - minX + 1;
const bh = maxY - minY + 1;
const aspect = bw / bh;

const points = opaque.map((p) => ({
  u: (p.x - minX) / bw,
  v: (p.y - minY) / bh,
  px: p.x,
  py: p.y,
  r: p.r,
  g: p.g,
  b: p.b,
  a: p.a,
}));

const origin = { minX, minY, width: bw, height: bh };
const results = [];
const check = (label, ok, detail = '') => results.push({ label, ok, detail });

check('mark has opaque pixels', points.length > 5000, `${points.length}`);
check('mark aspect ratio is sane', aspect > 1.2 && aspect < 1.5, aspect.toFixed(4));

for (const [target, label] of [
  [460, 'nav logo'],
  [640, 'footer logo'],
  [320, 'transition logo'],
  [4200, '3D scene mark'],
]) {
  const picked = subsample(points, target, origin);
  const within = picked.every((p) => p.u >= 0 && p.u <= 1 && p.v >= 0 && p.v <= 1);
  const lifted = picked.map((p) => lift(p.r, p.g, p.b, 0.2));
  const colorsValid = lifted.every(([r, g, b]) => r >= 0 && r <= 1 && g >= 0 && g <= 1 && b >= 0 && b <= 1);
  check(`${label}: particle count near target (${target})`, Math.abs(picked.length - target) / target < 0.55, `${picked.length}`);
  check(`${label}: all points inside the mark box`, within);
  check(`${label}: lifted colours in range`, colorsValid);
}

/* the silhouette must survive at every density the site uses — from the
   transition flash up to the 3D mark in the WebGL scene */
for (const target of [120, 320, 460, 640, 1800, 4200]) {
  const cloud = subsample(points, target, origin);
  let lo = 1;
  let hi = 0;
  let vlo = 1;
  let vhi = 0;
  cloud.forEach((p) => {
    lo = Math.min(lo, p.u);
    hi = Math.max(hi, p.u);
    vlo = Math.min(vlo, p.v);
    vhi = Math.max(vhi, p.v);
  });
  check(
    `silhouette holds at ${target} particles`,
    hi - lo > 0.9 && vhi - vlo > 0.9,
    `${(hi - lo).toFixed(3)} x ${(vhi - vlo).toFixed(3)}`
  );
}

// silhouette check: the sampled cloud must still cover the mark's area
const nav = subsample(points, 460, origin);
let uMin = 1;
let uMax = 0;
let vMin = 1;
let vMax = 0;
nav.forEach((p) => {
  uMin = Math.min(uMin, p.u);
  uMax = Math.max(uMax, p.u);
  vMin = Math.min(vMin, p.v);
  vMax = Math.max(vMax, p.v);
});
check('nav logo spans the full mark width', uMax - uMin > 0.95, (uMax - uMin).toFixed(3));
check('nav logo spans the full mark height', vMax - vMin > 0.95, (vMax - vMin).toFixed(3));

let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? '✓' : '✗'} ${r.label}${r.detail ? `  — ${r.detail}` : ''}`);
}
console.log(`\n${results.length - failed}/${results.length} brand checks passed`);
process.exit(failed ? 1 : 0);
