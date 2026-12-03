import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from './Icons';
import { Tilt, IconBadge } from './ui';

export function StatusChip({ status }) {
  const cls = status === 'In Development' ? 'chip--dev' : 'chip--planned';
  return (
    <span className={`chip chip--dot ${cls}`}>{status}</span>
  );
}

export function ProductCard({ product, index = 0, compact = false }) {
  return (
    <motion.div
      className="pcard-wrap"
      initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.62, delay: Math.min(index, 8) * 0.045, ease: [0.16, 1, 0.3, 1] }}
    >
      <Tilt className="pcard" intensity={7}>
        <Link to={`/products/${product.slug}`} className="pcard__link" aria-label={product.name}>
          <span className="pcard__glow" style={{ '--accent': product.accent }} />
          <span className="pcard__top">
            <span className="pcard__initial" style={{ color: product.accent }}>
              {product.name.charAt(0)}
            </span>
            <StatusChip status={product.status} />
          </span>
          <span className="pcard__name">{product.name}</span>
          <span className="pcard__desc">{product.desc}</span>
          <span className="pcard__foot">
            <span className="pcard__cat">{product.category}</span>
            <span className="pcard__arrow">
              <Icon name="arrowUpRight" size={15} strokeWidth={2} />
            </span>
          </span>
        </Link>
      </Tilt>
    </motion.div>
  );
}

export function CategoryCard({ category, index = 0, onOpen }) {
  const count = category.products.length;
  return (
    <motion.div
      className="ccard-wrap"
      initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, delay: Math.min(index, 11) * 0.055, ease: [0.16, 1, 0.3, 1] }}
    >
      <Tilt className="ccard" intensity={6}>
        <button type="button" className="ccard__btn" onClick={onOpen}>
          <span className="ccard__glow" style={{ '--accent': category.accent }} />
          <span className="ccard__head">
            <IconBadge icon={category.icon} accent={category.accent} size={44} />
            <span className="ccard__count">{String(count).padStart(2, '0')}</span>
          </span>
          <span className="ccard__title">{category.title}</span>
          <span className="ccard__blurb">{category.blurb}</span>
          <span className="ccard__names">
            {category.products.slice(0, 4).map((p) => (
              <span key={p.name} className="ccard__name">
                {p.name}
              </span>
            ))}
            {count > 4 && <span className="ccard__more">+{count - 4} more</span>}
          </span>
          <span className="ccard__foot">
            <span className="link-arrow">
              Explore category
              <Icon name="arrowRight" size={15} strokeWidth={2} />
            </span>
          </span>
        </button>
      </Tilt>
    </motion.div>
  );
}

export function PortalCard({ portal, index = 0 }) {
  return (
    <motion.article
      className="portalcard"
      style={{ '--accent': portal.accent }}
      initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.6, delay: Math.min(index, 10) * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="portalcard__chrome">
        <span className="portalcard__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="portalcard__url">{portal.title}</span>
      </div>
      <div className="portalcard__body">
        {portal.rows ? (
          portal.rows.map((r, i) => (
            <span className="portalcard__row" key={r}>
              <i style={{ '--i': i }} />
              {r}
            </span>
          ))
        ) : (
          <span className="portalcard__rows">
            {portal.features.slice(0, 5).map((f, i) => (
              <span className="portalcard__row" key={typeof f === 'string' ? f : f.title}>
                <i style={{ '--i': i }} />
                {typeof f === 'string' ? f : f.title}
              </span>
            ))}
          </span>
        )}
      </div>
      <div className="portalcard__foot">
        <span className="portalcard__stat">{portal.stat || `${portal.features?.length || 0} modules`}</span>
        <span className="pcard__arrow">
          <Icon name="arrowUpRight" size={15} strokeWidth={2} />
        </span>
      </div>
    </motion.article>
  );
}

export function StatTile({ value, suffix = '', label, sub, icon, accent = '#4aa3e6', index = 0 }) {
  return (
    <motion.div
      className="stattile"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <IconBadge icon={icon} accent={accent} size={38} />
      <span className="stattile__value">
        {value}
        {suffix}
      </span>
      <span className="stattile__label">{label}</span>
      {sub && <span className="stattile__sub">{sub}</span>}
    </motion.div>
  );
}
