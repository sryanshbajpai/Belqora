/**
 * BELQORA BRAND PARTICLES
 * ---------------------------------------------------------------------------
 * Samples the Belqora brand mark (public/images/brand/mark.png) into a list of
 * coloured particle targets. Both the 2D site logo and the 3D mark in the WebGL
 * scene are built from this single source of truth, so the particle mark is
 * pixel-faithful to the supplied brand artwork.
 */

const MARK_URL = '/images/brand/mark.png';

let cache = null;

export function loadBrandParticles(url = MARK_URL) {
  if (cache) return cache;

  cache = new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || typeof Image === 'undefined') {
      reject(new Error('no DOM available'));
      return;
    }
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      try {
        resolve(sample(img));
      } catch (e) {
        reject(e);
      }
    };
    img.onerror = () => reject(new Error(`could not load ${url}`));
    img.src = url;
  });

  return cache;
}

function sample(img) {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const { data } = ctx.getImageData(0, 0, w, h);

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const opaque = [];

  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const i = (y * w + x) * 4;
      const a = data[i + 3];
      if (a < 110) continue;
      opaque.push({ x, y, r: data[i], g: data[i + 1], b: data[i + 2], a });
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }

  if (!opaque.length) throw new Error('brand mark produced no particles');

  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;

  const points = opaque.map((p) => ({
    // normalised inside the mark's bounding box (v grows downward)
    u: (p.x - minX) / bw,
    v: (p.y - minY) / bh,
    // original pixel coordinates — used so subsampling follows the real
    // raster grid and keeps the silhouette's edges intact
    px: p.x,
    py: p.y,
    r: p.r / 255,
    g: p.g / 255,
    b: p.b / 255,
    a: p.a / 255,
  }));

  return { points, aspect: bw / bh, width: bw, height: bh, minX, minY };
}

/**
 * Subsample the full point cloud down to an approximate target count.
 *
 * The cloud is grouped into a grid of cells laid over the mark's bounding
 * box and each occupied cell contributes exactly one particle, chosen from
 * that cell's ink centroid. Unlike a stride lattice this cannot erode the
 * silhouette — every cell that holds ink keeps a particle, so the mark's
 * outer edges survive at any density, from the 320-particle transition flash
 * up to the 4,200-particle mark in the 3D scene.
 */
export function subsample(points, target, origin = { minX: 0, minY: 0, width: 1, height: 1 }) {
  if (!target || points.length <= target) return points;

  const bw = Math.max(1, origin.width || 1);
  const bh = Math.max(1, origin.height || 1);
  const minX = origin.minX ?? 0;
  const minY = origin.minY ?? 0;

  const pick = (cellSize) => {
    const cols = Math.max(1, Math.ceil(bw / cellSize));
    const rows = Math.max(1, Math.ceil(bh / cellSize));
    const cells = new Map();

    for (let i = 0; i < points.length; i += 1) {
      const p = points[i];
      const cx = Math.min(cols - 1, Math.max(0, Math.floor((p.px - minX) / cellSize)));
      const cy = Math.min(rows - 1, Math.max(0, Math.floor((p.py - minY) / cellSize)));
      const key = cy * cols + cx;
      let cell = cells.get(key);
      if (!cell) {
        cell = { members: [], sx: 0, sy: 0 };
        cells.set(key, cell);
      }
      cell.members.push(p);
      cell.sx += p.u;
      cell.sy += p.v;
    }

    const out = [];
    cells.forEach((cell) => {
      const cu = cell.sx / cell.members.length;
      const cv = cell.sy / cell.members.length;
      let best = cell.members[0];
      let bestD = Infinity;
      for (let i = 0; i < cell.members.length; i += 1) {
        const p = cell.members[i];
        const d = (p.u - cu) ** 2 + (p.v - cv) ** 2;
        if (d < bestD) {
          bestD = d;
          best = p;
        }
      }
      out.push(best);
    });
    return out;
  };

  // solve for the cell size that yields roughly `target` particles
  let cellSize = Math.sqrt((bw * bh) / target);
  let picked = pick(cellSize);
  for (let i = 0; i < 8 && picked.length !== target; i += 1) {
    const ratio = Math.sqrt(picked.length / target);
    cellSize = Math.max(1, cellSize * ratio);
    picked = pick(cellSize);
  }

  return picked;
}

/** Push a sampled colour toward white — keeps the mark legible over the sky. */
export function lift(r, g, b, amount = 0.22) {
  return [
    Math.min(1, r + (1 - r) * amount),
    Math.min(1, g + (1 - g) * amount),
    Math.min(1, b + (1 - b) * amount),
  ];
}

export function cssColor(r, g, b, a = 1) {
  const to = (v) => Math.round(Math.min(1, Math.max(0, v)) * 255);
  return `rgba(${to(r)},${to(g)},${to(b)},${a})`;
}
