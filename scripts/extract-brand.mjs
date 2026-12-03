/**
 * Brand asset extraction
 * ---------------------------------------------------------------------------
 * Reads the supplied Belqora brand artwork and produces:
 *   public/images/brand/mark.png        — the mark alone, transparent background
 *   public/images/brand/mark@2x.png     — 2x variant
 *   public/images/brand/favicon.png     — 64px square mark for the browser tab
 *
 * The mark is detected automatically (violet pixels inside a window that
 * excludes the decorative background arcs), then the deep-navy page background
 * is keyed out to produce clean alpha.
 *
 * Run: node scripts/extract-brand.mjs
 */
import { JSDOM } from 'jsdom';
import jimp from 'jimp';

const dom = new JSDOM('<!doctype html><html><body></body></html>');
globalThis.document = dom.window.document;
globalThis.Image = dom.window.Image;

const SRC = 'public/images/brand/belqora-brand-source.jpg';
const OUT = 'public/images/brand';

const image = await jimp.read(SRC);
const { width: W, height: H } = image.bitmap;

/* ------------------------------------------------------------------ detect */
const WIN = { x0: 0.10, y0: 0.28, x1: 0.40, y1: 0.66 }; // excludes the decorative arcs

let minX = Infinity;
let minY = Infinity;
let maxX = -Infinity;
let maxY = -Infinity;
let violetCount = 0;

image.scan(
  Math.floor(WIN.x0 * W),
  Math.floor(WIN.y0 * H),
  Math.ceil((WIN.x1 - WIN.x0) * W),
  Math.ceil((WIN.y1 - WIN.y0) * H),
  function (x, y, idx) {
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
  }
);

console.log(`source ${W}x${H} · violet px in window: ${violetCount}`);
if (!violetCount) throw new Error('no violet pixels found — adjust the detection window');

const pad = 6;
const sx = Math.max(0, minX - pad);
const sy = Math.max(0, minY - pad);
const sw = Math.min(W - sx, maxX - minX + 1 + pad * 2);
const sh = Math.min(H - sy, maxY - minY + 1 + pad * 2);
console.log(`mark bbox: x ${sx}..${sx + sw}  y ${sy}..${sy + sh}  (${sw}x${sh})`);

/* ------------------------------------------------------------------ key out */
const BG = { r: 0x0d, g: 0x0a, b: 0x2e }; // deep navy page background

function keyOut(img) {
  img.scan(0, 0, img.bitmap.width, img.bitmap.height, function (x, y, idx) {
    const r = this.bitmap.data[idx];
    const g = this.bitmap.data[idx + 1];
    const b = this.bitmap.data[idx + 2];
    const a = this.bitmap.data[idx + 3];
    if (a === 0) return;
    // distance from the navy background, normalised
    const d =
      Math.abs(r - BG.r) + Math.abs(g - BG.g) + Math.abs(b - BG.b);
    // dark and close to navy -> background
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (lum < 95 && d < 120) {
      this.bitmap.data[idx + 3] = 0;
      return;
    }
    // feather the edge: partially transparent navy pixels ramp their alpha
    if (lum < 150) {
      const t = (lum - 95) / 55;
      this.bitmap.data[idx + 3] = Math.round(a * Math.min(1, Math.max(0, t)));
    }
  });
  return img;
}

const mark = keyOut(image.clone().crop(sx, sy, sw, sh));

// square canvas with the mark centred, for favicon + square uses
const side = Math.max(sw, sh);
const square = new jimp(side, side, 0x00000000);
const sq = keyOut(image.clone().crop(sx, sy, sw, sh));
square.composite(sq, Math.round((side - sw) / 2), Math.round((side - sh) / 2));

await mark.writeAsync(`${OUT}/mark.png`);
await mark.clone().resize(512, jimp.AUTO).writeAsync(`${OUT}/mark@2x.png`);
await square.resize(128, 128).writeAsync(`${OUT}/favicon.png`);
await square.resize(180, 180).writeAsync(`${OUT}/apple-touch-icon.png`);
await square.resize(512, 512).writeAsync(`${OUT}/mark-square.png`);

console.log(`wrote ${OUT}/mark.png (${mark.bitmap.width}x${mark.bitmap.height})`);
console.log(`wrote ${OUT}/favicon.png (64x64)`);
