import { useEffect, useRef, useState } from 'react';
import { loadBrandParticles, subsample, lift, cssColor } from '../three/brandParticles';

/**
 * PARTICLE LOGO
 * ---------------------------------------------------------------------------
 * The Belqora mark rendered as a live particle field sampled from the supplied
 * brand artwork. Particles rest on their true positions and drift gently; when
 * the cursor moves over the mark they scatter away from it and spring back —
 * the mark reacts to being touched.
 */

export default function ParticleLogo({
  height = 30,
  count = 460,
  className = '',
  title = 'Belqora',
  brightness = 0.26,
  tint = null,
}) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const stateRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [aspect, setAspect] = useState(1.368);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let cancelled = false;
    let raf = 0;
    let particles = [];

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    loadBrandParticles()
      .then((brand) => {
        if (cancelled) return;
        // the sample size follows the rendered size — a mark drawn at 40px
        // needs far fewer, chunkier particles than one drawn at 300px,
        // otherwise the cloud fuses into a solid shape
        const area = (wrap.clientWidth || height * 1.368) * (wrap.clientHeight || height);
        const budget = Math.round(area / 11);
        const picked = subsample(brand.points, Math.max(70, Math.min(count, budget)), brand);
        particles = picked.map((p) => ({
          tx: p.u,
          ty: p.v,
          x: p.u + (Math.random() - 0.5) * 0.22,
          y: p.v + (Math.random() - 0.5) * 0.22,
          vx: 0,
          vy: 0,
          // a permanent, tiny offset so the cloud reads as an organic
          // particle field rather than a visible grid
          jx: (Math.random() - 0.5) * 0.02,
          jy: (Math.random() - 0.5) * 0.02,
          r: p.r,
          g: p.g,
          b: p.b,
          a: p.a,
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 0.9,
          size: 0.7 + Math.random() * 0.8,
        }));
        setAspect(brand.aspect);
        stateRef.current = { brand, particles, pointer: { x: -99, y: -99, active: false }, hover: 0 };
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  /* ------------------------------------------------------------- drawing */
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap || failed) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = wrap.clientWidth || height * 1.368;
    const cssH = wrap.clientHeight || height;

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const state = stateRef.current;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let t = 0;
    let visible = true;

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver((entries) => {
            visible = entries.some((e) => e.isIntersecting);
          })
        : null;
    if (io) io.observe(wrap);

    const onPointerMove = (e) => {
      const r = canvas.getBoundingClientRect();
      const s = stateRef.current;
      if (!s) return;
      s.pointer.x = e.clientX - r.left;
      s.pointer.y = e.clientY - r.top;
      s.pointer.active = true;
    };
    const onPointerEnter = () => {
      const s = stateRef.current;
      if (!s) return;
      s.hover = 1;
      s.pointer.active = true;
      // a small burst so the mark reacts the moment the cursor arrives
      s.particles.forEach((p) => {
        p.vx += (Math.random() - 0.5) * 0.055;
        p.vy += (Math.random() - 0.5) * 0.055;
      });
    };
    const onPointerLeave = () => {
      const s = stateRef.current;
      if (!s) return;
      s.hover = 0;
      s.pointer.active = false;
      s.pointer.x = -99;
      s.pointer.y = -99;
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerenter', onPointerEnter);
    canvas.addEventListener('pointerleave', onPointerLeave);

    function draw() {
      raf = requestAnimationFrame(draw);
      const s = stateRef.current;
      if (!s || !s.particles.length || !visible) return;

      t += 0.016;
      ctx.clearRect(0, 0, cssW, cssH);

      // the mark keeps its own proportions: fit it inside the canvas
      // without ever squashing it
      const unitX = Math.min(cssW, cssH * s.brand.aspect);
      const unitY = unitX / s.brand.aspect;
      const px = s.pointer.x;
      const py = s.pointer.y;
      const radius = Math.max(cssW, cssH) * 0.45;
      const radius2 = radius * radius;

      s.particles.forEach((p) => {
        // spring back to the true mark position
        let ax = (p.tx * unitX - p.x) * 0.065;
        let ay = (p.ty * unitY - p.y) * 0.065;

        // idle drift keeps it alive
        const drift = reduced ? 0 : 0.055;
        ax += Math.sin(t * p.speed + p.phase) * drift;
        ay += Math.cos(t * p.speed * 0.83 + p.phase) * drift;

        // cursor repulsion + swirl
        let heat = 0;
        if (s.pointer.active) {
          const dx = p.x - px;
          const dy = p.y - py;
          const d2 = dx * dx + dy * dy;
          if (d2 < radius2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const falloff = (1 - d / radius) ** 2;
            heat = falloff;
            const f = falloff * 2.15;
            const nx = dx / d;
            const ny = dy / d;
            ax += (nx - ny * 0.45) * f;
            ay += (ny + nx * 0.45) * f;
          }
        }

        p.vx = (p.vx + ax) * 0.85;
        p.vy = (p.vy + ay) * 0.85;
        p.x += p.vx;
        p.y += p.vy;

        const baseRgb = tint === 'white' ? [1, 1, 1] : lift(p.r, p.g, p.b, brightness);
        const r = baseRgb[0] + (0.65 - baseRgb[0]) * heat * 0.8;
        const g = baseRgb[1] + (0.96 - baseRgb[1]) * heat * 0.8;
        const b = baseRgb[2] + (1.0 - baseRgb[2]) * heat * 0.8;
        const size = Math.max(1.2, (unitX / 21) * p.size * (1 + heat * 0.5));
        ctx.fillStyle = cssColor(r, g, b, p.a);
        ctx.beginPath();
        ctx.arc(p.x + p.jx * unitX, p.y + p.jy * unitY, size / 2, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    if (reduced) {
      // static, fully-formed mark
      const s = stateRef.current;
      if (s && s.particles.length) {
        const unitX = Math.min(cssW, cssH * s.brand.aspect);
        const unitY = unitX / s.brand.aspect;
        s.particles.forEach((p) => {
          const [r, g, b] = tint === 'white' ? [255, 255, 255] : lift(p.r, p.g, p.b, brightness);
          const size = Math.max(1.15, (unitX / 22) * p.size);
          ctx.fillStyle = cssColor(r, g, b, p.a);
          ctx.beginPath();
          ctx.arc(p.tx * unitX + p.jx * unitX, p.ty * unitY + p.jy * unitY, size / 2, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    } else {
      draw();
    }

    return () => {
      cancelAnimationFrame(raf);
      if (io) io.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerenter', onPointerEnter);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [height, failed, brightness, aspect, tint]);

  return (
    <span
      ref={wrapRef}
      className={`particlelogo ${className}`}
      style={{ height: `${height}px`, aspectRatio: `${aspect} / 1` }}
      role="img"
      aria-label={title}
    >
      <canvas ref={canvasRef} className="particlelogo__canvas" />
      {failed && (
        <img
          className="particlelogo__fallback"
          src="/images/brand/mark.png"
          alt={title}
          style={{ height: `${height}px` }}
        />
      )}
    </span>
  );
}
