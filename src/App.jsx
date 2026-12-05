import { useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';

import SceneCanvas from './three/SceneCanvas';
import DualHorizonBackdrop from './components/DualHorizonBackdrop';
import Nav from './components/Nav';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';

import Home from './pages/Home';
import About from './pages/About';
import Vision from './pages/Vision';
import Ecosystem from './pages/Ecosystem';
import Industries from './pages/Industries';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Portals from './pages/Portals';
import Connected from './pages/Connected';
import AIInnovation from './pages/AIInnovation';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollProgress />
      <ScrollManager />
      <DualHorizonBackdrop pathname={pathname} />
      <SceneCanvas pathname={pathname} />
      <Nav />
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/portals" element={<Portals />} />
          <Route path="/connected-ecosystem" element={<Connected />} />
          <Route path="/ai-innovation" element={<AIInnovation />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageTransition>
      <Footer />
    </>
  );
}
