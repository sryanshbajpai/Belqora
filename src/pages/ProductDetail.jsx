import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, SectionHead } from '../components/ui';
import { ProductCard, StatusChip } from '../components/cards';
import { findProduct, allProducts, categories } from '../data/products';

const CAPABILITY = {
  Healthcare: ['Patient records', 'Scheduling', 'Billing', 'Compliance'],
  Food: ['Orders', 'Kitchen ops', 'Inventory', 'Analytics'],
  Beauty: ['Bookings', 'Memberships', 'Retail', 'Staff'],
  Education: ['Admissions', 'Attendance', 'Fees', 'Reports'],
  Retail: ['Catalogue', 'Billing', 'Stock', 'CRM'],
  Professional: ['Matters', 'Documents', 'Workflow', 'Billing'],
  Enterprise: ['Workflows', 'People', 'Finance', 'Analytics'],
  Marketing: ['Campaigns', 'Content', 'Commerce', 'Attribution'],
  AI: ['Reasoning', 'Retrieval', 'Generation', 'Automation'],
  Cybersecurity: ['Identity', 'Access', 'Audit', 'Monitoring'],
  Productivity: ['Courses', 'Assessments', 'Scheduling', 'Docs'],
  Advanced: ['Platform', 'Automation', 'Analytics', 'Identity'],
};

export default function ProductDetail() {
  const { slug } = useParams();
  const product = findProduct(slug);
  if (!product) return <Navigate to="/products" replace />;

  const category = categories.find((c) => c.id === product.categoryId);
  const siblings = allProducts.filter((p) => p.categoryId === product.categoryId && p.name !== product.name);
  const caps = CAPABILITY[category.short] || ['Core workflows', 'Automation', 'Reporting', 'AI layer'];
  const idx = allProducts.findIndex((p) => p === product);
  const safeIdx = idx === -1 ? 0 : idx;
  const prev = allProducts[(safeIdx - 1 + allProducts.length) % allProducts.length];
  const next = allProducts[(safeIdx + 1) % allProducts.length];

  return (
    <>
      <section className="pagehead" style={{ '--accent': product.accent }}>
        <span
          className="pagehead__glow"
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${product.accent}55 0%, transparent 68%)`,
          }}
        />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <Link to="/products">Products</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <Link to={`/products?c=${product.categoryId}`}>{product.category}</Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 22 }}>
            <span
              className="iconbadge"
              style={{ '--badge': product.accent, width: 52, height: 52, borderRadius: 15 }}
            >
              <Icon name={category.icon} size={25} strokeWidth={1.5} />
            </span>
            <div>
              <span className="eyebrow">{product.category}</span>
              <h1 className="h1 pagehead__title" style={{ marginTop: 8 }}>
                {product.name}
              </h1>
            </div>
          </div>

          <p className="lede pagehead__body">{product.desc}</p>

          <div style={{ display: 'flex', gap: 10, marginTop: 22, flexWrap: 'wrap' }}>
            <StatusChip status={product.status} />
            <span className="chip">Conceptual representation</span>
            <span className="chip">
              {String(safeIdx + 1).padStart(3, '0')} / {allProducts.length}
            </span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- capability */}
      <section className="section section--tight">
        <div className="shell">
          <div className="pdgrid">
            <div className="pdpanel glass">
              <span className="eyebrow">What it covers</span>
              <h2 className="h3" style={{ marginTop: 14 }}>
                The operational surface
              </h2>
              <ul className="pdlist">
                {caps.map((c, i) => (
                  <motion.li
                    key={c}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span style={{ color: product.accent }}>
                      <Icon name="check" size={15} strokeWidth={2.4} />
                    </span>
                    {c}
                  </motion.li>
                ))}
              </ul>
              <p className="tiny" style={{ marginTop: 20 }}>
                {product.name} is a planned entry in the Belqora catalogue. The description above is
                a conceptual representation of the product’s intended scope — no functionality,
                portal or integration is live today.
              </p>
            </div>

            <div className="pdpanel glass">
              <span className="eyebrow">Platform inheritance</span>
              <h2 className="h3" style={{ marginTop: 14 }}>
                Shared Belqora services
              </h2>
              <div className="pdservices">
                {[
                  ['Identity & tenancy', 'Belvo ID', '#4aa3e6'],
                  ['Business operating layer', 'Belvo OS', '#e879f9'],
                  ['Automation', 'Belvo Automate', '#2dd4bf'],
                  ['Intelligence', 'Belvo Agent', '#a78bfa'],
                  ['Documents', 'Vaultiq', '#ff9a4d'],
                  ['Notifications', 'Belvo Notify', '#38bdf8'],
                ].map(([label, productName, accent]) => (
                  <Link to="/products" className="pdservice" key={label} style={{ '--accent': accent }}>
                    <span className="pdservice__name">{productName}</span>
                    <span className="pdservice__label">{label}</span>
                  </Link>
                ))}
              </div>
              <Link to="/portals" className="btn btn--sm" style={{ marginTop: 22 }}>
                <span>See its portal</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- pager */}
      <section className="section section--tight">
        <div className="shell">
          <div className="pdpager">
            <Link to={`/products/${prev.slug}`} className="pdpager__item">
              <span className="tiny">Previous product</span>
              <span className="pdpager__name">{prev.name}</span>
            </Link>
            <Link to={`/products/${next.slug}`} className="pdpager__item pdpager__item--next">
              <span className="tiny">Next product</span>
              <span className="pdpager__name">{next.name}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- siblings */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Same category"
            title={`More from ${product.category}.`}
            action={
              <Link to={`/products?c=${product.categoryId}`} className="btn btn--sm">
                <span>Open category</span>
                <span className="btn__icon">
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                </span>
              </Link>
            }
          />
          <div className="pgrid">
            {siblings.slice(0, 4).map((p, i) => (
              <ProductCard key={p.name} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
