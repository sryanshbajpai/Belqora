import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';
import Icon from './Icons';

/* ============================================================ Reveal */
export function Reveal({
  children,
  delay = 0,
  y = 30,
  once = true,
  className = '',
  as = 'div',
  ...rest
}) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, margin: '-12% 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </M>
  );
}

/* ====================================================== Magnetic button */
export function Magnetic({ children, strength = 0.32, className = '', as = 'div', ...rest }) {
  const ref = useRef(null);
  const M = motion[as] || motion.div;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      x.set((e.clientX - (r.left + r.width / 2)) * strength);
      y.set((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const onLeave = () => {
      x.set(0);
      y.set(0);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [strength, x, y]);

  return (
    <M ref={ref} className={className} style={{ x: sx, y: sy }} {...rest}>
      {children}
    </M>
  );
}

/* =========================================================== 3D tilt card */
export function Tilt({ children, className = '', intensity = 9, glare = true, ...rest }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const srx = useSpring(rx, { stiffness: 180, damping: 20 });
  const sry = useSpring(ry, { stiffness: 180, damping: 20 });
  const transform = useTransform([srx, sry], ([a, b]) => `perspective(1100px) rotateX(${a}deg) rotateY(${b}deg)`);
  const glareBackground = useTransform(
    [gx, gy],
    ([x, y]) => `radial-gradient(420px circle at ${x}% ${y}%, rgba(255,255,255,.13), transparent 62%)`
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry.set((px - 0.5) * intensity * 2);
      rx.set((0.5 - py) * intensity * 2);
      gx.set(px * 100);
      gy.set(py * 100);
    };
    const onLeave = () => {
      rx.set(0);
      ry.set(0);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [intensity, rx, ry, gx, gy]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ transform, transformStyle: 'preserve-3d' }}
      {...rest}
    >
      {children}
      {glare && (
        <motion.span className="tilt__glare" style={{ background: glareBackground }} aria-hidden="true" />
      )}
    </motion.div>
  );
}

/* ============================================================= CountUp */
export function CountUp({ to, duration = 1600, suffix = '', className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(to);
      return undefined;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {val}
      {suffix}
    </span>
  );
}

/* ========================================================= Section head */
export function SectionHead({ eyebrow, title, accent, body, action, id }) {
  return (
    <div className="sechead" id={id}>
      <div className="sechead__text">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="h2 sechead__title">
          {title}
          {accent && <span className="grad-text"> {accent}</span>}
        </h2>
        {body && <p className="lede sechead__body">{body}</p>}
      </div>
      {action && <div className="sechead__action">{action}</div>}
    </div>
  );
}

/* ============================================================== Marquee */
export function Marquee({ items, speed = 38, className = '' }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee ${className}`}>
      <div className="marquee__track" style={{ animationDuration: `${speed}s` }}>
        {row.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
            <i className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================ IconBadge */
export function IconBadge({ icon, accent = '#4aa3e6', size = 40, className = '' }) {
  return (
    <span
      className={`iconbadge ${className}`}
      style={{
        '--badge': accent,
        width: size,
        height: size,
      }}
    >
      <Icon name={icon} size={Math.round(size * 0.48)} strokeWidth={1.6} />
    </span>
  );
}

/* =============================================================== CTA */
export function CTAButton({ to, children, variant = 'ghost', icon = 'arrowRight', className = '' }) {
  const Tag = to ? motion.a : motion.button;
  return (
    <Tag
      className={`btn ${variant === 'solid' ? 'btn--solid' : ''} ${className}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      {...(to ? { href: to } : {})}
    >
      <span>{children}</span>
      <span className="btn__icon">
        <Icon name={icon} size={16} strokeWidth={2} />
      </span>
    </Tag>
  );
}
