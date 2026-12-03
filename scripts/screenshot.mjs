/**
 * Visual QA — renders the site in headless Chromium and captures screenshots.
 *
 *   npm run shots              # every route in the script's default list
 *   npm run shots -- /about    # specific routes
 *
 * Chromium comes from @sparticuz/chromium (no system install needed). That
 * package ships the browser together with an Amazon Linux layer holding the
 * NSS shared libraries; on non-Amazon hosts we unpack that layer and point
 * LD_LIBRARY_PATH at it so the browser can start.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import { spawn, execFileSync } from 'node:child_process';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const OUT = path.resolve(process.env.SHOT_DIR || 'screenshots');
fs.mkdirSync(OUT, { recursive: true });

const base = process.env.BASE_URL || 'http://localhost:4173';
const routes = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ['/', '/about', '/vision', '/ecosystem', '/industries', '/products', '/portals', '/connected-ecosystem', '/ai-innovation', '/blog', '/careers', '/contact'];

/* ------------------------------------------------------------- libraries */
function resolveLibs() {
  const home = process.env.HOME || '/home/user';
  const target = path.join(home, '.cache', 'belqora', 'chromium-libs');
  const marker = path.join(target, '.ok');
  if (fs.existsSync(marker)) return target;

  const pkgRoot = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'node_modules', '@sparticuz', 'chromium', 'bin');
  const layer = fs.existsSync(path.join(pkgRoot, 'al2023.tar.br')) ? path.join(pkgRoot, 'al2023.tar.br') : null;
  if (!layer) return '';

  fs.mkdirSync(target, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'belqora-layer-'));
  const tar = path.join(tmp, 'layer.tar');
  fs.writeFileSync(tar, zlib.brotliDecompressSync(fs.readFileSync(layer)));
  execFileSync('tar', ['-xf', tar, '-C', tmp]);
  for (const f of fs.readdirSync(path.join(tmp, 'lib'))) {
    fs.copyFileSync(path.join(tmp, 'lib', f), path.join(target, f));
  }
  fs.writeFileSync(marker, 'ok');
  fs.rmSync(tmp, { recursive: true, force: true });
  return target;
}

/* --------------------------------------------------------------- browser */
const LIBS = resolveLibs();
const PORT = Number(process.env.CHROME_PORT || 9333);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'belqora-chrome-'));
const executablePath = await chromium.executablePath();

const chrome = spawn(
  executablePath,
  [
    '--headless=new',
    '--no-sandbox',
    '--no-zygote',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--use-gl=swiftshader',
    '--enable-unsafe-swiftshader',
    '--hide-scrollbars',
    `--user-data-dir=${profile}`,
    `--remote-debugging-port=${PORT}`,
    'about:blank',
  ],
  { env: { ...process.env, LD_LIBRARY_PATH: [LIBS, process.env.LD_LIBRARY_PATH || ''].filter(Boolean).join(':') } },
);
chrome.stderr.on('data', () => {});

let wsUrl = null;
for (let i = 0; i < 60 && !wsUrl; i += 1) {
  await new Promise((r) => setTimeout(r, 500));
  try {
    const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
    const json = await res.json();
    if (json.webSocketDebuggerUrl) wsUrl = json.webSocketDebuggerUrl;
  } catch {
    /* not up yet */
  }
}
if (!wsUrl) {
  chrome.kill();
  throw new Error('Chromium did not expose a DevTools endpoint');
}

const browser = await puppeteer.connect({ browserWSEndpoint: wsUrl, protocolTimeout: 120000 });

/* --------------------------------------------------------------- capture */
const errors = [];

for (const route of routes) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`${route} console: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`${route} pageerror: ${e.message}`));

  await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 4000));

  const name = route === '/' ? 'home' : route.replace(/^\//, '').replace(/\//g, '-');
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  console.log(`captured ${route} -> screenshots/${name}.png`);

  if (route === '/') {
    // hover the nav mark so the particle reaction is captured
    const mark = await page.$('.particlelogo__canvas');
    if (mark) {
      const box = await mark.boundingBox();
      await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
      await new Promise((r) => setTimeout(r, 250));
      await page.mouse.move(box.x + box.width * 0.42, box.y + box.height * 0.6, { steps: 6 });
      await new Promise((r) => setTimeout(r, 350));
      await mark.screenshot({ path: path.join(OUT, 'nav-logo-hover.png') });
    }
    const el = await page.$('.logo');
    if (el) {
      await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
      await new Promise((r) => setTimeout(r, 1200));
      await el.screenshot({ path: path.join(OUT, 'nav-logo.png') });
      await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
      await new Promise((r) => setTimeout(r, 800));
    }
    const hero = await page.$('.hero');
    if (hero) await hero.screenshot({ path: path.join(OUT, 'hero.png') });
  }
  await page.close();
}

await browser.disconnect();
chrome.kill();

if (errors.length) {
  console.log('\nBrowser errors:');
  errors.forEach((e) => console.log('  ✗', e));
  process.exit(1);
}
console.log('\nno browser errors');
