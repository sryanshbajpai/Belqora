import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../components/Icons';

export default function NotFound() {
  return (
    <section className="nf">
      <div className="shell">
        <motion.span
          className="nf__code grad-text"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          404
        </motion.span>
        <h1 className="h2" style={{ marginTop: 14 }}>
          This page is off the map.
        </h1>
        <p className="lede" style={{ margin: '16px auto 0' }}>
          The destination you were looking for is not part of the ecosystem — but there are 101
          products that are.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 30, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn--solid">
            <span>Back home</span>
            <span className="btn__icon">
              <Icon name="arrowRight" size={16} strokeWidth={2} />
            </span>
          </Link>
          <Link to="/products" className="btn btn--ghost">
            <span>Browse the catalogue</span>
            <span className="btn__icon">
              <Icon name="arrowRight" size={16} strokeWidth={2} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
