import { useEffect, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion';
import { subscribeHeroSlide } from '../data/slideBus';

const SCENES = [
  '/images/hero-dual-1.jpg',
  '/images/hero-dual-2.jpg',
  '/images/hero-dual-3.jpg',
];

function baseSceneForRoute(pathname) {
  if (
    pathname.startsWith('/products') ||
    pathname.startsWith('/ecosystem') ||
    pathname.startsWith('/industries')
  ) {
    return 1;
  }
  if (
    pathname.startsWith('/ai-innovation') ||
    pathname.startsWith('/portals') ||
    pathname.startsWith('/vision')
  ) {
    return 2;
  }
  return 0;
}

/**
 * GLOBAL SCROLL-MORPHING DUAL-HORIZON BACKDROP
 * ---------------------------------------------------------------------------
 * Fixed full-viewport backdrop shared across every route on the website.
 * Displays the diagonal dual-horizon artwork and smoothly cross-fades,
 * dollies, and shifts horizon light as the user scrolls down any page or
 * switches hero slides.
 */
export default function DualHorizonBackdrop({ pathname }) {
  const isHome = pathname === '/';
  const [heroSlide, setHeroSlide] = useState(0);
  const [scrollState, setScrollState] = useState({ progress: 0, y: 0 });
  const { scrollY, scrollYProgress } = useScroll();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 55, damping: 24, mass: 0.7 });
  const py = useSpring(rawY, { stiffness: 55, damping: 24, mass: 0.7 });

  useEffect(() => {
    return subscribeHeroSlide(setHeroSlide);
  }, []);

  useEffect(() => {
    const update = () => {
      setScrollState({
        progress: scrollYProgress.get() || 0,
        y: scrollY.get() || 0,
      });
    };
    update();
    const unsubY = scrollY.on('change', update);
    const unsubP = scrollYProgress.on('change', update);
    return () => {
      unsubY();
      unsubP();
    };
  }, [scrollY, scrollYProgress, pathname]);

  useEffect(() => {
    const onMove = (e) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      rawX.set(-nx * 14);
      rawY.set(-ny * 9);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [rawX, rawY]);

  const { progress, y } = scrollState;
  const baseIdx = isHome ? heroSlide : baseSceneForRoute(pathname);

  // Scroll-driven morph: as the user scrolls down any page, phase sweeps across
  // all three dual-horizon scenes smoothly.
  const vh = typeof window !== 'undefined' ? Math.max(window.innerHeight, 700) : 900;
  const scrollBlend = isHome
    ? Math.max(0, (y - 90) / (vh * 0.9))
    : progress * 2.2;

  const phase = (baseIdx + Math.min(scrollBlend, 2.6)) % SCENES.length;
  const idxA = Math.floor(phase) % SCENES.length;
  const idxB = (idxA + 1) % SCENES.length;
  const mix = phase - Math.floor(phase);

  // Subtle scale dolly & vertical drift as user scrolls
  const scrollScale = 1.045 + progress * 0.08;
  const scrollDriftY = -progress * 24;

  // Adaptive veil: crystal-clear at the top of the home hero; balanced translucent
  // midnight-blue glass veil when scrolled down or on text-dense interior pages
  // so the dual-horizon clouds, horizon ridge, and sunset remain visible.
  const heroScrollFactor = isHome ? Math.min(1, Math.max(0, (y - 140) / 380)) : 1;
  const veilOpacity = isHome ? heroScrollFactor * 0.56 : 0.42 + progress * 0.14;

  return (
    <div className="global-backdrop" aria-hidden="true">
      <motion.div className="global-backdrop__parallax" style={{ x: px, y: py }}>
        {SCENES.map((src, i) => {
          let opacity = 0;
          if (i === idxA) opacity = 1 - mix;
          else if (i === idxB) opacity = mix;

          return (
            <div
              key={src}
              className="global-backdrop__layer"
              style={{
                opacity,
                transform: `scale(${scrollScale}) translate3d(0, ${scrollDriftY}px, 0)`,
              }}
            >
              <img src={src} alt="" className="global-backdrop__img" decoding="async" />
            </div>
          );
        })}
      </motion.div>

      {/* Diagonal horizon shimmer that shifts subtly with scroll */}
      <div
        className="global-backdrop__glint"
        style={{
          transform: `translateY(${(-progress * 40).toFixed(1)}px) rotate(-15.5deg)`,
        }}
      />

      {/* Left-side copy legibility gradient + scroll-adaptive depth veil */}
      <div className="global-backdrop__heroScrim" />
      <div
        className="global-backdrop__scrollVeil"
        style={{ opacity: veilOpacity }}
      />
    </div>
  );
}
