import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icons';
import { nav, megaMenus, brand } from '../data/site';
import { allProducts } from '../data/products';
import { posts } from '../data/blog';

function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" onClick={onClick} aria-label={`${brand.name} home`}>
      <span className="logo__mark">
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true">
          <path
            d="M21 3 3 10.2l7.4 2.9L13.2 21 21 3Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M10.4 13.1 21 3" stroke="rgba(4,20,46,.55)" strokeWidth="1.2" />
        </svg>
      </span>
      <span className="logo__word">Belqora</span>
    </Link>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const closeTimer = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMega(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('is-locked', mobileOpen || searchOpen);
    return () => document.body.classList.remove('is-locked');
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
        setOpenMega(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openMenu = (key) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMega(key);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMega(null), 160);
  };

  const results = query.trim()
    ? [
        ...allProducts
          .filter((p) => `${p.name} ${p.desc} ${p.category}`.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 8)
          .map((p) => ({ type: 'Product', label: p.name, meta: p.desc, to: `/products/${p.slug}` })),
        ...posts
          .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 3)
          .map((p) => ({ type: 'Journal', label: p.title, meta: p.category, to: `/blog/${p.slug}` })),
      ]
    : [];

  const isActive = (to) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--solid' : ''} ${openMega ? 'nav--open' : ''}`}>
        <div className="nav__inner shell">
          <Logo onClick={() => setMobileOpen(false)} />

          <nav className="nav__links" aria-label="Primary">
            {nav.map((item) => {
              const active = isActive(item.to);
              const hasMega = !!item.mega;
              return (
                <div
                  key={item.to}
                  className="nav__item"
                  onMouseEnter={() => (hasMega ? openMenu(item.mega) : scheduleClose())}
                  onMouseLeave={hasMega ? scheduleClose : undefined}
                >
                  <NavLink
                    to={item.to}
                    className={`nav__link ${active ? 'is-active' : ''}`}
                    onFocus={() => hasMega && openMenu(item.mega)}
                    aria-expanded={hasMega ? openMega === item.mega : undefined}
                  >
                    {item.label}
                    {hasMega && (
                      <Icon name="chevronDown" size={13} strokeWidth={2} className="nav__caret" />
                    )}
                  </NavLink>
                </div>
              );
            })}
          </nav>

          <div className="nav__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Belqora"
            >
              <Icon name="search" size={19} />
            </button>
            <Link to="/contact" className="btn btn--sm nav__cta">
              <span>Contact Us</span>
              <span className="btn__icon">
                <Icon name="arrowRight" size={15} strokeWidth={2} />
              </span>
            </Link>
            <button
              type="button"
              className="icon-btn nav__burger"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <Icon name={mobileOpen ? 'close' : 'menu'} size={21} />
            </button>
          </div>
        </div>

        {/* ------------------------------------------------------ mega menu */}
        <AnimatePresence>
          {openMega && (
            <motion.div
              className="mega"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => openMenu(openMega)}
              onMouseLeave={scheduleClose}
            >
              <div className="mega__inner shell">
                <div className="mega__cols">
                  {megaMenus[openMega].columns.map((col) => (
                    <div key={col.title} className="mega__col">
                      <p className="mega__title">{col.title}</p>
                      <ul>
                        {col.items.map((item) => (
                          <li key={item.to + item.label}>
                            <Link to={item.to} className="mega__link">
                              <span className="mega__linkLabel">{item.label}</span>
                              <span className="mega__linkDesc">{item.desc}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link to={megaMenus[openMega].feature.to} className="mega__feature">
                  <span className="eyebrow">{megaMenus[openMega].feature.eyebrow}</span>
                  <p className="mega__featureTitle">
                    {megaMenus[openMega].feature.title}
                  </p>
                  <p className="mega__featureBody">{megaMenus[openMega].feature.body}</p>
                  <span className="link-arrow">
                    {megaMenus[openMega].feature.cta}
                    <Icon name="arrowRight" size={15} strokeWidth={2} />
                  </span>
                  <span className="mega__glow" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ----------------------------------------------------- mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.nav
              className="mobile__inner"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
            >
              {nav.map((item) => (
                <motion.div
                  key={item.to}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                  }}
                >
                  <Link to={item.to} className="mobile__link">
                    {item.label}
                    <Icon name="arrowUpRight" size={18} strokeWidth={1.8} />
                  </Link>
                </motion.div>
              ))}
              <motion.div
                className="mobile__secondary"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                }}
              >
                {[
                  ['About Belqora', '/about'],
                  ['Our Vision', '/vision'],
                  ['Industries We Serve', '/industries'],
                  ['Connected Business Ecosystem', '/connected-ecosystem'],
                  ['Careers', '/careers'],
                  ['Contact Us', '/contact'],
                ].map(([label, to]) => (
                  <Link key={to} to={to} className="mobile__sub">
                    {label}
                  </Link>
                ))}
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------------------------------------------------- search */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              className="search__panel glass"
              initial={{ opacity: 0, y: -24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Search"
            >
              <div className="search__field">
                <Icon name="search" size={19} />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 101 products, categories and articles…"
                  aria-label="Search products and articles"
                />
                <kbd>ESC</kbd>
              </div>
              <div className="search__results">
                {!query.trim() && (
                  <p className="tiny">
                    Try <em>Oralix</em>, <em>Belvo OS</em>, <em>AI</em> or <em>Healthcare</em>
                  </p>
                )}
                {query.trim() && results.length === 0 && (
                  <p className="tiny">No matches for “{query}”.</p>
                )}
                {results.map((r) => (
                  <Link key={r.to + r.label} to={r.to} className="search__row" onClick={() => setSearchOpen(false)}>
                    <span className="search__type">{r.type}</span>
                    <span className="search__label">{r.label}</span>
                    <span className="search__meta">{r.meta}</span>
                    <Icon name="arrowRight" size={15} strokeWidth={2} />
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
