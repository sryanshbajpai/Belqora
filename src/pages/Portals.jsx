import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, SectionHead } from '../components/ui';
import { PortalCard } from '../components/cards';
import { centralPortal, productPortals, adminPortals } from '../data/portals';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export default function Portals() {
  const [tab, setTab] = useState('A');

  const groups = [
    { id: 'A', title: centralPortal.title, sub: 'The customer spine', item: centralPortal },
    {
      id: 'B',
      title: 'Product-Specific Portals',
      sub: `${productPortals.length} named environments`,
      item: null,
    },
    ...adminPortals.map((p) => ({ id: p.kicker, title: p.title, sub: p.description, item: p })),
  ];
  const group = groups.find((g) => g.id === tab);

  return (
    <>
      <section className="pagehead">
        <span className="pagehead__glow" aria-hidden="true" />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>Portal Ecosystem</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            The Belqora portal ecosystem
          </span>
          <h1 className="h1 pagehead__title">
            Specialised platforms,
            <br />
            <span className="grad-text">integrated environments.</span>
          </h1>
          <p className="lede pagehead__body">
            Six kinds of portal. A central customer account for discovery, access, billing and
            support; product-specific portals where the work happens; and four administrative
            environments for the business behind them.
          </p>
        </div>
      </section>

      {/* ----------------------------------------------------------- tabs */}
      <section className="section section--tight">
        <div className="shell">
          <div className="ptabs">
            {groups.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`ptab ${tab === g.id ? 'is-active' : ''}`}
                onClick={() => setTab(g.id)}
              >
                <span className="ptab__letter">{g.id}</span>
                <span className="ptab__title">{g.title}</span>
                <span className="ptab__sub">{g.sub}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              className="ptabpanel glass"
              initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -14, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {tab === 'B' ? (
                <div>
                  <div className="ptabpanel__head">
                    <div>
                      <span className="eyebrow">B — Product-Specific Portals</span>
                      <h2 className="h3" style={{ marginTop: 12 }}>
                        Twenty-six named portals
                      </h2>
                      <p className="small" style={{ marginTop: 10, maxWidth: '68ch' }}>
                        Each portal is shaped around its own vertical — a clinic portal and a
                        learning portal do not look alike, and should not. These are representative
                        examples; the portal vision accommodates every project in the catalogue.
                      </p>
                    </div>
                    <span className="chip chip--dot chip--planned">Planned</span>
                  </div>
                  <div className="portalnames portalnames--counted">
                    {productPortals.slice(0, 6).map((p, i) => (
                      <motion.span
                        key={p.name}
                        className="portalname"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: Math.min(i, 26) * 0.028 }}
                      >
                        <Icon name="grid" size={14} strokeWidth={1.6} />
                        {p.name}
                        <em>{p.category}</em>
                      </motion.span>
                    ))}
                  </div>
                  <p className="small" style={{ marginTop: 16 }}>
                    All twenty-six named portals are listed below.
                  </p>
                </div>
              ) : (
                <div className="ptabpanel__split">
                  <div>
                    <span className="eyebrow">
                      {LETTERS[groups.findIndex((g) => g.id === tab)]} — {group.title}
                    </span>
                    <h2 className="h3" style={{ marginTop: 12 }}>
                      {group.item?.tagline || group.sub}
                    </h2>
                    <p className="small" style={{ marginTop: 12, maxWidth: '62ch' }}>
                      {group.item?.description || ''}
                    </p>
                    <ul className="ptabpanel__features">
                      {(group.item?.features || []).map((f, i) => (
                        <motion.li
                          key={typeof f === 'string' ? f : f.title}
                          initial={{ opacity: 0, x: 14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: i * 0.05 }}
                        >
                          <Icon name="check" size={15} strokeWidth={2.4} />
                          {typeof f === 'string' ? f : f.title}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <div className="ptabpanel__preview">
                    <div className="ptabpanel__chrome">
                      <span className="portalcard__dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="portalcard__url">{group.title}</span>
                    </div>
                    <div className="ptabpanel__body">
                      {(group.item?.features || []).slice(0, 6).map((f, i) => (
                        <span className="ptabpanel__row" key={i}>
                          <i style={{ '--i': i }} />
                          {typeof f === 'string' ? f : f.title}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ------------------------------------------- product-specific portals */}
      <section className="section section--tight">
        <div className="shell">
          <SectionHead
            eyebrow="Product-specific portals"
            title="Twenty-six named"
            accent="environments."
            body="Each product portal is shaped around its own vertical — a clinic portal and a learning portal do not look alike, and should not. These are representative examples; the portal vision accommodates every project in the catalogue."
          />
          <div className="portalnames">
            {productPortals.map((p, i) => (
              <motion.span
                key={p.name}
                className="portalname"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-6% 0px' }}
                transition={{ duration: 0.45, delay: Math.min(i, 26) * 0.03, ease: [0.16, 1, 0.3, 1] }}
              >
                <Icon name="grid" size={14} strokeWidth={1.6} />
                {p.name}
                <em>{p.category}</em>
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ the gallery */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Portal gallery"
            title="Six environments,"
            accent="one design language."
            body="The identity layer, the platform services and the visual system are shared. Everything else is specific to the job."
          />
          <div className="portalgrid">
            <PortalCard index={0} portal={{ ...centralPortal, accent: '#4aa3e6' }} />
            {adminPortals.map((p, i) => (
              <PortalCard
                key={p.id}
                index={i + 1}
                portal={{
                  title: p.title,
                  accent: p.accent,
                  features: p.features,
                  stat: `${p.features.length} modules`,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <p className="tiny" style={{ maxWidth: '82ch' }}>
            Every portal described on this page is a conceptual representation created for the
            Belvo Ventures Group corporate website. No portal is currently live; there is no
            authentication, subscription, billing or support system in operation.
          </p>
        </div>
      </section>
    </>
  );
}
