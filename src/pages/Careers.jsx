import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, SectionHead, IconBadge } from '../components/ui';
import { departments, roles, benefits, values, hiringProcess, studioSpaces } from '../data/careers';
import { brand } from '../data/site';

export default function Careers() {
  const [dept, setDept] = useState('All');
  const [openRole, setOpenRole] = useState(null);
  const [activePhoto, setActivePhoto] = useState(null);

  const list = dept === 'All' ? roles : roles.filter((r) => r.dept === dept);

  return (
    <>
      <section className="pagehead">
        <span className="pagehead__glow" aria-hidden="true" />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>Careers</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            Careers at {brand.name}
          </span>
          <h1 className="h1 pagehead__title">
            Build the ecosystem
            <br />
            <span className="grad-text">with us.</span>
          </h1>
          <p className="lede pagehead__body">
            One ecosystem is a big thing to build, and it is built by people who care about the
            details. We hire small teams, give them real ownership, and publish what is real.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
            <span className="chip chip--dot chip--live">{roles.length} open roles</span>
            <span className="chip">{departments.length} teams</span>
            <span className="chip">Mumbai · Remote (India)</span>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- values */}
      <section className="section section--tight">
        <div className="shell">
          <SectionHead
            eyebrow="How we work"
            title="Four things we"
            accent="hold onto."
          />
          <div className="valuegrid">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <div className="value">
                  <span className="value__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="value__title">{v.title}</h3>
                  <p className="value__body">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- departments */}
      <section className="section section--tight">
        <div className="shell">
          <SectionHead eyebrow="The teams" title="Where you would sit." />
          <div className="eco-grid">
            {departments.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.06}>
                <div className="eco-card">
                  <div className="spread" style={{ marginBottom: 12 }}>
                    <IconBadge icon={d.icon} accent="#4aa3e6" size={38} />
                    <span className="mono" style={{ color: 'var(--text-ghost)' }}>
                      {d.count} openings
                    </span>
                  </div>
                  <p className="eco-card__title">{d.name}</p>
                  <p className="small" style={{ fontSize: '0.8rem' }}>
                    {d.blurb}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- studio space */}
      <section className="section section--tight">
        <div className="shell">
          <SectionHead
            eyebrow="Mumbai studio"
            title="Inside our"
            accent="workspace."
            body="Our engineering and product teams build out of Resource Workspaces in Mumbai — open collaboration bays, glass meeting pods, and quiet focus cabins."
          />
          <div className="studiogrid">
            {studioSpaces.map((sp, i) => (
              <Reveal
                key={sp.src}
                delay={i * 0.05}
                className={sp.wide ? 'studiocard-wrap studiocard-wrap--wide' : 'studiocard-wrap'}
              >
                <button
                  type="button"
                  className="studiocard"
                  onClick={() => setActivePhoto(sp)}
                  aria-label={`View ${sp.title}`}
                >
                  <img src={sp.src} alt={sp.title} loading="lazy" />
                  <span className="studiocard__scrim" aria-hidden="true" />
                  <span className="studiocard__meta">
                    <span className="chip">{sp.tag}</span>
                    <span className="studiocard__title">{sp.title}</span>
                    <span className="studiocard__cap">{sp.caption}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="studiolightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              className="studiolightbox__panel glass"
              initial={{ scale: 0.94, y: 14 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="icon-btn studiolightbox__close"
                onClick={() => setActivePhoto(null)}
                aria-label="Close preview"
              >
                <Icon name="close" size={18} />
              </button>
              <img src={activePhoto.src} alt={activePhoto.title} className="studiolightbox__img" />
              <div className="studiolightbox__info">
                <span className="chip">{activePhoto.tag}</span>
                <h3 className="h3" style={{ marginTop: 8 }}>{activePhoto.title}</h3>
                <p className="small" style={{ marginTop: 4 }}>{activePhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------------------------------------------------- roles */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Open roles"
            title="Find your place"
            accent="in the stack."
            body="Every role is a craft interview, a paid practical, and a clear first ninety days. No take-home marathons."
          />

          <div className="filterbar">
            <div className="filterbar__chips">
              <button
                type="button"
                className={`fchip ${dept === 'All' ? 'is-active' : ''}`}
                onClick={() => setDept('All')}
              >
                All teams<span className="fchip__count">{roles.length}</span>
              </button>
              {departments.map((d) => (
                <button
                  key={d.name}
                  type="button"
                  className={`fchip ${dept === d.name ? 'is-active' : ''}`}
                  onClick={() => setDept(d.name)}
                >
                  {d.name}
                  <span className="fchip__count">
                    {roles.filter((r) => r.dept === d.name).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="stack" style={{ gap: 12 }}>
            <AnimatePresence mode="popLayout">
              {list.map((r, i) => (
                <motion.div
                  key={r.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="rolecard">
                    <div>
                      <h3 className="rolecard__title">{r.title}</h3>
                      <p className="rolecard__summary">{r.summary}</p>
                      <div className="rolecard__tags">
                        {r.skills.map((s) => (
                          <span className="tag" key={s}>
                            {s}
                          </span>
                        ))}
                      </div>
                      <AnimatePresence>
                        {openRole === r.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div className="roledetail">
                              <p className="small">
                                You will work directly on the {r.dept.toLowerCase()} track of the
                                Belqora ecosystem, shipping work that real businesses depend on.
                                Level: {r.level}. Engagement: {r.type}.
                              </p>
                              <Link
                                to="/contact"
                                className="btn btn--sm"
                                style={{ marginTop: 16 }}
                              >
                                <span>Apply for this role</span>
                                <span className="btn__icon">
                                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                                </span>
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="rolecard__side">
                      <span className="rolecard__meta">
                        {r.dept}
                        <br />
                        {r.location}
                        <br />
                        {r.type}
                      </span>
                      <button
                        type="button"
                        className="rolecard__toggle"
                        onClick={() => setOpenRole(openRole === r.id ? null : r.id)}
                        aria-expanded={openRole === r.id}
                      >
                        <Icon name={openRole === r.id ? 'minus' : 'plus'} size={16} strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {list.length === 0 && (
              <p className="small" style={{ textAlign: 'center', padding: 30 }}>
                No open roles in this team right now — send us a note anyway.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- benefits */}
      <section className="section">
        <div className="shell">
          <SectionHead eyebrow="What you get" title="Built for people who" accent="do the work." />
          <div className="benefitgrid">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06}>
                <div className="benefit">
                  <IconBadge icon={b.icon} accent="#2dd4bf" size={38} />
                  <h3 className="benefit__title">{b.title}</h3>
                  <p className="benefit__body">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- process */}
      <section className="section">
        <div className="shell">
          <SectionHead eyebrow="Hiring process" title="Five steps." accent="No surprises." />
          <div className="processgrid">
            {hiringProcess.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.07}>
                <div className="process">
                  <span className="process__num">{i + 1}</span>
                  <h3 className="process__title">{p.step}</h3>
                  <p className="process__body">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <Reveal>
            <div className="ctaband glass">
              <div className="ctaband__copy">
                <span className="eyebrow">Open application</span>
                <h2 className="h2">
                  Nothing that fits?
                  <br />
                  <span className="grad-text">Write to us anyway.</span>
                </h2>
                <p className="small ctaband__disclosure">
                  We hire ahead of the role list when someone clearly raises the bar. Tell us what
                  you would build.
                </p>
              </div>
              <div className="ctaband__actions">
                <Link to="/contact" className="btn btn--lg btn--solid">
                  <span>Send an application</span>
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
