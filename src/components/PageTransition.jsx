import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { brand } from '../data/site';

/**
 * PAGE TRANSITION — "Dual-Horizon Wipe"
 *
 * A tilted curtain sweeps across the viewport on the diagonal, carrying a
 * bright horizon edge. While it covers the screen the 3D scene performs a
 * camera warp (see SceneCanvas), so the DOM wipe and the WebGL motion read as
 * one continuous camera move rather than two separate effects.
 */

const EASE = [0.76, 0, 0.24, 1];

export default function PageTransition({ children }) {
  const { pathname } = useLocation();
  const [phase, setPhase] = useState('idle'); // idle → cover → reveal
  const first = useRef(true);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return undefined;
    }
    setPhase('cover');
    const t1 = setTimeout(() => setPhase('reveal'), 640);
    const t2 = setTimeout(() => setPhase('idle'), 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname]);

  useEffect(() => {
    setLabel(
      pathname === '/'
        ? brand.tagline
        : pathname
            .split('/')
            .filter(Boolean)
            .map((s) => s.replace(/-/g, ' '))
            .join(' / ')
    );
  }, [pathname]);

  return (
    <>
      <AnimatePresence>
        {phase !== 'idle' && (
          <motion.div
            className="wipe"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="wipe__curtain"
              initial={{ x: '-130%' }}
              animate={{ x: phase === 'cover' ? '-2%' : '130%' }}
              transition={{
                duration: phase === 'cover' ? 0.68 : 0.86,
                ease: EASE,
              }}
            >
              <span className="wipe__edge" />
              <span className="wipe__grain" />
            </motion.div>

            <motion.div
              className="wipe__brand"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{
                opacity: phase === 'cover' ? 1 : 0,
                scale: phase === 'cover' ? 1 : 1.06,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="wipe__mark">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
                  <path
                    d="M21 3 3 10.2l7.4 2.9L13.2 21 21 3Z"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="wipe__word">Belqora</span>
              <span className="wipe__label">{label}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={pathname}
        className="page"
        initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
