/**
 * Brand asset extraction
 * ---------------------------------------------------------------------------
 * Reads the supplied Belqora brand artwork and produces:
 *   public/images/brand/mark.png        — the mark alone, transparent background
 *   public/images/brand/mark@2x.png     — 2x variant
 *   public/images/brand/mark-square.png — square canvas, mark centred
 *   public/images/brand/favicon.png     — 64px square mark for the browser tab
 *   public/images/brand/apple-touch-icon.png — 180px square mark
 *
 * The mark is detected automatically inside a window that excludes the
 * decorative background arcs. The deep-navy page background is then removed
 * with an *unmixing* model rather than a brightness threshold:
 *
 *   - a bilinear background model is fitted from the navy pixels,
 *   - every pixel's coverage is solved from its blue channel
 *     (the mark is a violet whose blue stays ~251 while the navy sits ~45),
 *   - the mark's true colour is recovered from the composite.
 *
 * That keeps the mark's dark violet accents (the small squares) and its soft
 * anti-aliased edges, which a brightness threshold would have destroyed.
 *
 * Run: node scripts/extract-brand.mjs
 */
import jimp from 'jimp';

const SRC = 'public/images/brand/belqora-brand-source.jpg';
const OUT = 'public/images/brand';

/* ------------------------------------------------------------------ source */
const image = await jimp.read(SRC);
const { width: W, height: H } = image.bitmap;

/* ------------------------------------------------------------------ detect */
/* The window excludes the decorative violet arcs in the corners and keeps the
   logo lockup (swoosh + squares) plus a margin of background. */
const WIN = { x0: 0.08, y0: 0.26, x1: 0.42, y1: 0.68 };

const wx0 = Math.floor(WIN.x0 * W);
const wy0 = Math.floor(WIN.y0 * H);
const ww = Math.ceil((WIN.x1 - WIN.x0) * W);
const wh = Math.ceil((WIN.y1 - WIN.y0) * H);

let minX = Infinity;
let minY = Infinity;
let maxX = -Infinity;
let maxY = -Infinity;
let violetCount = 0;

image.scan(wx0, wy0, ww, wh, function (x, y, idx) {
  const r = this.bitmap.data[idx];
  const g = this.bitmap.data[idx + 1];
  const b = this.bitmap.data[idx + 2];
  const isViolet = b > 95 && b - r > 35 && b - g > 25;
  if (!isViolet) return;
  violetCount++;
  if (x < minX) minX = x;
  if (y < minY) minY = y;
  if (x > maxX) maxX = x;
  if (y > maxY) maxY = y;
});

console.log(`source ${W}x${H} · violet px in window: ${violetCount}`);
if (!violetCount) throw new Error('no violet pixels found — adjust the detection window');

const pad = 8;
const sx = Math.max(0, minX - pad);
const sy = Math.max(0, minY - pad);
const sw = Math.min(W - sx, maxX - minX + 1 + pad * 2);
const sh = Math.min(H - sy, maxY - minY + 1 + pad * 2);
console.log(`detected region: x ${sx}..${sx + sw}  y ${sy}..${sy + sh}  (${sw}x${sh})`);

/* --------------------------------------------------------- background model */
/* Sample the navy background around the mark and fit a bilinear surface to
   each channel so the background can be subtracted per pixel. */
const crop = image.clone().crop(sx, sy, sw, sh);
const cw = crop.bitmap.width;
const ch = crop.bitmap.height;
const cd = crop.bitmap.data;

const bgSamples = [];
for (let y = 0; y < ch; y += 1) {
  for (let x = 0; x < cw; x += 1) {
    const i = (y * cw + x) * 4;
    const r = cd[i];
    const g = cd[i + 1];
    const b = cd[i + 2];
    // navy: very dark, and blue-dominant but not violet-dominant
    if (r < 26 && g < 26 && b < 120) bgSamples.push([x, y, r, g, b]);
  }
}
if (bgSamples.length < 200) throw new Error('not enough background pixels to model');

/** Least-squares fit of `a + b*x + c*y + d*x*y` to a channel. */
function fitBilinear(samples, channel) {
  // normal equations for the 4-term basis
  let a11 = 0, a12 = 0, a13 = 0, a14 = 0;
  let a22 = 0, a23 = 0, a24 = 0;
  let a33 = 0, a34 = 0;
  let a44 = 0;
  let b1 = 0, b2 = 0, b3 = 0, b4 = 0;

  for (const s of samples) {
    const [x, y] = s;
    const v = s[2 + channel];
    const xn = x / cw;
    const yn = y / ch;
    const p = [1, xn, yn, xn * yn];
    a11 += p[0] * p[0]; a12 += p[0] * p[1]; a13 += p[0] * p[2]; a14 += p[0] * p[3];
    a22 += p[1] * p[1]; a23 += p[1] * p[2]; a24 += p[1] * p[3];
    a33 += p[2] * p[2]; a34 += p[2] * p[3];
    a44 += p[3] * p[3];
    b1 += p[0] * v; b2 += p[1] * v; b3 += p[2] * v; b4 += p[3] * v;
  }

  // Gaussian elimination on the 4x4 system
  const m = [
    [a11, a12, a13, a14, b1],
    [a12, a22, a23, a24, b2],
    [a13, a23, a33, a34, b3],
    [a14, a24, a34, a44, b4],
  ];
  for (let col = 0; col < 4; col += 1) {
    let piv = col;
    for (let r = col + 1; r < 4; r += 1) if (Math.abs(m[r][col]) > Math.abs(m[piv][col])) piv = r;
    [m[col], m[piv]] = [m[piv], m[col]];
    const d = m[col][col] || 1e-9;
    for (let r = 0; r < 4; r += 1) {
      if (r === col) continue;
      const f = m[r][col] / d;
      for (let c = col; c < 5; c += 1) m[r][c] -= f * m[col][c];
    }
  }
  return m.map((row, i) => row[4] / (row[i] || 1e-9));
}

const coef = [0, 1, 2].map((ch2) => fitBilinear(bgSamples, ch2));

function bgAt(x, y) {
  const xn = x / cw;
  const yn = y / ch;
  return coef.map(([a, b, c, d]) => a + b * xn + c * yn + d * xn * yn);
}

/* ------------------------------------------------------------------- solve */
/* The mark is a violet whose blue channel sits at ~251 while the navy
   background sits at ~45. Solving the blue channel for coverage gives a clean
   matte that keeps dark violet accents and anti-aliased edges. */
const FG_BLUE = 251;

function extract(img) {
  const w = img.bitmap.width;
  const h = img.bitmap.height;
  const d = img.bitmap.data;
  const bg = [];
  for (let y = 0; y < h; y += 1) {
    bg[y] = [];
    for (let x = 0; x < w; x += 1) bg[y][x] = bgAt(x, y);
  }

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const i = (y * w + x) * 4;
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];
      const back = bg[y][x];

      let alpha = (b - back[2]) / (FG_BLUE - back[2]);
      alpha = Math.min(1, Math.max(0, alpha));

      // a violet pixel is also clearly separated from the navy by hue;
      // use it to veto stray bright navy pixels (e.g. the corner arcs)
      const violetness = b - Math.max(r, g);
      if (violetness < 26) alpha = 0;

      if (alpha <= 0.004) {
        d[i + 3] = 0;
        continue;
      }

      // recover the mark's true colour from the composite
      const fr = (r - (1 - alpha) * back[0]) / alpha;
      const fg = (g - (1 - alpha) * back[1]) / alpha;
      const fb = (b - (1 - alpha) * back[2]) / alpha;

      d[i] = Math.round(Math.min(255, Math.max(0, fr)));
      d[i + 1] = Math.round(Math.min(255, Math.max(0, fg)));
      d[i + 2] = Math.round(Math.min(255, Math.max(0, fb)));
      d[i + 3] = Math.round(alpha * 255);

      if (alpha > 0.5) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  return { minX, minY, maxX, maxY };
}

const trimmed = crop.clone();
const box = extract(trimmed);
if (box.minX === Infinity) throw new Error('extraction produced no mark');

const trimPad = 2;
const tx = Math.max(0, box.minX - trimPad);
const ty = Math.max(0, box.minY - trimPad);
const tw = Math.min(cw - tx, box.maxX - box.minX + 1 + trimPad * 2);
const th = Math.min(ch - ty, box.maxY - box.minY + 1 + trimPad * 2);
console.log(`mark bbox: x ${tx}..${tx + tw}  y ${ty}..${ty + th}  (${tw}x${th})`);

const mark = trimmed.crop(tx, ty, tw, th);

// square canvas with the mark centred, for favicon + square uses
const side = Math.max(mark.bitmap.width, mark.bitmap.height);
const square = new jimp(side, side, 0x00000000);
square.composite(
  mark.clone(),
  Math.round((side - mark.bitmap.width) / 2),
  Math.round((side - mark.bitmap.height) / 2),
);

await mark.writeAsync(`${OUT}/mark.png`);
await mark.clone().resize(512, jimp.AUTO).writeAsync(`${OUT}/mark@2x.png`);
await square.clone().resize(128, 128).writeAsync(`${OUT}/favicon.png`);
await square.clone().resize(180, 180).writeAsync(`${OUT}/apple-touch-icon.png`);
await square.clone().resize(512, 512).writeAsync(`${OUT}/mark-square.png`);

console.log(`wrote ${OUT}/mark.png (${mark.bitmap.width}x${mark.bitmap.height})`);
console.log(`wrote ${OUT}/favicon.png (128x128)`);
console.log(`wrote ${OUT}/apple-touch-icon.png (180x180)`);
console.log(`wrote ${OUT}/mark-square.png (512x512)`);
