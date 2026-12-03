import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, SectionHead, CountUp } from '../components/ui';
import { categories, decorate } from '../data/products';
import { leadership, timeline } from '../data/team';
import { brandFlags, brand, disclosure } from '../data/site';

export default function About() {
  return (
    <>
      <section className="pagehead">
        <span className="pagehead__glow" aria-hidden="true" />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>About Belqora</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            About {brand.parent}
          </span>
          <h1 className="h1 pagehead__title">
            One ecosystem,
            <br />
            <span className="grad-text">every industry.</span>
          </h1>
          <p className="lede pagehead__body">
            {brand.name} is a multi-industry technology ecosystem under {brand.parent}. This page
            carries the complete index — all twelve categories and every one of the 101 project
            entries in the catalogue, exactly as they were named.
          </p>
          <p className="hero__tagline" style={{ marginTop: 22 }}>
            <Icon name="sparkle2" size={15} strokeWidth={1.6} />
            <span>
              One Ecosystem. Every Industry. <b className="grad-text">Smarter Operations.</b>
            </span>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------- the story */}
      <section className="section section--tight">
        <div className="shell">
          <div className="catrow" style={{ borderTop: 0, paddingTop: 0 }}>
            <div>
              <span className="catrow__index">01 — Who we are</span>
              <h2 className="catrow__title">
                Built to stop businesses
                <br />
                running on fragments.
              </h2>
              <p className="catrow__blurb">
                Mid-market businesses run on a patchwork — a clinic system here, a billing tool
                there, spreadsheets in between, and a separate login for each. Every handover between
                them loses context.
              </p>
              <p className="catrow__blurb">
                {brand.name} exists to remove the patchwork. Not with one giant application that
                suits nobody, but with a shared platform layer that lets specialised, genuinely
                vertical systems behave like a single system.
              </p>
              <div className="catrow__meta">
                <span className="chip chip--dot chip--live">{brand.parent}</span>
                <span className="chip">Mumbai, India</span>
              </div>
            </div>
            <div>
              <div className="statband glass" style={{ padding: 22 }}>
                {[
                  { value: 101, suffix: '+', label: 'Products', icon: 'cube', accent: '#4aa3e6' },
                  { value: 12, suffix: '', label: 'Categories', icon: 'grid', accent: '#2dd4bf' },
                  { value: 26, suffix: '', label: 'Portals', icon: 'layers', accent: '#a78bfa' },
                  { value: 40, suffix: '', label: 'Platforms', icon: 'network', accent: '#ff9a4d' },
                ].map((s) => (
                  <div className="stattile" key={s.label}>
                    <span className="iconbadge" style={{ '--badge': s.accent, width: 36, height: 36 }}>
                      <Icon name={s.icon} size={17} strokeWidth={1.6} />
                    </span>
                    <span className="stattile__value">
                      <CountUp to={s.value} suffix={s.suffix} />
                    </span>
                    <span className="stattile__label">{s.label}</span>
                  </div>
                ))}
              </div>
              <p className="tiny" style={{ marginTop: 18 }}>
                {disclosure}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- leadership */}
      <section className="section section--tight">
        <div className="shell">
          <SectionHead eyebrow="The team" title="Who is building Belqora." />
          <div className="teamgrid">
            {leadership.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <div className="teamcard">
                  <div className="teamcard__avatar" style={{ '--accent': p.accent }}>
                    {p.initials}
                  </div>
                  <p className="teamcard__name">{p.name}</p>
                  <p className="teamcard__role">{p.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================= COMPLETE INDEX */}
      <section className="section" id="catalogue">
        <div className="shell">
          <SectionHead
            eyebrow="The complete index"
            title="All 101 project entries."
            accent="Nothing omitted."
            body="Every category and every project below is preserved exactly as supplied in the Belvo Ventures Group development brief. Names, descriptors and category boundaries are unchanged."
            action={
              <Link to="/products" className="btn btn--sm">
                <span>Filterable catalogue</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                </span>
              </Link>
            }
          />

          <div>
            {categories.map((c, ci) => (
              <Reveal key={c.id} delay={0.03 * ci}>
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
        </div>
      </section>

      {/* ======================================================= BRAND FLAGS */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Brand integrity"
            title="Flagged for your confirmation."
            body="The brief asked that duplicate names, spelling inconsistencies and overlapping positioning be raised rather than silently corrected. Nothing below has been renamed, merged or removed — each entry appears exactly as supplied, and is listed here for a decision."
          />
          <div className="flaglist">
            {brandFlags.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06}>
                <div className="flag">
                  <span className="flag__badge">
                    <Icon name="quote" size={17} strokeWidth={1.6} />
                  </span>
                  <div>
                    <span className="flag__type">{f.type}</span>
                    <h3 className="flag__title">{f.title}</h3>
                    <p className="flag__detail">{f.detail}</p>
                    <p className="flag__ask">{f.ask}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================== TIMELINE */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Development timeline"
            title="From brief to ecosystem."
            body="Six phases. The corporate site and the full catalogue exist today; the platform layer and the vertical suites follow in sequence."
          />
          <div className="timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.phase} delay={i * 0.06}>
                <div className={`tl tl--${t.status}`}>
                  <div className="tl__meta">
                    <span className="tl__phase">{t.phase}</span>
                    <span className="tl__period">{t.period}</span>
                  </div>
                  <div>
                    <h3 className="tl__title">{t.title}</h3>
                    <p className="tl__body">{t.body}</p>
                    <span className="tl__status">
                      <i
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background: 'currentColor',
                          display: 'inline-block',
                        }}
                      />
                      {t.status === 'done'
                        ? 'Complete'
                        : t.status === 'active'
                          ? 'In progress'
                          : 'Planned'}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
