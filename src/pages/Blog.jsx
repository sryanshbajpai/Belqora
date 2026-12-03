import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../components/Icons';
import { SectionHead } from '../components/ui';
import { posts, postCategories } from '../data/blog';

export default function Blog() {
  const [cat, setCat] = useState('All');
  const list = useMemo(
    () => (cat === 'All' ? posts : posts.filter((p) => p.category === cat)),
    [cat]
  );
  const [lead, ...rest] = list;

  return (
    <>
      <section className="pagehead">
        <span className="pagehead__glow" aria-hidden="true" />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>Blog</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            The Belqora journal
          </span>
          <h1 className="h1 pagehead__title">
            Notes from
            <br />
            <span className="grad-text">the build.</span>
          </h1>
          <p className="lede pagehead__body">
            Product thinking, platform architecture and the reasoning behind the ecosystem — written
            by the team building it.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <div className="filterbar">
            <div className="filterbar__chips">
              {postCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`fchip ${cat === c ? 'is-active' : ''}`}
                  onClick={() => setCat(c)}
                >
                  {c}
                  <span className="fchip__count">
                    {c === 'All' ? posts.length : posts.filter((p) => p.category === c).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {lead && (
            <motion.article
              className="leadpost"
              key={lead.slug}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to={`/blog/${lead.slug}`} className="leadpost__cover">
                <img src={lead.cover} alt="" loading="lazy" />
              </Link>
              <div className="leadpost__body">
                <div className="postcard__meta">
                  <span className="postcard__cat">{lead.category}</span>
                  <span>{lead.date}</span>
                  <span>{lead.read}</span>
                </div>
                <h2 className="h2 leadpost__title">{lead.title}</h2>
                <p className="lede">{lead.excerpt}</p>
                <Link to={`/blog/${lead.slug}`} className="btn btn--sm" style={{ marginTop: 22 }}>
                  <span>Read the article</span>
                  <span className="btn__icon">
                    <Icon name="arrowRight" size={15} strokeWidth={2} />
                  </span>
                </Link>
              </div>
            </motion.article>
          )}

          <div className="bloggrid" style={{ marginTop: 24 }}>
            {rest.map((p, i) => (
              <motion.article
                className="postcard"
                key={p.slug}
                initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.65, delay: Math.min(i, 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link to={`/blog/${p.slug}`} className="postcard__cover">
                  <img src={p.cover} alt="" loading="lazy" />
                </Link>
                <div className="postcard__body">
                  <div className="postcard__meta">
                    <span className="postcard__cat">{p.category}</span>
                    <span>{p.date}</span>
                    <span>{p.read}</span>
                  </div>
                  <h3 className="postcard__title">{p.title}</h3>
                  <p className="postcard__excerpt">{p.excerpt}</p>
                  <div className="postcard__foot">
                    <span className="link-arrow">
                      Read
                      <Icon name="arrowRight" size={15} strokeWidth={2} />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <SectionHead
            eyebrow="Stay close"
            title="Ecosystem updates, monthly."
            body="Product launches, vertical deep-dives and platform notes. No noise."
          />
          <div className="filterbar__search" style={{ maxWidth: 460 }}>
            <Icon name="mail" size={17} />
            <input placeholder="you@company.com" aria-label="Email address" type="email" />
            <button
              type="button"
              className="btn btn--sm"
              style={{ marginRight: 4 }}
              onClick={(e) => e.currentTarget.parentElement.classList.add('is-done')}
            >
              <span>Subscribe</span>
              <span className="btn__icon">
                <Icon name="arrowRight" size={14} strokeWidth={2} />
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
