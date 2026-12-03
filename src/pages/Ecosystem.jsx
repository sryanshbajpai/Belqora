import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, SectionHead, IconBadge } from '../components/ui';
import { categories, allProducts, decorate } from '../data/products';
import { adminPortals, centralPortal } from '../data/portals';

export default function Ecosystem() {
  const [params, setParams] = useSearchParams();
  const fromQuery = params.get('c');
  const [active, setActive] = useState(
    fromQuery && categories.some((c) => c.id === fromQuery) ? fromQuery : categories[0].id
  );

  // keep the rail in sync when the URL changes (e.g. via a direct link)
  useEffect(() => {
    if (fromQuery && categories.some((c) => c.id === fromQuery)) setActive(fromQuery);
  }, [fromQuery]);

  const select = (id) => {
    setActive(id);
    const next = new URLSearchParams(params);
    next.set('c', id);
    setParams(next, { replace: true });
  };

  const current = categories.find((c) => c.id === active) || categories[0];

  return (
    <>
      <section className="pagehead">
        <span className="pagehead__glow" aria-hidden="true" />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>Our Ecosystem</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            The Belqora ecosystem
          </span>
          <h1 className="h1 pagehead__title">
            Twelve categories.
            <br />
            <span className="grad-text">One shared core.</span>
          </h1>
          <p className="lede pagehead__body">
            Each category is a distinct operating world with its own vocabulary, constraints and
            rhythm. Underneath, they all run on the same Belqora core — identity, tenancy, data,
            workflow, documents and the shared intelligence layer.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------ category rail */}
      <section className="section section--tight">
        <div className="shell">
          <div className="ecoswitch">
            <div className="ecoswitch__rail">
              {categories.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  className={`ecoswitch__item ${current.id === c.id ? 'is-active' : ''}`}
                  onClick={() => select(c.id)}
                  style={{ '--accent': c.accent }}
                >
                  <span className="ecoswitch__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ecoswitch__label">{c.short}</span>
                  <span className="ecoswitch__count">{c.products.length}</span>
                </button>
              ))}
            </div>

            <div className="ecoswitch__panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -14, filter: 'blur(8px)' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="ecoswitch__head">
                    <IconBadge icon={current.icon} accent={current.accent} size={52} />
                    <div>
                      <span className="ecoswitch__eyebrow">
                        Category {String(categories.indexOf(current) + 1).padStart(2, '0')} of 12
                      </span>
                      <h2 className="ecoswitch__title">{current.title}</h2>
                    </div>
                  </div>
                  <p className="lede ecoswitch__blurb">{current.blurb}</p>
                  <ul className="ecoswitch__list">
                    {current.products.map((p, i) => (
                      <motion.li
                        key={p.name}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          to={`/products/${decorate(current, p).slug}`}
                          className="ecoswitch__product"
                          style={{ '--accent': current.accent }}
                        >
                          <span className="ecoswitch__dot" />
                          <span className="ecoswitch__pname">{p.name}</span>
                          <span className="ecoswitch__pdesc">{p.desc}</span>
                          <Icon name="arrowUpRight" size={15} strokeWidth={2} />
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                  <Link
                    to={`/products?c=${current.id}`}
                    className="btn btn--sm"
                    style={{ marginTop: 22 }}
                  >
                    <span>Open in catalogue</span>
                    <span className="btn__icon">
                      <Icon name="arrowRight" size={15} strokeWidth={2} />
                    </span>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- full index list */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="The full index"
            title="Every category,"
            accent="every product."
            body={`${allProducts.length} project entries across ${categories.length} categories. Names and descriptors are preserved exactly as supplied.`}
          />
          {categories.map((c, ci) => (
            <Reveal key={c.id} delay={0.02 * ci}>
              <div className="catrow" style={{ '--accent': c.accent }}>
                <div>
                  <span className="catrow__index">
                    {String(ci + 1).padStart(2, '0')} — {c.products.length} products
                  </span>
                  <h3 className="catrow__title">{c.title}</h3>
                  <p className="catrow__blurb">{c.blurb}</p>
                </div>
                <ul className="catrow__list">
                  {c.products.map((p) => (
                    <li key={c.id + p.name}>
                      <Link
                        to={`/products/${decorate(c, p).slug}`}
                        className="catrow__item"
                        style={{ '--accent': c.accent }}
                      >
                        <span className="catrow__dot" />
                        <span>
                          <span className="catrow__name">{p.name}</span>
                          <span className="catrow__desc">{p.desc}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------- portal link */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Portal ecosystem"
            title="How the ecosystem is"
            accent="accessed."
            body="A central customer portal for discovery, access, billing and support — plus product-specific portals and four administrative environments."
          />
          <div className="eco-grid">
            {[centralPortal, ...adminPortals].map((p, i) => (
              <Reveal key={p.id || p.title} delay={i * 0.06}>
                <Link to="/portals" className="eco-card">
                  <p className="eco-card__title">{p.title}</p>
                  <p className="small">
                    {p.description || p.tagline}
                  </p>
                  <div className="eco-card__platforms" style={{ marginTop: 14 }}>
                    <span className="link-arrow">
                      Explore
                      <Icon name="arrowRight" size={15} strokeWidth={2} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
