/**
 * BELQORA PRODUCT ECOSYSTEM
 * ---------------------------------------------------------------------------
 * 12 categories · 101 project entries.
 * Names and descriptors are preserved EXACTLY as supplied in the
 * "Belqora • Consolidated Website Development Brief" (Belvo Ventures Group).
 *
 * Every entry is a CONCEPTUAL REPRESENTATION. No product is currently
 * available for purchase — statuses are explicitly marked.
 */

export const STATUS = {
  development: 'In Development',
  planned: 'Planned',
};

/** @type {{id:string,title:string,short:string,accent:string,icon:string,blurb:string,products:{name:string,desc:string,status:string}[]}[]} */
export const categories = [
  {
    id: 'healthcare',
    title: 'Healthcare & Clinics',
    short: 'Healthcare',
    accent: '#2dd4bf',
    icon: 'cross',
    blurb:
      'Clinical and diagnostic operations unified — from the front desk to the lab bench, every workflow in one regulated-ready record.',
    products: [
      { name: 'Oralix', desc: 'Dental Clinic Management', status: STATUS.development },
      { name: 'Mednexa', desc: 'Hospital Management', status: STATUS.development },
      { name: 'Labora', desc: 'Diagnostic Labs', status: STATUS.development },
      { name: 'Pharmiq', desc: 'Pharmacy Management', status: STATUS.planned },
      { name: 'Clinova', desc: 'Multi-Speciality Clinics', status: STATUS.planned },
    ],
  },
  {
    id: 'food-hospitality',
    title: 'Food, Café & Hospitality',
    short: 'Food & Hospitality',
    accent: '#fb923c',
    icon: 'utensils',
    blurb:
      'From a single counter to a multi-property group — table service, kitchen throughput, room inventory and guest history in one place.',
    products: [
      { name: 'Servora', desc: 'Restaurant Management', status: STATUS.development },
      { name: 'Cafely', desc: 'Café Management', status: STATUS.development },
      { name: 'Kitchora', desc: 'Cloud Kitchens', status: STATUS.planned },
      { name: 'Staylio', desc: 'Hotels & Resorts', status: STATUS.planned },
      { name: 'Bakeza', desc: 'Bakery Management', status: STATUS.planned },
    ],
  },
  {
    id: 'beauty-wellness',
    title: 'Beauty, Fitness & Wellness',
    short: 'Beauty & Wellness',
    accent: '#f472b6',
    icon: 'sparkle',
    blurb:
      'Appointments, memberships, stylists, therapists and retention — built for the business side of every chair, bed and studio.',
    products: [
      { name: 'Glamora', desc: 'Salon Management', status: STATUS.development },
      { name: 'Wellza', desc: 'Spa Management', status: STATUS.planned },
      { name: 'Fitora', desc: 'Gym Management', status: STATUS.planned },
      { name: 'Yogiva', desc: 'Yoga Studios', status: STATUS.planned },
    ],
  },
  {
    id: 'education-institutions',
    title: 'Education & Institutions',
    short: 'Education',
    accent: '#818cf8',
    icon: 'cap',
    blurb:
      'A single academic record that follows a learner from preschool admission through college placement.',
    products: [
      { name: 'Eduvia', desc: 'School ERP', status: STATUS.development },
      { name: 'Mentora', desc: 'Coaching Institutes', status: STATUS.development },
      { name: 'Campusly', desc: 'Colleges', status: STATUS.planned },
      { name: 'Kiddora', desc: 'Preschools & Daycare', status: STATUS.planned },
    ],
  },
  {
    id: 'retail-commercial',
    title: 'Retail & Commercial',
    short: 'Retail & Commerce',
    accent: '#34d399',
    icon: 'bag',
    blurb:
      'Nine distinct retail motions — from a jewellery counter to a workshop bay — each with stock, billing and service workflows of its own.',
    products: [
      { name: 'Shopora', desc: 'Retail Stores', status: STATUS.development },
      { name: 'Boutiq', desc: 'Boutiques', status: STATUS.development },
      { name: 'Jewelix', desc: 'Jewellery Stores', status: STATUS.planned },
      { name: 'Optiq', desc: 'Optical Stores', status: STATUS.planned },
      { name: 'Propora', desc: 'Real Estate', status: STATUS.planned },
      { name: 'Autozen', desc: 'Automobiles', status: STATUS.planned },
      { name: 'Garagaza', desc: 'Workshops', status: STATUS.planned },
      { name: 'Fleetora', desc: 'Logistics', status: STATUS.planned },
      { name: 'Laundrix', desc: 'Laundry', status: STATUS.planned },
    ],
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    short: 'Professional Services',
    accent: '#60a5fa',
    icon: 'scales',
    blurb:
      'Matter management, ledgers, campaigns, blueprints, site boards, engagements, itineraries and policies — the paperwork of every expert firm.',
    products: [
      { name: 'Legora', desc: 'Law Firms', status: STATUS.development },
      { name: 'Acctora', desc: 'CA Firms', status: STATUS.development },
      { name: 'Agencyx', desc: 'Marketing Agencies', status: STATUS.planned },
      { name: 'Archiva', desc: 'Architecture', status: STATUS.planned },
      { name: 'Buildora', desc: 'Construction', status: STATUS.planned },
      { name: 'Consultiq', desc: 'Consulting', status: STATUS.planned },
      { name: 'Travelio', desc: 'Travel Agencies', status: STATUS.planned },
      { name: 'Insurix', desc: 'Insurance', status: STATUS.planned },
    ],
  },
  {
    id: 'enterprise-business',
    title: 'Enterprise Business',
    short: 'Enterprise Business',
    accent: '#22d3ee',
    icon: 'building',
    blurb:
      'The operating core for the modern enterprise — operations, people, money, pipeline, documents, compliance and data.',
    products: [
      { name: 'Operiq', desc: 'Operations', status: STATUS.development },
      { name: 'Humexa', desc: 'HRMS', status: STATUS.development },
      { name: 'Fintrix', desc: 'Finance', status: STATUS.development },
      { name: 'Clientiq', desc: 'CRM', status: STATUS.development },
      { name: 'Synaptiq', desc: 'AI Intelligence', status: STATUS.planned },
      { name: 'Vaultiq', desc: 'Documents', status: STATUS.planned },
      { name: 'Complyra', desc: 'Compliance', status: STATUS.planned },
      { name: 'Datavanta', desc: 'Analytics', status: STATUS.planned },
      { name: 'Dealzen', desc: 'Sales', status: STATUS.planned },
      { name: 'Procura', desc: 'Procurement', status: STATUS.planned },
      { name: 'Attendix', desc: 'Attendance', status: STATUS.planned },
    ],
  },
  {
    id: 'marketing-ecommerce',
    title: 'Marketing & E-commerce',
    short: 'Marketing & Commerce',
    accent: '#e879f9',
    icon: 'megaphone',
    blurb:
      'Reach, content, commerce and the measurement loop — one connected chain from impression to fulfilled order.',
    products: [
      { name: 'Marketly', desc: 'Marketing', status: STATUS.development },
      { name: 'Socialza', desc: 'Social Media', status: STATUS.development },
      { name: 'Cartivo', desc: 'E-commerce', status: STATUS.development },
      { name: 'Belvo Leads', desc: 'Lead Management', status: STATUS.planned },
      { name: 'Belvo Ads', desc: 'Ads Analytics', status: STATUS.planned },
      { name: 'Belvo Review', desc: 'Reviews', status: STATUS.planned },
      { name: 'Belvo Creator', desc: 'Influencers', status: STATUS.planned },
      { name: 'Belvo Campaign', desc: 'Campaigns', status: STATUS.planned },
      { name: 'Delvo Orders', desc: 'Orders', status: STATUS.planned },
      { name: 'Belvo Analytics', desc: 'Analytics', status: STATUS.planned },
    ],
  },
  {
    id: 'ai-intelligence',
    title: 'AI & Artificial Intelligence',
    short: 'AI & Intelligence',
    accent: '#a78bfa',
    icon: 'brain',
    blurb:
      'Assistants, agents, vision, research and generation — intelligence that plugs into every other Belqora product.',
    products: [
      { name: 'Cognexa', desc: 'AI Assistant', status: STATUS.development },
      { name: 'Aivora', desc: 'AI Assistant', status: STATUS.development },
      { name: 'Cartivo', desc: 'Analytics', status: STATUS.planned },
      { name: 'Knowza', desc: 'Knowledge Base', status: STATUS.planned },
      { name: 'Belvo Writer', desc: 'Writing', status: STATUS.planned },
      { name: 'Belvo Recruit', desc: 'Hiring', status: STATUS.planned },
      { name: 'Belvo Vision', desc: 'Vision', status: STATUS.planned },
      { name: 'Belvo Query', desc: 'Analytics', status: STATUS.planned },
      { name: 'Belvo Agent', desc: 'AI Agent', status: STATUS.planned },
      { name: 'Belvo Research', desc: 'Research', status: STATUS.planned },
      { name: 'Belvo Translate', desc: 'Translation', status: STATUS.planned },
      { name: 'Belvo Audit', desc: 'Audit', status: STATUS.planned },
    ],
  },
  {
    id: 'cybersecurity-infrastructure',
    title: 'Cybersecurity & Infrastructure',
    short: 'Security & Infra',
    accent: '#38bdf8',
    icon: 'shield',
    blurb:
      'Identity, access, backup, monitoring, cloud and audit trail — the trust substrate the rest of the ecosystem runs on.',
    products: [
      { name: 'Shieldra', desc: 'Security', status: STATUS.development },
      { name: 'Secureon', desc: 'Enterprise Security', status: STATUS.development },
      { name: 'Access', desc: 'Access Control', status: STATUS.planned },
      { name: 'Backup', desc: 'Backup Management', status: STATUS.planned },
      { name: 'Monitor', desc: 'Monitoring', status: STATUS.planned },
      { name: 'Cloud', desc: 'Cloud Management', status: STATUS.planned },
      { name: 'Verify', desc: 'Verification', status: STATUS.planned },
      { name: 'AuditTrail', desc: 'Tracking', status: STATUS.planned },
      { name: 'DevOps', desc: 'DevOps', status: STATUS.planned },
    ],
  },
  {
    id: 'education-productivity',
    title: 'Education & Productivity',
    short: 'Learning & Productivity',
    accent: '#a3e635',
    icon: 'book',
    blurb:
      'Learning, assessment, certification, scheduling and collaboration — the daily working surface for teams and students alike.',
    products: [
      { name: 'Belvo LMS', desc: 'Learning', status: STATUS.development },
      { name: 'Belvo Exam', desc: 'Exams', status: STATUS.development },
      { name: 'Belvo Certify', desc: 'Certificates', status: STATUS.planned },
      { name: 'Belvo Quiz', desc: 'Quizzes', status: STATUS.planned },
      { name: 'Belvo Mentor', desc: 'Mentorship', status: STATUS.planned },
      { name: 'Belvo Schedule', desc: 'Scheduling', status: STATUS.planned },
      { name: 'Belvo Forms', desc: 'Forms', status: STATUS.planned },
      { name: 'Belvo Feedback', desc: 'Feedback', status: STATUS.planned },
      { name: 'Belvo Wiki', desc: 'Documentation', status: STATUS.planned },
      { name: 'Belvo Connect', desc: 'Collaboration', status: STATUS.planned },
    ],
  },
  {
    id: 'advanced-platforms',
    title: 'Advanced Business Platforms',
    short: 'Advanced Platforms',
    accent: '#fb7185',
    icon: 'cube',
    blurb:
      'The strategic layer — the business operating system, APIs, identity, automation and the studio that builds on top of them.',
    products: [
      { name: 'Bizora', desc: 'Business Management', status: STATUS.development },
      { name: 'Ventrio', desc: 'Growth', status: STATUS.development },
      { name: 'Nexora', desc: 'Enterprise', status: STATUS.development },
      { name: 'Orvanta', desc: 'Business Intelligence', status: STATUS.planned },
      { name: 'Qubiq', desc: 'Developer Tools', status: STATUS.planned },
      { name: 'Vyntra', desc: 'Automation', status: STATUS.planned },
      { name: 'Datrix', desc: 'Data Management', status: STATUS.planned },
      { name: 'Belvo OS', desc: 'Business Operating System', status: STATUS.planned },
      { name: 'Belvo API', desc: 'APIs', status: STATUS.planned },
      { name: 'Belvo ID', desc: 'Identity', status: STATUS.planned },
      { name: 'Belvo Automate', desc: 'No-code Automation', status: STATUS.planned },
      { name: 'Belvo Studio', desc: 'Application Builder', status: STATUS.planned },
      { name: 'Belvo Contract', desc: 'Contracts', status: STATUS.planned },
      { name: 'Belvo Notify', desc: 'Notifications', status: STATUS.planned },
    ],
  },
];

export function slugify(s) {
  return s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * A handful of product names repeat across categories (e.g. "Cartivo" is listed
 * under Marketing & E-commerce and again under AI & Artificial Intelligence).
 * Names are preserved exactly as supplied; only the internal URL slug is made
 * unique so both entries remain reachable.
 */
const nameCounts = categories.reduce((acc, c) => {
  c.products.forEach((p) => {
    acc[p.name] = (acc[p.name] || 0) + 1;
  });
  return acc;
}, {});

export function buildSlug(name, categoryId) {
  const base = slugify(name);
  return nameCounts[name] > 1 ? `${base}-${categoryId}` : base;
}

/** Attach category context to a raw product entry (name, desc, status). */
export function decorate(category, product) {
  return {
    ...product,
    category: category.title,
    categoryId: category.id,
    accent: category.accent,
    slug: buildSlug(product.name, category.id),
  };
}

/** Flat list of every project entry (101). */
export const allProducts = categories.flatMap((c) => c.products.map((p) => decorate(c, p)));

export const productCount = allProducts.length;

export function findProduct(slug) {
  return (
    allProducts.find((p) => p.slug === slug) ||
    allProducts.find((p) => slugify(p.name) === slug)
  );
}
