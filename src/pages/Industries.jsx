import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../components/Icons';
import { Reveal, SectionHead, IconBadge } from '../components/ui';
import { categories } from '../data/products';

const USE_CASES = {
  healthcare: [
    'Chair-side scheduling with dentist and operatory calendars',
    'Diagnostic order tracking from sample to report',
    'Pharmacy dispensing, expiry and controlled-substance logs',
    'Multi-speciality referral and patient handover',
  ],
  'food-hospitality': [
    'Table, counter and delivery orders on one kitchen board',
    'Recipe costing, prep lists and wastage tracking',
    'Room inventory, folio and guest history for properties',
    'Production planning for cloud kitchens and bakeries',
  ],
  'beauty-wellness': [
    'Stylist and therapist calendars with commission splits',
    'Membership and package management for studios',
    'Retail and product sales inside the appointment',
    'Retention campaigns triggered by visit gaps',
  ],
  'education-institutions': [
    'Admissions, fee collection and transport routing',
    'Attendance, timetables and parent communication',
    'Batch and coaching schedule management',
    'Placement, alumni and campus operations',
  ],
  'retail-commercial': [
    'Bills, barcodes, returns and stock across counters',
    'High-value item traceability for jewellery and optics',
    'Property listings, enquiries and documentation',
    'Workshop bays, service jobs and parts consumption',
    'Fleet dispatch, route planning and driver allocation',
  ],
  'professional-services': [
    'Matter and case tracking with document deadlines',
    'Ledger, filing and compliance calendars',
    'Campaign delivery, budgets and creative approvals',
    'Site progress, drawings, snagging and contractor billing',
    'Policy issuance, renewals and claim workflows',
  ],
  'enterprise-business': [
    'Multi-branch operations and standard operating procedures',
    'Employee lifecycle, payroll inputs and org planning',
    'Ledgers, reconciliation and management reporting',
    'Pipeline, proposals, contracts and renewals',
    'Vendor sourcing, purchase orders and approvals',
  ],
  'marketing-ecommerce': [
    'Multi-channel campaigns with a unified audience',
    'Content calendar, approvals and community management',
    'Catalogue, cart, checkout and order fulfilment',
    'Lead capture, scoring and handoff to sales',
    'Attribution across ads, organic and referral',
  ],
  'ai-intelligence': [
    'Natural-language querying over operational data',
    'Document extraction, classification and validation',
    'Agentic workflows with approvals and audit trails',
    'Content generation grounded in your own documents',
  ],
  'cybersecurity-infrastructure': [
    'Identity federation and least-privilege access',
    'Device posture and offboarding automation',
    'Encrypted backup with tested restoration',
    'Continuous monitoring and anomaly alerting',
    'Immutable audit trails for regulated processes',
  ],
  'education-productivity': [
    'Course authoring, enrolment and certification',
    'Secure assessments with proctoring and analytics',
    'Mentorship matching and cohort scheduling',
    'Forms, feedback and internal documentation',
  ],
  'advanced-platforms': [
    'A business operating system spanning every product',
    'Composable APIs and an identity layer for everything',
    'No-code automation across systems',
    'An application builder for bespoke internal tools',
    'Business intelligence over the whole ecosystem',
  ],
};

export default function Industries() {
  return (
    <>
      <section className="pagehead">
        <span className="pagehead__glow" aria-hidden="true" />
        <div className="shell pagehead__inner">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevronRight" size={12} strokeWidth={2} />
            <span>Industries We Serve</span>
          </div>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            Industries we serve
          </span>
          <h1 className="h1 pagehead__title">
            Twelve industries.
            <br />
            <span className="grad-text">One operating model.</span>
          </h1>
          <p className="lede pagehead__body">
            Belqora serves businesses whose day-to-day is genuinely different — a clinic, a cloud
            kitchen, a coaching institute, a workshop bay, an enterprise finance floor — and gives
            each of them software shaped like their work, on one shared platform.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="industries">
            {categories.map((c, i) => (
              <Reveal key={c.id} delay={Math.min(i, 8) * 0.05}>
                <article className="indrow" style={{ '--accent': c.accent }}>
                  <div className="indrow__side">
                    <IconBadge icon={c.icon} accent={c.accent} size={48} />
                    <span className="indrow__num">
                      {String(i + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}
                    </span>
                    <h2 className="indrow__title">{c.title}</h2>
                    <p className="indrow__blurb">{c.blurb}</p>
                    <Link to={`/products?c=${c.id}`} className="link-arrow" style={{ marginTop: 16 }}>
                      {c.products.length} products
                      <Icon name="arrowRight" size={15} strokeWidth={2} />
                    </Link>
                  </div>
                  <div className="indrow__main">
                    <div className="indrow__uses">
                      {(USE_CASES[c.id] || []).map((u, ui) => (
                        <motion.span
                          key={u}
                          className="indrow__use"
                          initial={{ opacity: 0, x: 18 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: ui * 0.06, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <i />
                          {u}
                        </motion.span>
                      ))}
                    </div>
                    <div className="indrow__products">
                      {c.products.map((p) => (
                        <span className="indrow__product" key={p.name}>
                          {p.name}
                          <em>{p.desc}</em>
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <SectionHead
            eyebrow="One platform underneath"
            title="Different days."
            accent="Same foundation."
            body="Each vertical gets its own product with its own domain model. All of them inherit identity, tenancy, documents, notifications, analytics and intelligence from the Belqora core — so a new vertical takes months, not years."
          />
        </div>
      </section>
    </>
  );
}
