import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from './Icons';
import ParticleLogo from './ParticleLogo';
import { brand, footerNav } from '../data/site';
import { Reveal, Magnetic } from './ui';

const socials = [
  {
    name: 'Belvo Ventures Group on LinkedIn',
    icon: 'linkedin',
    href: brand.linkedin,
    external: true,
  },
  { name: 'X', icon: 'twitter' },
  { name: 'Instagram', icon: 'instagram' },
  { name: 'GitHub', icon: 'github' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer__horizon" aria-hidden="true" />
      <div className="shell">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="logo logo--footer">
              <ParticleLogo height={34} count={640} className="logo__mark" title={brand.name} brightness={0.28} />
              <span className="logo__word">Belqora</span>
            </Link>
            <a
              href={brand.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="footer__bvg"
              aria-label="A venture by Belvo Ventures Group (BVG)"
            >
              <img src="/images/brand/bvg-logo.jpg" alt="Belvo Ventures Group" className="footer__bvgLogo" />
              <span>A venture by <strong>Belvo Ventures Group (BVG)</strong></span>
            </a>
            <p className="footer__tagline grad-text">{brand.tagline}</p>
            <p className="small footer__blurb">
              {brand.name} is a multi-industry technology ecosystem under {brand.parent} — 100+ products,
              15+ categories, 25+ portals and 50+ platforms.
            </p>
            <div className="footer__socials">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href || '#'}
                  target={s.external ? '_blank' : undefined}
                  rel={s.external ? 'noreferrer noopener' : undefined}
                  className="icon-btn icon-btn--sm"
                  aria-label={s.name}
                  title={s.name}
                  onClick={s.external ? undefined : (e) => e.preventDefault()}
                >
                  <Icon name={s.icon} size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer__cols">
            {footerNav.map((col) => (
              <div key={col.title} className="footer__col">
                <p className="footer__colTitle">{col.title}</p>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.to + l.label}>
                      <Link to={l.to} className="footer__link">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer__subscribe">
            <p className="footer__colTitle">Ecosystem updates</p>
            <p className="small">
              Product launches, vertical deep-dives and platform notes — roughly once a month.
            </p>
            {sent ? (
              <motion.div
                className="footer__thanks"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Icon name="check" size={16} strokeWidth={2} />
                <span>You’re on the list. Thank you.</span>
              </motion.div>
            ) : (
              <form className="footer__form" onSubmit={submit}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Email address"
                  required
                />
                <button type="submit" aria-label="Subscribe">
                  <Icon name="arrowRight" size={17} strokeWidth={2} />
                </button>
              </form>
            )}
            <div className="footer__meta">
              <span>
                <Icon name="mapPin" size={14} style={{ flexShrink: 0 }} /> {brand.address}
              </span>
              <a href={`mailto:${brand.email}`} className="footer__mailLink">
                <Icon name="mail" size={14} style={{ flexShrink: 0 }} /> {brand.email}
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="tiny">
            © {new Date().getFullYear()} {brand.name}. A {brand.parent} company. All rights reserved.
          </span>
          <span className="tiny footer__disclosure">
            <Icon name="eye" size={13} /> All products and portals shown are conceptual
            representations.
          </span>
          <span className="tiny">
            <a href="https://belvo.buzz" target="_blank" rel="noreferrer noopener">
              {brand.domain}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
