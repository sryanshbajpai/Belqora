import { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../components/Icons';
import { SectionHead } from '../components/ui';
import { ProductCard } from '../components/cards';
import { categories, allProducts } from '../data/products';
import { disclosure } from '../data/site';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const initial = params.get('c');
  const [cat, setCat] = useState(initial && categories.some((c) => c.id === initial) ? initial : 'all');
  const [q, setQ] = useState('');

  useEffect(() => {
    const next = params.get('c');
    if (next && categories.some((c) => c.id === next)) setCat(next);
  }, [params]);

  const select = (id) => {
    setCat(id);
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('c');
    else next.set('c', id);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return allProducts.filter((p) => {
      const inCat = cat === 'all' || p.categoryId === cat;
      const inQ =
        !needle ||
        `${p.name} ${p.desc} ${p.category}`.toLowerCase().includes(needle);
      return inCat && inQ;
    });
  }, [cat, q]);

  return (
    <>
      <section className="pagehead">
        <span className="pagehead__glow" aria-hidden="true" />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>Our Products</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            Product catalogue
          </span>
          <h1 className="h1 pagehead__title">
            101 products.
            <br />
            <span className="grad-text">One catalogue.</span>
          </h1>
          <p className="lede pagehead__body">
            Every project in the Belqora ecosystem, organised across twelve categories. Each card
            tilts in 3D on hover — individual on the surface, unified underneath.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <div className="filterbar">
            <div className="filterbar__chips">
              <button
                type="button"
                className={`fchip ${cat === 'all' ? 'is-active' : ''}`}
                onClick={() => select('all')}
              >
                All categories<span className="fchip__count">{allProducts.length}</span>
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`fchip ${cat === c.id ? 'is-active' : ''}`}
                  onClick={() => select(c.id)}
                >
                  {c.short}
                  <span className="fchip__count">{c.products.length}</span>
                </button>
              ))}
            </div>
            <div className="spread" style={{ flexWrap: 'wrap', gap: 16 }}>
              <label className="filterbar__search">
                <Icon name="search" size={17} />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search the catalogue…"
                  aria-label="Search products"
                />
              </label>
              <span className="mono" style={{ color: 'var(--text-ghost)' }}>
                {list.length} result{list.length === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            {list.length > 0 ? (
              <motion.div className="pgrid" layout key={`${cat}-${q}`}>
                {list.map((p, i) => (
                  <ProductCard key={`${p.categoryId}-${p.name}`} product={p} index={i % 12} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                className="glass"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ padding: 40, textAlign: 'center' }}
              >
                <p className="small">No product matches “{q}” in this category.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="tiny" style={{ marginTop: 26, maxWidth: '76ch' }}>
            {disclosure}
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <SectionHead
            eyebrow="Across the ecosystem"
            title="Not sure where to start?"
            body="The Connected Business Ecosystem maps where Belqora sits relative to the tools our customers already run — and the Portal Ecosystem shows how each product would be accessed."
          />
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/portals" className="btn">
              <span>Portal ecosystem</span>
              <span className="btn__icon">
                <Icon name="arrowRight" size={16} strokeWidth={2} />
              </span>
            </Link>
            <Link to="/connected-ecosystem" className="btn btn--ghost">
              <span>Connected ecosystem</span>
              <span className="btn__icon">
                <Icon name="arrowRight" size={16} strokeWidth={2} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
