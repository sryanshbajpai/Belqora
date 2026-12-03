import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, SectionHead } from '../components/ui';
import { ProductCard } from '../components/cards';
import { categories, decorate } from '../data/products';

const LAYERS = [
  {
    name: 'Agency',
    accent: '#e879f9',
    items: ['Belvo Agent', 'Cognexa', 'Aivora'],
    body: 'The orchestration layer. Belvo Agent plans, calls tools and asks for permission. Cognexa and Aivora are the two assistant surfaces — one built for operators, one for knowledge work.',
  },
  {
    name: 'Generation & action',
    accent: '#a78bfa',
    items: ['Belvo Writer', 'Belvo Recruit', 'Belvo Research', 'Belvo Translate', 'Belvo Audit'],
    body: 'Production, screening, investigation, translation and rule-checking — grounded in your own documents and constrained by your own policies.',
  },
  {
    name: 'Understanding',
    accent: '#38bdf8',
    items: ['Belvo Vision', 'Knowza', 'Belvo Query'],
    body: 'Belvo Vision interprets documents, images and screens. Knowza is the retrieval layer that grounds every answer. Belvo Query turns questions into numbers.',
  },
];

const PRINCIPLES = [
  ['Grounded, not guessed', 'Answers come from retrievable context with citations — not from memory alone.', 'shield'],
  ['Permission-aware', 'An agent can only act on what the signed-in role is allowed to touch.', 'key'],
  ['Evaluated continuously', 'Every capability carries a harness. Quality is measured, not assumed.', 'chart'],
  ['Human in the loop', 'Where an action costs money, moves stock or touches a record, a human approves it.', 'user'],
];

export default function AIInnovation() {
  const ai = categories.find((c) => c.id === 'ai-intelligence');

  return (
    <>
      <section className="pagehead">
        <span
          className="pagehead__glow"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle, rgba(167,139,250,.55) 0%, rgba(232,121,249,.3) 38%, transparent 68%)',
          }}
        />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>AI & Innovation</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            AI & Innovation
          </span>
          <h1 className="h1 pagehead__title">
            Intelligence as a
            <br />
            <span className="grad-text">capability, not a product.</span>
          </h1>
          <p className="lede pagehead__body">
            Twelve AI products that behave as a stack rather than a list: understanding at the
            bottom, generation in the middle, agency at the top — and every one of them
            horizontal, so the verticals stay vertical.
          </p>
        </div>
      </section>

      {/* ----------------------------------------------------------- layers */}
      <section className="section section--tight">
        <div className="shell">
          <div className="stacklayers">
            {LAYERS.map((layer, i) => (
              <Reveal key={layer.name} delay={i * 0.1}>
                <div className="stacklayer" style={{ '--accent': layer.accent }}>
                  <div className="stacklayer__side">
                    <span className="stacklayer__num">Layer {i + 1}</span>
                    <h2 className="stacklayer__title">{layer.name}</h2>
                    <p className="stacklayer__body">{layer.body}</p>
                  </div>
                  <div className="stacklayer__items">
                    {layer.items.map((it, ii) => (
                      <motion.span
                        key={it}
                        className="stacklayer__item"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: ii * 0.07, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Icon name="sparkle2" size={15} strokeWidth={1.6} />
                        {it}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- catalogue */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="The category"
            title="All 12 AI products."
            body="Two assistants, three analytics products, a writing tool, a vision tool, a knowledge base, recruitment, translation, audit, research and an agent. Preserved exactly as named in the brief."
            action={
              <Link to="/products?c=ai-intelligence" className="btn btn--sm">
                <span>Open in catalogue</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                </span>
              </Link>
            }
          />
          <div className="pgrid">
            {ai.products.map((p, i) => (
              <ProductCard key={`${p.name}-${i}`} index={i} product={decorate(ai, p)} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- principles */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="How we build it"
            title="Four rules the"
            accent="intelligence must obey."
            body="AI survives contact with regulated, physical, badly-documented businesses only if it is accountable. These are the rules we hold ourselves to."
          />
          <div className="valuegrid">
            {PRINCIPLES.map(([title, body, icon], i) => (
              <Reveal key={title} delay={i * 0.07}>
                <div className="value">
                  <span
                    className="iconbadge"
                    style={{ '--badge': '#a78bfa', width: 40, height: 40, marginTop: 14 }}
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

      <section className="section section--tight">
        <div className="shell">
          <Reveal>
            <div className="aiband">
              <div className="aiband__glow" aria-hidden="true" />
              <div className="aiband__copy">
                <span className="eyebrow">Horizontal by design</span>
                <h2 className="h2 aiband__title">
                  Belvo Agent never
                  <br />
                  <span className="grad-text">learns about clinics.</span>
                </h2>
                <p className="lede">
                  The intelligence layer knows about tools, documents, data and permission. It does
                  not know about dentistry or hospitality. That separation is what lets the
                  verticals stay genuinely vertical — and what lets one capability improve every
                  product at once.
                </p>
                <Link to="/products" className="btn">
                  <span>See the platform layer</span>
                  <span className="btn__icon">
                    <Icon name="arrowRight" size={16} strokeWidth={2} />
                  </span>
                </Link>
              </div>
              <div className="aiband__list">
                {[
                  ['Tools', 'Function calling across every Belqora product'],
                  ['Context', 'Grounded retrieval from your own records'],
                  ['Permission', 'Role-aware, audited action'],
                  ['Memory', 'Scoped to the account, never global'],
                ].map(([k, v], i) => (
                  <motion.span
                    key={k}
                    className="aiband__chip"
                    initial={{ opacity: 0, x: 26 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}
                  >
                    <i />
                    <b style={{ fontWeight: 700 }}>{k}</b>
                    <em style={{ fontStyle: 'normal', fontSize: '0.76rem', color: 'var(--text-faint)' }}>
                      {v}
                    </em>
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
