import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, SectionHead } from '../components/ui';
import { ecosystemCategories, ecosystemPlatforms } from '../data/ecosystem';

export default function Connected() {
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return ecosystemCategories;
    return ecosystemCategories
      .map((c) => ({
        ...c,
        platforms: c.platforms.filter((p) => p.toLowerCase().includes(needle)),
      }))
      .filter((c) => c.platforms.length || c.title.toLowerCase().includes(needle));
  }, [q]);

  return (
    <>
      <section className="pagehead">
        <span className="pagehead__glow" aria-hidden="true" />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>Connected Business Ecosystem</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            Connected business ecosystem
          </span>
          <h1 className="h1 pagehead__title">
            We build beside
            <br />
            <span className="grad-text">the tools you run.</span>
          </h1>
          <p className="lede pagehead__body">
            Twenty categories. Forty reference platforms. Belqora is designed to meet the software
            our customers already depend on, rather than asking them to rip and replace.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------ disclaimer */}
      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="shell">
          <Reveal>
            <div className="notice">
              <span className="notice__icon">
                <Icon name="eye" size={19} strokeWidth={1.6} />
              </span>
              <div>
                <p className="notice__title">These are ecosystem references</p>
                <p className="small notice__body">
                  The platforms listed below are <strong>not</strong> Belqora-owned products. They
                  are reference platforms and potential integration possibilities only. No
                  integration with any of them is claimed to be operational, and Belqora does not
                  represent, endorse or resell any of them.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <div className="filterbar">
            <div className="spread" style={{ flexWrap: 'wrap', gap: 16 }}>
              <label className="filterbar__search">
                <Icon name="search" size={17} />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search 40 reference platforms…"
                  aria-label="Search reference platforms"
                />
              </label>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <span className="chip chip--dot chip--live">
                  {ecosystemCategories.length} categories
                </span>
                <span className="chip chip--dot chip--planned">
                  {ecosystemPlatforms.length} platforms
                </span>
              </div>
            </div>
          </div>

          <div className="eco-grid">
            {filtered.map((c, i) => (
              <Reveal key={c.title} delay={Math.min(i, 10) * 0.05}>
                <div className="eco-card">
                  <p className="eco-card__title">{c.title}</p>
                  <p className="small" style={{ fontSize: '0.78rem', marginBottom: 12 }}>
                    {c.blurb}
                  </p>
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

          {filtered.length === 0 && (
            <p className="small" style={{ textAlign: 'center', padding: 40 }}>
              No reference platform matches “{q}”.
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Why interoperability"
            title="Adoption is the"
            accent="hardest part of software."
            body="A business does not choose a platform because it is elegant. It chooses because the platform fits the work it already does. Belqora’s platform layer — identity, APIs, data and automation — is where that fit gets earned."
          />
          <div className="valuegrid">
            {[
              ['Interoperate by default', 'Every Belqora product is designed around an API-first, event-driven core, so it can sit inside an existing stack rather than beside it.', 'network'],
              ['Shared identity', 'One Belvo ID across the ecosystem means customers authenticate once — and so do the tools Belqora will eventually connect to.', 'key'],
              ['No forced replacement', 'Where a customer already runs Salesforce, QuickBooks or Slack, Belqora’s intent is to complement that investment, not invalidate it.', 'layers'],
              ['Documented intent', 'We publish what we integrate with as clearly as what we build. Ambiguity about ownership and interoperability costs more than it saves.', 'book'],
            ].map(([title, body, icon], i) => (
              <Reveal key={title} delay={i * 0.07}>
                <div className="value">
                  <span
                    className="iconbadge"
                    style={{ '--badge': '#4aa3e6', width: 40, height: 40, marginTop: 14 }}
                  >
                    <Icon name={icon} size={19} strokeWidth={1.6} />
                  </span>
                  <h3 className="value__title">{title}</h3>
                  <p className="value__body">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
