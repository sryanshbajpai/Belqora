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
  const [appSent, setAppSent] = useState(false);
  const [app, setApp] = useState({
    name: '',
    email: '',
    phone: '',
    role: roles[0]?.title || 'General Application',
    portfolio: '',
    note: '',
  });

  const internshipCount = roles.filter((r) => r.type === 'Internship').length;
  const fullTimeCount = roles.filter((r) => r.type !== 'Internship').length;

  const list =
    dept === 'All'
      ? roles
      : dept === 'Internships'
        ? roles.filter((r) => r.type === 'Internship')
        : roles.filter((r) => r.dept === dept);

  const applyForRole = (roleTitle) => {
    setApp((prev) => ({ ...prev, role: roleTitle }));
    setAppSent(false);
    const el = document.getElementById('apply-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const updateApp = (k) => (e) => setApp((prev) => ({ ...prev, [k]: e.target.value }));

  const submitApp = (e) => {
    e.preventDefault();
    setAppSent(true);
  };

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
          <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="chip chip--dot chip--live">{fullTimeCount} full-time roles</span>
            <span className="chip chip--dot chip--dev">{internshipCount} internships</span>
            <span className="chip">{departments.length} teams</span>
            <span className="chip">Mumbai · Remote (India)</span>
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 26, flexWrap: 'wrap' }}>
            <a href="#open-roles" className="btn btn--solid">
              <span>Explore openings</span>
              <span className="btn__icon">
                <Icon name="arrowRight" size={16} strokeWidth={2} />
              </span>
            </a>
            <a href="#apply-form" className="btn">
              <span>Apply / Career enquiry</span>
              <span className="btn__icon">
                <Icon name="arrowRight" size={16} strokeWidth={2} />
              </span>
            </a>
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
      <section className="section" id="open-roles">
        <div className="shell">
          <SectionHead
            eyebrow="Opportunities & internships"
            title="Find your place"
            accent="in the stack."
            body="Full-time engineering, design and AI roles alongside hands-on internships. Every opportunity includes a craft conversation and a clear ninety-day path."
          />

          <div className="filterbar">
            <div className="filterbar__chips">
              <button
                type="button"
                className={`fchip ${dept === 'All' ? 'is-active' : ''}`}
                onClick={() => setDept('All')}
              >
                All opportunities<span className="fchip__count">{roles.length}</span>
              </button>
              <button
                type="button"
                className={`fchip ${dept === 'Internships' ? 'is-active' : ''}`}
                onClick={() => setDept('Internships')}
              >
                Internships<span className="fchip__count">{internshipCount}</span>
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
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <h3 className="rolecard__title">{r.title}</h3>
                        <span className={`chip chip--dot ${r.type === 'Internship' ? 'chip--dev' : 'chip--live'}`}>
                          {r.type}
                        </span>
                      </div>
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
                              <button
                                type="button"
                                className="btn btn--sm btn--solid"
                                style={{ marginTop: 16 }}
                                onClick={() => applyForRole(r.title)}
                              >
                                <span>Apply for this {r.type === 'Internship' ? 'internship' : 'role'}</span>
                                <span className="btn__icon">
                                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                                </span>
                              </button>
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
                        {r.level}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button
                          type="button"
                          className="btn btn--sm"
                          onClick={() => applyForRole(r.title)}
                        >
                          <span>Apply</span>
                          <span className="btn__icon">
                            <Icon name="arrowRight" size={13} strokeWidth={2} />
                          </span>
                        </button>
                        <button
                          type="button"
                          className="rolecard__toggle"
                          onClick={() => setOpenRole(openRole === r.id ? null : r.id)}
                          aria-expanded={openRole === r.id}
                          aria-label={`Details for ${r.title}`}
                        >
                          <Icon name={openRole === r.id ? 'minus' : 'plus'} size={16} strokeWidth={2} />
                        </button>
                      </div>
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

      {/* ---------------------------------------------------- application form */}
      <section className="section section--tight" id="apply-form">
        <div className="shell">
          <SectionHead
            eyebrow="Application & career enquiry"
            title="Apply to build"
            accent="with Belqora."
            body={`Submit your profile below or write directly to ${brand.email} with your portfolio, GitHub, or CV.`}
          />
          <Reveal>
            <form className="form careersform" onSubmit={submitApp}>
              <AnimatePresence>
                {appSent && (
                  <motion.div
                    className="form__sent"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <Icon name="check" size={17} strokeWidth={2.2} />
                    <span>
                      Application received for <strong>{app.role}</strong>. Thank you,{' '}
                      {app.name || 'candidate'} — our {brand.parent} talent team reviews every note
                      and replies from{' '}
                      <a href={`mailto:${brand.email}`} style={{ textDecoration: 'underline' }}>
                        {brand.email}
                      </a>
                      .
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="form__row">
                <div className="field">
                  <label htmlFor="app-name">Full name</label>
                  <input
                    id="app-name"
                    value={app.name}
                    onChange={updateApp('name')}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="app-email">Email address</label>
                  <input
                    id="app-email"
                    type="email"
                    value={app.email}
                    onChange={updateApp('email')}
                    placeholder="you@domain.com"
                    required
                  />
                </div>
              </div>

              <div className="form__row">
                <div className="field">
                  <label htmlFor="app-role">Role or internship</label>
                  <select id="app-role" value={app.role} onChange={updateApp('role')}>
                    {roles.map((r) => (
                      <option key={r.id} value={r.title}>
                        {r.title} ({r.type})
                      </option>
                    ))}
                    <option value="Open / General Application">Open / General Application</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="app-portfolio">LinkedIn, GitHub, or portfolio URL</label>
                  <input
                    id="app-portfolio"
                    type="url"
                    value={app.portfolio}
                    onChange={updateApp('portfolio')}
                    placeholder="https://github.com/yourhandle"
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="app-note">What would you like to build with us?</label>
                <textarea
                  id="app-note"
                  rows={5}
                  value={app.note}
                  onChange={updateApp('note')}
                  placeholder="Share links to past work, systems you have shipped, or why this role/internship fits you."
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
                <button type="submit" className="btn btn--lg btn--solid">
                  <span>Submit application</span>
                  <span className="btn__icon">
                    <Icon name="arrowRight" size={17} strokeWidth={2} />
                  </span>
                </button>
                <a
                  href={`mailto:${brand.email}?subject=${encodeURIComponent(`Career Application — ${app.role}`)}`}
                  className="btn"
                >
                  <span>Email {brand.email} directly</span>
                  <span className="btn__icon">
                    <Icon name="mail" size={15} strokeWidth={2} />
                  </span>
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
