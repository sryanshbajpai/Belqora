import React from 'react';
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

export const PAGE_LIST = [
  ['/', '/', Home],
  ['/about', '/about', About],
  ['/vision', '/vision', Vision],
  ['/ecosystem', '/ecosystem', Ecosystem],
  ['/industries', '/industries', Industries],
  ['/products', '/products', Products],
  ['/products/oralix', '/products/:slug', ProductDetail],
  ['/portals', '/portals', Portals],
  ['/connected-ecosystem', '/connected-ecosystem', Connected],
  ['/ai-innovation', '/ai-innovation', AIInnovation],
  ['/blog', '/blog', Blog],
  ['/blog/one-ecosystem-every-industry', '/blog/:slug', BlogPost],
  ['/careers', '/careers', Careers],
  ['/contact', '/contact', Contact],
  ['/nope', '/nope', NotFound],
];

/* Re-export the React runtime used by the bundle so the audit harness renders
   with the SAME React copy as the components (avoids invalid hook calls). */
export { default as React } from 'react';
export { createRoot } from 'react-dom/client';
export { flushSync } from 'react-dom';
export { MemoryRouter, Route, Routes } from 'react-router-dom';
