/* Temporary headless smoke harness — renders every Belqora route in jsdom
   and reports any runtime error. Not part of the shipped app. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import Home from '../pages/Home';
import About from '../pages/About';
import Vision from '../pages/Vision';
import Ecosystem from '../pages/Ecosystem';
import Industries from '../pages/Industries';
import Products from '../pages/Products';
import ProductDetail from '../pages/ProductDetail';
import Portals from '../pages/Portals';
import Connected from '../pages/Connected';
import AIInnovation from '../pages/AIInnovation';
import Blog from '../pages/Blog';
import BlogPost from '../pages/BlogPost';
import Careers from '../pages/Careers';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';

const ROUTES = [
  ['/', '/', Home],
  ['/about', '/about', About],
  ['/vision', '/vision', Vision],
  ['/ecosystem', '/ecosystem', Ecosystem],
  ['/industries', '/industries', Industries],
  ['/products', '/products', Products],
  ['/products/oralix', '/products/:slug', ProductDetail],
  ['/products/cartivo-ai-intelligence', '/products/:slug', ProductDetail],
  ['/products/belvo-os', '/products/:slug', ProductDetail],
  ['/portals', '/portals', Portals],
  ['/connected-ecosystem', '/connected-ecosystem', Connected],
  ['/ai-innovation', '/ai-innovation', AIInnovation],
  ['/blog', '/blog', Blog],
  ['/blog/one-ecosystem-every-industry', '/blog/:slug', BlogPost],
  ['/careers', '/careers', Careers],
  ['/contact', '/contact', Contact],
  ['/nope', '/nope', NotFound],
];

export function runSmoke(container) {
  const results = [];
  for (const [path, pattern, Component] of ROUTES) {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const errors = [];
    const origError = console.error;
    console.error = (...args) => {
      errors.push(args.map(String).join(' '));
      origError(...args);
    };
    try {
      const root = createRoot(host);
      flushSync(() => {
        root.render(
          <MemoryRouter initialEntries={[path]}>
            <Routes>
              <Route path={pattern} element={<Component />} />
            </Routes>
          </MemoryRouter>
        );
      });
      const html = host.innerHTML;
      results.push({
        path,
        errors: errors.slice(),
        html: html.length,
        h1: (html.match(/<h1[\s\S]*?<\/h1>/) || [''])[0].replace(/<[^>]+>/g, ' ').trim().slice(0, 60),
        cards: (html.match(/pcard__name/g) || []).length,
        text: html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length,
      });
      flushSync(() => root.unmount());
    } catch (e) {
      results.push({ path, errors: [...errors, `THROW: ${e.stack || e}`], html: 0 });
    } finally {
      console.error = origError;
      host.remove();
    }
  }
  return results;
}
