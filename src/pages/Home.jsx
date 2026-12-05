import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, Magnetic, CountUp, SectionHead, Marquee, IconBadge } from '../components/ui';
import { ProductCard, PortalCard, StatTile } from '../components/cards';
import { categories, productCount, decorate } from '../data/products';
import { centralPortal, productPortals, adminPortals } from '../data/portals';
import { ecosystemCategories } from '../data/ecosystem';
import { brand, disclosure } from '../data/site';
import { publishHeroSlide } from '../data/slideBus';

const SLIDES = [
  {
    image: '/images/hero-dual-1.jpg',
    thumb: '/images/hero-horizon.jpg',
    eyebrow: 'Belvo Ventures Group  /  SaaS  /  AI',
    line1: 'One Ecosystem,',
    line2: 'Every Industry.',
    body:
      'New platforms. Fresh perspectives. Belqora isn’t just 101 software products — it’s a smarter way to operate.',
    cta: 'Explore Ecosystem',
    to: '/ecosystem',
    featured: {
      label: 'Healthcare & Clinics',
      to: '/products?c=healthcare',
      accent: '#2dd4bf',
    },
  },
  {
    image: '/images/hero-dual-2.jpg',
    thumb: '/images/blog-ecosystem.jpg',
    eyebrow: 'Product  /  Platform  /  Portal',
    line1: '101 Products,',
    line2: 'Twelve Verticals.',
    body:
      'Every product ships with its own identity and portal — inheriting one shared core for data, identity and workflow.',
    cta: 'Browse Catalogue',
    to: '/products',
    featured: {
      label: 'Enterprise Business',
      to: '/products?c=enterprise-business',
      accent: '#22d3ee',
    },
  },
  {
    image: '/images/hero-dual-3.jpg',
    thumb: '/images/blog-portal.jpg',
    eyebrow: 'Intelligence  /  Automation  /  Insight',
    line1: 'Smarter Tools,',
    line2: 'Real Outcomes.',
    body:
      'Belvo Agent, Writer, Vision and Query weave intelligence into every workflow without adding another tool to manage.',
    cta: 'See AI & Innovation',
    to: '/ai-innovation',
    featured: {
      label: 'AI & Intelligence',
      to: '/products?c=ai-intelligence',
      accent: '#a78bfa',
    },
  },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    publishHeroSlide(slide);
  }, [slide]);

  useEffect(() => {
    timer.current = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 7600);
    return () => clearInterval(timer.current);
  }, []);

  const goToSlide = (next) => {
    if (timer.current) clearInterval(timer.current);
    setSlide(next);
    timer.current = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 7600);
  };

  const s = SLIDES[slide];

  return (
    <>
      {/* ============================================================ HERO */}
      <section className="hero">

        <div className="hero__grid shell">
          <div className="hero__copy">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide}
                initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <a
                  href={brand.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="bvg-pill"
                  aria-label="Belqora — a venture by Belvo Ventures Group (BVG)"
                >
                  <img
                    src="/images/brand/bvg-logo.jpg"
                    alt="Belvo Ventures Group"
                    className="bvg-pill__logo"
                  />
                  <span>
                    A venture by <strong>Belvo Ventures Group (BVG)</strong>
                  </span>
                </a>
                <span className="hero__eyebrow">{s.eyebrow}</span>
                <h1 className="hero__title">
                  <span className="hero__line">{s.line1}</span>
                  <span className="hero__line grad-text--hero">{s.line2}</span>
                </h1>
                <p className="hero__body">{s.body}</p>
                <div className="hero__actions">
                  <Magnetic className="hero__ctaWrap" strength={0.2}>
                    <Link to={s.to} className="hero__cta">
                      <span>{s.cta}</span>
                      <span className="hero__ctaCircle" aria-hidden="true">
                        <Icon name="arrowRight" size={16} strokeWidth={2.2} />
                      </span>
                    </Link>
                  </Magnetic>
                  <Link to="/contact" className="hero__contactLink">
                    <span>Contact Us</span>
                    <Icon name="arrowRight" size={14} strokeWidth={2} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* script accent — matching "More Than Travel" */}
        <motion.div
          className="hero__script"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.0, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="script">More</span>
          <span className="script">Than</span>
          <span className="script">Software</span>
        </motion.div>

        {/* ------------------------------------------------------ hero foot */}
        <div className="hero__foot shell">
          <div className="hero__footLeft">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link to={s.featured.to} className="featurecard">
                  <img
                    className="featurecard__img"
                    src={s.thumb}
                    alt={s.featured.label}
                  />
                  <span className="featurecard__body">
                    <span className="featurecard__label">Featured Category</span>
                    <span className="featurecard__title">{s.featured.label}</span>
                  </span>
                  <span className="featurecard__arrow" aria-hidden="true">
                    <Icon name="arrowRight" size={15} strokeWidth={1.9} />
                  </span>
                </Link>
              </motion.div>
            </AnimatePresence>

            <div className="pager">
              <button
                type="button"
                className="pager__num is-active"
                onClick={() => goToSlide(0)}
                aria-label="Current slide"
              >
                {String(slide + 1).padStart(2, '0')}
              </button>
              <span className="pager__arrows">
                <button
                  type="button"
                  className="pager__arrowBtn"
                  onClick={() => goToSlide((slide - 1 + SLIDES.length) % SLIDES.length)}
                  aria-label="Previous slide"
                >
                  <Icon name="chevronLeft" size={12} strokeWidth={2.2} />
                </button>
                <button
                  type="button"
                  className="pager__arrowBtn"
                  onClick={() => goToSlide((slide + 1) % SLIDES.length)}
                  aria-label="Next slide"
                >
                  <Icon name="chevronRight" size={12} strokeWidth={2.2} />
                </button>
              </span>
              <span className="pager__track">
                <motion.span
                  className="pager__fill"
                  animate={{ width: `${((slide + 1) / SLIDES.length) * 100}%` }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>
              <button
                type="button"
                className="pager__total"
                onClick={() => goToSlide(SLIDES.length - 1)}
                aria-label={`Go to slide ${SLIDES.length}`}
              >
                {String(SLIDES.length).padStart(2, '0')}
              </button>
            </div>
          </div>

          <div className="hero__footRight">
            <div className="herostats">
              {[
                { icon: 'cube', value: '100+', label: 'Products' },
                { icon: 'grid', value: '15+', label: 'Categories' },
                { icon: 'layers', value: '25+', label: 'Portals' },
                { icon: 'network', value: '50+', label: 'Platforms' },
              ].map((st) => (
                <div className="herostat" key={st.label}>
                  <Icon name={st.icon} size={17} strokeWidth={1.5} />
                  <span className="herostat__value">{st.value}</span>
                  <span className="herostat__label">{st.label}</span>
                </div>
              ))}
            </div>

            <a href="#ecosystem-glance" className="scrolldown">
              <span>Scroll Down</span>
              <span className="scrolldown__track">
                <motion.span
                  className="scrolldown__dot"
                  animate={{ y: [0, 8, 0], opacity: [0.45, 1, 0.45] }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ======================================================= MARQUEE */}
      <Marquee items={[brand.tagline, ...categories.map((c) => c.title)]} speed={52} />

      {/* =================================================== ECOSYSTEM GLANCE */}
      <section className="section" id="ecosystem-glance">
        <div className="shell">
          <SectionHead
            eyebrow="The ecosystem"
            title="Twelve categories."
            accent="One platform."
            body="Every category is a distinct operating world with its own language, constraints and rhythm. Underneath, they all run on the same Belqora core — identity, data, workflow and intelligence."
            action={
              <Link to="/ecosystem" className="btn btn--sm">
                <span>See the full ecosystem</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                </span>
              </Link>
            }
          />

          <div className="catgrid">
            {categories.map((c, i) => (
              <Reveal key={c.id} delay={0.02 * i}>
                <Link to={`/products?c=${c.id}`} className="catcard">
                  <span className="catcard__glow" style={{ '--accent': c.accent }} />
                  <span className="catcard__head">
                    <IconBadge icon={c.icon} accent={c.accent} size={40} />
                    <span className="catcard__count">
                      {String(c.products.length).padStart(2, '0')} products
                    </span>
                  </span>
                  <span className="catcard__title">{c.title}</span>
                  <span className="catcard__names">
                    {c.products.slice(0, 3).map((p) => p.name).join(' · ')}
                  </span>
                  <span className="catcard__go">
                    <Icon name="arrowUpRight" size={16} strokeWidth={2} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================== STATS */}
      <section className="section section--tight">
        <div className="shell">
          <div className="statband statband--2col glass">
            {[
              { value: '100', suffix: '+', label: 'Products', sub: 'Multi-industry software suite', icon: 'cube', accent: '#4aa3e6' },
              { value: '15', suffix: '+', label: 'Categories', sub: 'Vertical & core platform layers', icon: 'grid', accent: '#2dd4bf' },
              { value: '25', suffix: '+', label: 'Portals', sub: 'Dedicated user & admin surfaces', icon: 'layers', accent: '#a78bfa' },
              { value: '50', suffix: '+', label: 'Platforms', sub: 'Connected ecosystem integrations', icon: 'network', accent: '#ff9a4d' },
            ].map((st, i) => (
              <StatTile key={st.label} {...st} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================= PRODUCTS */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Selected products"
            title="A catalogue built to"
            accent="behave as one."
            body="Each of the 101 products keeps its own identity and vertical focus. Hover to tilt them in 3D — they are individual on the surface and unified underneath."
            action={
              <Link to="/products" className="btn btn--sm">
                <span>All {productCount} products</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                </span>
              </Link>
            }
          />
          <div className="pgrid">
            {categories[0].products.map((p, i) => (
              <ProductCard key={p.name} index={i} product={decorate(categories[0], p)} />
            ))}
            {categories[6].products.slice(0, 3).map((p, i) => (
              <ProductCard key={p.name} index={i + 5} product={decorate(categories[6], p)} />
            ))}
            {categories[8].products.slice(0, 3).map((p, i) => (
              <ProductCard key={`${p.name}-ai`} index={i + 8} product={decorate(categories[8], p)} />
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== PORTALS */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="The Belqora portal ecosystem"
            title="One account."
            accent="Every surface."
            body="A central customer portal for discovery, access, billing and support — plus product-specific portals where the actual work happens, and four administrative environments for the business behind them."
            action={
              <Link to="/portals" className="btn btn--sm">
                <span>Explore portals</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                </span>
              </Link>
            }
          />
          <div className="portalgrid">
            <PortalCard
              index={0}
              portal={{ ...centralPortal, accent: '#4aa3e6' }}
            />
            <PortalCard
              index={1}
              portal={{
                title: 'Super Admin Portal',
                accent: '#fb7185',
                features: ['Tenant provisioning', 'Entitlements', 'Global configuration', 'Platform telemetry', 'Billing governance'],
              }}
            />
            <PortalCard
              index={2}
              portal={{
                title: 'Product Admin Portal',
                accent: '#e879f9',
                features: ['Vertical schema', 'Per-product catalogue', 'Scoped permissions', 'Domain reporting', 'Import tooling'],
              }}
            />
          </div>
          <Reveal delay={0.1}>
            <div className="portalstrip">
              <span className="tiny">Also planned</span>
              <div className="portalstrip__chips">
                {productPortals.slice(0, 12).map((p) => (
                  <span className="chip" key={p.name}>
                    {p.name}
                  </span>
                ))}
                <span className="chip chip--dot chip--planned">+14 more</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ====================================================== CONNECTED */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Connected business ecosystem"
            title="We build beside"
            accent="the tools you already use."
            body="Twenty categories, forty reference platforms. These are ecosystem references and planned integration possibilities — not Belqora products, and no integration described is operational today."
            action={
              <Link to="/connected-ecosystem" className="btn btn--sm">
                <span>See all 20 categories</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                </span>
              </Link>
            }
          />
          <div className="eco-grid">
            {ecosystemCategories.slice(0, 8).map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05}>
                <div className="eco-card">
                  <p className="eco-card__title">{c.title}</p>
                  <div className="eco-card__platforms">
                    {c.platforms.map((p) => (
                      <span className="eco-card__platform" key={p}>
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================= AI */}
      <section className="section">
        <div className="shell">
          <div className="aiband">
            <div className="aiband__glow" aria-hidden="true" />
            <div className="aiband__copy">
              <span className="eyebrow">AI & Innovation</span>
              <h2 className="h2 aiband__title">
                Intelligence that plugs
                <br />
                <span className="grad-text">into everything else.</span>
              </h2>
              <p className="lede">
                Twelve AI products that behave as a stack rather than a list: understanding at the
                bottom, generation in the middle, agency at the top — and every one of them
                horizontal, so the verticals stay vertical.
              </p>
              <Link to="/ai-innovation" className="btn">
                <span>Explore the intelligence layer</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={16} strokeWidth={2} />
                </span>
              </Link>
            </div>
            <div className="aiband__list">
              {['Cognexa', 'Aivora', 'Knowza', 'Belvo Writer', 'Belvo Vision', 'Belvo Query', 'Belvo Agent', 'Belvo Research'].map(
                (n, i) => (
                  <motion.span
                    key={n}
                    className="aiband__chip"
                    initial={{ opacity: 0, x: 26 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <i />
                    {n}
                  </motion.span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================= CTA */}
      <section className="section section--tight">
        <div className="shell">
          <Reveal>
            <div className="ctaband glass">
              <div className="ctaband__copy">
                <span className="eyebrow">Start a conversation</span>
                <h2 className="h2">
                  Bring the whole ecosystem
                  <br />
                  <span className="grad-text">into your operation.</span>
                </h2>
                <p className="small ctaband__disclosure">{disclosure}</p>
              </div>
              <div className="ctaband__actions">
                <Link to="/contact" className="btn btn--lg btn--solid">
                  <span>Contact Us</span>
                  <span className="btn__icon">
                    <Icon name="arrowRight" size={17} strokeWidth={2} />
                  </span>
                </Link>
                <Link to="/careers" className="btn btn--lg btn--ghost">
                  <span>Join the team</span>
                  <span className="btn__icon">
                    <Icon name="arrowRight" size={17} strokeWidth={2} />
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
