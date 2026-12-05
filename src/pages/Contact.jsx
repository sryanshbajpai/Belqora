import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, SectionHead, IconBadge } from '../components/ui';
import { brand } from '../data/site';
import { categories } from '../data/products';

const INTERESTS = [
  'A product in my industry',
  'The platform layer / APIs',
  'Portal ecosystem',
  'AI & intelligence',
  'Partnership',
  'Careers',
  'Press or media',
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    interest: INTERESTS[0],
    message: '',
  });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="pagehead">
        <span className="pagehead__glow" aria-hidden="true" />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>Contact Us</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            Contact us
          </span>
          <h1 className="h1 pagehead__title">
            Let's talk about
            <br />
            <span className="grad-text">your operation.</span>
          </h1>
          <p className="lede pagehead__body">
            Whether you run a single clinic, a nine-store retail group or an enterprise finance
            floor — tell us what is not working and we will tell you honestly whether Belqora helps.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <div className="contactgrid">
            {/* ------------------------------------------------------ form */}
            <Reveal>
              <form className="form" onSubmit={submit}>
                <AnimatePresence>
                  {sent && (
                    <motion.div
                      className="form__sent"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <Icon name="check" size={17} strokeWidth={2.2} />
                      <span>
                        Thanks {form.name || 'there'} — your message is with the {brand.parent} team.
                        We reply within two working days.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="form__row">
                  <div className="field">
                    <label htmlFor="c-name">Full name</label>
                    <input
                      id="c-name"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="c-email">Work email</label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                </div>

                <div className="form__row">
                  <div className="field">
                    <label htmlFor="c-company">Company</label>
                    <input
                      id="c-company"
                      value={form.company}
                      onChange={update('company')}
                      placeholder="Company or organisation"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="c-interest">I am interested in</label>
                    <select id="c-interest" value={form.interest} onChange={update('interest')}>
                      {INTERESTS.map((i) => (
                        <option key={i}>{i}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="c-message">What are you trying to solve?</label>
                  <textarea
                    id="c-message"
                    rows={6}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Tell us about your operation, your team and what is getting in the way."
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                  <button type="submit" className="btn btn--lg btn--solid">
                    <span>Send message</span>
                    <span className="btn__icon">
                      <Icon name="arrowRight" size={17} strokeWidth={2} />
                    </span>
                  </button>
                  <a
                    href={`mailto:${brand.email}?subject=${encodeURIComponent(`Enquiry — ${form.interest}`)}&body=${encodeURIComponent(form.message || '')}`}
                    className="btn"
                  >
                    <span>Open in email app</span>
                    <span className="btn__icon">
                      <Icon name="mail" size={15} strokeWidth={2} />
                    </span>
                  </a>
                </div>

                <p className="tiny">
                  This is a corporate contact form. No account is created and no subscription
                  starts — we reply by email.
                </p>
              </form>
            </Reveal>

            {/* ------------------------------------------------------ info */}
            <Reveal delay={0.1}>
              <div className="contactinfo">
                <div className="contactcard">
                  <IconBadge icon="mapPin" accent="#4aa3e6" size={40} />
                  <div>
                    <p className="contactcard__title">Registered Office &amp; Studio</p>
                    <p className="contactcard__body">
                      {brand.parent} (BVG)
                      <br />
                      {brand.address}
                      <br />
                      {brand.domain}
                    </p>
                  </div>
                </div>
                <div className="contactcard">
                  <IconBadge icon="mail" accent="#2dd4bf" size={40} />
                  <div>
                    <p className="contactcard__title">Official Email</p>
                    <p className="contactcard__body">
                      <a href={`mailto:${brand.email}`} className="link-arrow" style={{ fontSize: '0.88rem' }}>
                        {brand.email}
                        <Icon name="arrowUpRight" size={14} strokeWidth={2} />
                      </a>
                      <br />
                      General enquiries, partnerships &amp; media
                    </p>
                  </div>
                </div>
                <div className="contactcard">
                  <IconBadge icon="linkedin" accent="#7dd3fc" size={40} />
                  <div>
                    <p className="contactcard__title">Belvo Ventures Group (BVG)</p>
                    <p className="contactcard__body">
                      Follow official venture announcements and updates.
                      <br />
                      <a
                        href={brand.linkedin}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="link-arrow"
                      >
                        BVG on LinkedIn
                        <Icon name="arrowUpRight" size={14} strokeWidth={2} />
                      </a>
                    </p>
                  </div>
                </div>
                <div className="contactcard">
                  <IconBadge icon="users" accent="#a78bfa" size={40} />
                  <div>
                    <p className="contactcard__title">Careers</p>
                    <p className="contactcard__body">
                      Roles, craft interviews and how we hire.
                      <br />
                      <Link to="/careers" className="link-arrow">
                        Open positions
                        <Icon name="arrowRight" size={14} strokeWidth={2} />
                      </Link>
                    </p>
                  </div>
                </div>

                <div className="notice" style={{ marginTop: 6 }}>
                  <span className="notice__icon">
                    <Icon name="eye" size={18} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="notice__title">Straight answers</p>
                    <p className="small notice__body">
                      Belqora products and portals are currently in development. If you write to us
                      asking for a live login, we will say no — and tell you what is shipping next.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- studio preview */}
      <section className="section section--tight">
        <div className="shell">
          <SectionHead
            eyebrow="Visit us"
            title="Inside our"
            accent="Mumbai studio."
            body="In-person product walkthroughs, partner reviews and craft interviews happen at Resource Workspaces in Mumbai."
          />
          <div className="contactstudio">
            <Reveal className="studiocard-wrap">
              <div className="studiocard studiocard--static">
                <img src="/images/office/studio-reception.jpg" alt="Belqora Mumbai Studio Reception at Resource Workspaces" loading="lazy" />
                <span className="studiocard__scrim" aria-hidden="true" />
                <span className="studiocard__meta">
                  <span className="chip">Reception · Mumbai</span>
                  <span className="studiocard__title">Resource Workspaces Lobby</span>
                  <span className="studiocard__cap">Check-in lounge for partner visits, demos and candidate conversations.</span>
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="studiocard-wrap">
              <div className="studiocard studiocard--static">
                <img src="/images/office/studio-boardroom.jpg" alt="Belqora Conference and Strategy Boardroom" loading="lazy" />
                <span className="studiocard__scrim" aria-hidden="true" />
                <span className="studiocard__meta">
                  <span className="chip">Meeting Room</span>
                  <span className="studiocard__title">Partner & Architecture Boardroom</span>
                  <span className="studiocard__cap">Dedicated conference space for vertical deep-dives and enterprise briefings.</span>
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- industries map */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Find your vertical"
            title="Tell us your industry"
            accent="and we will bring the right products."
          />
          <div className="filterbar__chips">
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/products?c=${c.id}`}
                className="fchip"
                style={{ borderColor: `${c.accent}44` }}
              >
                {c.short}
                <span className="fchip__count">{c.products.length}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
