import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, SectionHead } from '../components/ui';
import { timeline } from '../data/team';
import { brand } from '../data/site';

const PRINCIPLES = [
  {
    n: '01',
    title: 'Depth before breadth',
    body: 'Twelve categories only works if each is genuinely solved. We would rather be excellent in fewer boxes than adequate in many. Every product ships only when it could replace what a customer uses today.',
    icon: 'target',
  },
  {
    n: '02',
    title: 'One platform, many surfaces',
    body: 'Every product inherits the shared layer — identity, tenancy, documents, notifications, analytics and the intelligence core. If a product cannot build on that foundation, it does not belong in Belqora.',
    icon: 'layers',
  },
  {
    n: '03',
    title: 'Vertical depth, horizontal intelligence',
    body: 'The verticals stay vertical. Intelligence is horizontal — Belvo Agent, Belvo Writer and Belvo Vision are capabilities every product can call, never a separate thing to buy.',
    icon: 'brain',
  },
  {
    n: '04',
    title: 'Designed for the people doing the work',
    body: 'A nurse booking a chair, a cashier splitting a bill, a plant manager on a floor. The product follows the operator, not the org chart. Interfaces are specific; platforms are not.',
    icon: 'user',
  },
  {
    n: '05',
    title: 'Say the real thing',
    body: 'We publish what is built and what is planned, and label conceptual work as conceptual. Trust compounds faster than excitement, and faster than either, in public.',
    icon: 'eye',
  },
  {
    n: '06',
    title: 'Interoperate, do not replace',
    body: 'Our customers already run Salesforce, QuickBooks, Slack and Zoom. Belqora is designed to meet those tools where they are — not to demand a rip-and-replace that no business can afford.',
    icon: 'network',
  },
];

const OUTLOOK = [
  { k: 'Vertical suites', v: '12', d: 'categories fully served by Belqora products' },
  { k: 'Products', v: '101', d: 'planned project entries in the catalogue' },
  { k: 'Portals', v: '26', d: 'named customer and admin environments' },
  { k: 'AI products', v: '12', d: 'composable capabilities in the intelligence layer' },
];

export default function Vision() {
  return (
    <>
      <section className="visionhero">
        <div className="visionhero__bg" aria-hidden="true" />
        <div className="visionhero__veil" aria-hidden="true" />
        <div className="shell visionhero__inner">
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Our Vision
          </motion.span>
          <motion.h1
            className="display"
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span style={{ display: 'block' }}>Technology that</span>
            <span className="grad-text" style={{ display: 'block' }}>
              reaches every corner.
            </span>
          </motion.h1>
          <motion.p
            className="lede"
            style={{ marginTop: 26, maxWidth: '54ch' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            Our objective is simple — showcase the entire Belqora ecosystem today, and develop its
            individual products and portals in phases. We want visitors to understand that Belqora
            aims to bring technology, automation, intelligent software and integrated business
            solutions to virtually every industry.
          </motion.p>
          <motion.div
            style={{ display: 'flex', gap: 12, marginTop: 34, flexWrap: 'wrap' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to="/ecosystem" className="btn btn--lg btn--solid">
              <span>See the ecosystem</span>
              <span className="btn__icon">
                <Icon name="arrowRight" size={17} strokeWidth={2} />
              </span>
            </Link>
            <Link to="/products" className="btn btn--lg btn--ghost">
              <span>Browse 101 products</span>
              <span className="btn__icon">
                <Icon name="arrowRight" size={17} strokeWidth={2} />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------- principles */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="What we believe"
            title="Six principles that"
            accent="decide what we build."
            body="Every product request, every scope cut and every no comes back to these."
          />
          <div className="valuegrid">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.07}>
                <div className="value">
                  <span className="value__num">{p.n}</span>
                  <span
                    className="iconbadge"
                    style={{ '--badge': '#4aa3e6', width: 40, height: 40, marginTop: 14 }}
                  >
                    <Icon name={p.icon} size={19} strokeWidth={1.6} />
                  </span>
                  <h3 className="value__title">{p.title}</h3>
                  <p className="value__body">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- outlook */}
      <section className="section section--tight">
        <div className="shell">
          <div className="statband glass">
            {OUTLOOK.map((o, i) => (
              <div className="stattile" key={o.k}>
                <span className="stattile__value">{o.v}</span>
                <span className="stattile__label">{o.k}</span>
                <span className="stattile__sub">{o.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- roadmap */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="How we get there"
            title="The path from brief to ecosystem."
            body="Phased deliberately — the platform layer before the verticals, the verticals before the intelligence layer, the intelligence layer across everything."
          />
          <div className="timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.phase} delay={i * 0.05}>
                <div className={`tl tl--${t.status}`}>
                  <div className="tl__meta">
                    <span className="tl__phase">{t.phase}</span>
                    <span className="tl__period">{t.period}</span>
                  </div>
                  <div>
                    <h3 className="tl__title">{t.title}</h3>
                    <p className="tl__body">{t.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- CTA */}
      <section className="section section--tight">
        <div className="shell">
          <Reveal>
            <div className="ctaband glass">
              <div className="ctaband__copy">
                <span className="eyebrow">{brand.parent}</span>
                <h2 className="h2">
                  {brand.tagline}
                </h2>
                <p className="small ctaband__disclosure">
                  Belqora is a Belvo Ventures Group company. The ecosystem is built in public, phase
                  by phase.
                </p>
              </div>
              <div className="ctaband__actions">
                <Link to="/contact" className="btn btn--lg btn--solid">
                  <span>Talk to us</span>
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
