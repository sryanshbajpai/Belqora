/* Temporary headless smoke runner (jsdom). Not part of the shipped app. */
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
});

const { window } = dom;

// ---- polyfills the app relies on -----------------------------------------
window.matchMedia = (q) => ({
  matches: false,
  media: q,
  onchange: null,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent() {
    return false;
  },
});

class IO {
  constructor(cb) {
    this.cb = cb;
  }
  observe(target) {
    this.cb([{ target, isIntersecting: true, intersectionRatio: 1 }], this);
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
window.IntersectionObserver = IO;
window.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
if (!window.requestAnimationFrame) {
  window.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 16);
  window.cancelAnimationFrame = (id) => clearTimeout(id);
}
window.scrollTo = () => {};
window.HTMLCanvasElement.prototype.getContext = () => null;

globalThis.window = window;
globalThis.document = window.document;
Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
globalThis.HTMLElement = window.HTMLElement;
globalThis.Element = window.Element;
globalThis.Node = window.Node;
globalThis.SVGElement = window.SVGElement;
globalThis.getComputedStyle = window.getComputedStyle.bind(window);
globalThis.requestAnimationFrame = window.requestAnimationFrame.bind(window);
globalThis.cancelAnimationFrame = window.cancelAnimationFrame.bind(window);
globalThis.IntersectionObserver = IO;
globalThis.ResizeObserver = window.ResizeObserver;
globalThis.matchMedia = window.matchMedia;
globalThis.self = window;

const { runSmoke } = await import('./bundle-smoke.mjs');

const results = runSmoke(document.body);

let failures = 0;
for (const r of results) {
  const real = r.errors.filter(
    (e) => !/not implemented|ResizeObserver|IntersectionObserver|WebGL|THREE|WebGL context/i.test(e)
  );
  if (real.length) {
    failures++;
    console.log(`\n✗ ${r.path}`);
    real.slice(0, 4).forEach((e) => console.log('   ', e.slice(0, 400)));
  } else {
    console.log(`✓ ${r.path.padEnd(38)} html:${String(r.html).padStart(6)}  text:${String(r.text).padStart(6)}  cards:${r.cards}  "${r.h1}"`);
  }
}
console.log(`\n${results.length - failures}/${results.length} routes rendered cleanly`);
process.exit(failures ? 1 : 0);
