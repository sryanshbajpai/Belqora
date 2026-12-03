/* Temporary content audit — verifies the site satisfies the Belvo Ventures
   Group development brief. Not part of the shipped app. */
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
});
const { window } = dom;

window.matchMedia = (q) => ({
  matches: false,
  media: q,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => false,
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

const {
  PAGE_LIST,
  React,
  createRoot,
  flushSync,
  MemoryRouter,
  Route,
  Routes,
} = await import('./bundle-pages.mjs');
const { categories, allProducts } = await import('../data/products.js');
const { ecosystemCategories, ecosystemPlatforms } = await import('../data/ecosystem.js');
const { productPortals } = await import('../data/portals.js');
const { brandFlags, brand } = await import('../data/site.js');

/* Re-render each page and keep the HTML so we can audit content coverage. */
const html = {};
{
  for (const [path, pattern, Comp] of PAGE_LIST) {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    flushSync(() => {
      root.render(
        React.createElement(
          MemoryRouter,
          { initialEntries: [path] },
          React.createElement(
            Routes,
            null,
            React.createElement(Route, { path: pattern, element: React.createElement(Comp) })
          )
        )
      );
    });
    html[path] = host.innerHTML;
    flushSync(() => root.unmount());
    host.remove();
  }
}

const text = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const pageText = (p) => text(html[p] || '');

const results = [];
const check = (label, ok, detail = '') => results.push({ label, ok, detail });

/* 1 — the complete catalogue ------------------------------------------------ */
check('101 product entries in the catalogue', allProducts.length === 101, `${allProducts.length}`);
check('12 categories', categories.length === 12, `${categories.length}`);
const aboutText = pageText('/about');
const missingAbout = allProducts.filter((p) => !aboutText.includes(p.name));
check(
  'every product name appears on About',
  missingAbout.length === 0,
  missingAbout.map((p) => p.name).join(', ')
);
const missingCat = categories.filter((c) => !aboutText.includes(c.title));
check(
  'every category title appears on About',
  missingCat.length === 0,
  missingCat.map((c) => c.title).join(', ')
);
const missingDesc = allProducts.filter((p) => !aboutText.includes(p.desc));
check(
  'every product descriptor appears on About',
  missingDesc.length === 0,
  missingDesc.map((p) => `${p.name}:${p.desc}`).join(', ')
);

/* 2 — products page --------------------------------------------------------- */
const productsText = pageText('/products');
check('all 101 product cards rendered', (html['/products'].match(/pcard__name/g) || []).length === 101,
  `${(html['/products'].match(/pcard__name/g) || []).length}`);

/* 3 — portal ecosystem ------------------------------------------------------ */
check('26 product-specific portals', productPortals.length === 26, `${productPortals.length}`);
const portalsText = pageText('/portals');
const missingPortals = productPortals.filter((p) => !portalsText.includes(p.name));
check(
  'every named portal appears on Portals',
  missingPortals.length === 0,
  missingPortals.map((p) => p.name).join(', ')
);
for (const t of [
  'Central Customer Portal',
  'Super Admin Portal',
  'Product Admin Portals',
  'Employee & Internal Management Portal',
  'Business & Enterprise Portals',
]) {
  check(`portal type present: ${t}`, portalsText.includes(t));
}

/* 4 — connected ecosystem --------------------------------------------------- */
check('20 ecosystem categories', ecosystemCategories.length === 20, `${ecosystemCategories.length}`);
check('40 reference platforms', ecosystemPlatforms.length === 40, `${ecosystemPlatforms.length}`);
const connText = pageText('/connected-ecosystem');
const missingPlatforms = ecosystemPlatforms.filter((p) => !connText.includes(p.name));
check(
  'every reference platform appears on Connected',
  missingPlatforms.length === 0,
  missingPlatforms.map((p) => p.name).join(', ')
);
const missingEcoCats = ecosystemCategories.filter((c) => !connText.includes(c.title));
check(
  'every ecosystem category appears on Connected',
  missingEcoCats.length === 0,
  missingEcoCats.map((c) => c.title).join(', ')
);

/* 5 — brand ----------------------------------------------------------------- */
const homeText = pageText('/');
check('official tagline on the homepage', homeText.includes(brand.tagline), brand.tagline);
check('parent organisation named', homeText.includes(brand.parent));
check('brand integrity flags surfaced', pageText('/about').includes('Flagged for your confirmation'));
const missingFlags = brandFlags.filter((f) => !aboutText.includes(f.title));
check('every flag item surfaced on About', missingFlags.length === 0, missingFlags.map((f) => f.title).join(', '));

/* 6 — planned status labelling ---------------------------------------------- */
const statusLabels = (html['/products'].match(/In Development|Planned/g) || []).length;
check('planned / in-development labels present on products', statusLabels > 50, `${statusLabels}`);
check(
  'third-party platforms not presented as Belqora products',
  connText.includes('not') && connText.includes('Belqora-owned products')
);

/* 7 — required pages -------------------------------------------------------- */
for (const p of ['/', '/about', '/vision', '/ecosystem', '/industries', '/products', '/portals',
  '/connected-ecosystem', '/ai-innovation', '/contact', '/blog', '/careers']) {
  check(`page exists: ${p}`, (html[p] || '').length > 3000, `${(html[p] || '').length} chars`);
}

let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? '✓' : '✗'} ${r.label}${r.detail ? `  — ${r.detail}` : ''}`);
}
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
