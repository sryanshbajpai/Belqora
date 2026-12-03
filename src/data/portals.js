/**
 * THE BELQORA PORTAL ECOSYSTEM
 * ---------------------------------------------------------------------------
 * Six portal environments. Everything here is a CONCEPTUAL REPRESENTATION —
 * no portal is currently live and no authentication or billing exists.
 */

export const centralPortal = {
  id: 'central',
  title: 'Central Customer Portal',
  tagline: 'One login for the entire ecosystem',
  accent: '#4aa3e6',
  description:
    'A single customer-facing surface where a business registers, discovers products, activates access, tracks subscriptions and manages support — the spine that ties every Belqora product to one account.',
  features: [
    { title: 'Customer registration & account management', icon: 'user' },
    { title: 'Product discovery', icon: 'compass' },
    { title: 'Product access', icon: 'key' },
    { title: 'Subscription overview', icon: 'layers' },
    { title: 'Billing and invoices', icon: 'card' },
    { title: 'Support management', icon: 'headset' },
    { title: 'Account settings', icon: 'sliders' },
  ],
  rows: ['Account', 'Products', 'Subscription', 'Billing', 'Support'],
  stat: '7 modules',
};

/** 26 representative product-specific portals named in the brief. */
export const productPortals = [
  { name: 'Oralix Clinic Portal', product: 'Oralix', category: 'Healthcare & Clinics' },
  { name: 'Mednexa Hospital Portal', product: 'Mednexa', category: 'Healthcare & Clinics' },
  { name: 'Labora Laboratory Portal', product: 'Labora', category: 'Healthcare & Clinics' },
  { name: 'Pharmiq Pharmacy Portal', product: 'Pharmiq', category: 'Healthcare & Clinics' },
  { name: 'Clinova Clinic Portal', product: 'Clinova', category: 'Healthcare & Clinics' },
  { name: 'Servora Restaurant Portal', product: 'Servora', category: 'Food, Café & Hospitality' },
  { name: 'Cafely Café Portal', product: 'Cafely', category: 'Food, Café & Hospitality' },
  { name: 'Kitchora Kitchen Portal', product: 'Kitchora', category: 'Food, Café & Hospitality' },
  { name: 'Staylio Hotel Portal', product: 'Staylio', category: 'Food, Café & Hospitality' },
  { name: 'Glamora Salon Portal', product: 'Glamora', category: 'Beauty, Fitness & Wellness' },
  { name: 'Wellza Spa Portal', product: 'Wellza', category: 'Beauty, Fitness & Wellness' },
  { name: 'Fitora Gym Portal', product: 'Fitora', category: 'Beauty, Fitness & Wellness' },
  { name: 'Eduvia School Portal', product: 'Eduvia', category: 'Education & Institutions' },
  { name: 'Mentora Coaching Portal', product: 'Mentora', category: 'Education & Institutions' },
  { name: 'Campusly College Portal', product: 'Campusly', category: 'Education & Institutions' },
  { name: 'Kiddora Preschool Portal', product: 'Kiddora', category: 'Education & Institutions' },
  { name: 'Shopora Retail Portal', product: 'Shopora', category: 'Retail & Commercial' },
  { name: 'Legora Legal Portal', product: 'Legora', category: 'Professional Services' },
  { name: 'Acctora CA Portal', product: 'Acctora', category: 'Professional Services' },
  { name: 'Humexa HR Portal', product: 'Humexa', category: 'Enterprise Business' },
  { name: 'Clientiq CRM Portal', product: 'Clientiq', category: 'Enterprise Business' },
  { name: 'Operiq Operations Portal', product: 'Operiq', category: 'Enterprise Business' },
  { name: 'Fintrix Finance Portal', product: 'Fintrix', category: 'Enterprise Business' },
  { name: 'Belvo LMS Portal', product: 'Belvo LMS', category: 'Education & Productivity' },
  { name: 'Belvo Studio Portal', product: 'Belvo Studio', category: 'Advanced Business Platforms' },
  { name: 'Belvo OS Portal', product: 'Belvo OS', category: 'Advanced Business Platforms' },
];

export const adminPortals = [
  {
    id: 'super-admin',
    title: 'Super Admin Portal',
    accent: '#fb7185',
    kicker: 'C',
    description:
      'A centralised administrative environment envisioned for managing the complete Belqora ecosystem — tenant provisioning, product enablement, entitlements, telemetry and platform-wide configuration from one control plane.',
    features: [
      'Tenant & organisation provisioning',
      'Product enablement & entitlements',
      'Global configuration and feature flags',
      'Platform-wide telemetry and audit',
      'Billing plan governance',
      'Role and permission matrix',
    ],
  },
  {
    id: 'product-admin',
    title: 'Product Admin Portals',
    accent: '#e879f9',
    kicker: 'D',
    description:
      'Individual administration environments for specialised products — each product ships with an admin surface tuned to its own domain model, rather than forcing every vertical into one generic console.',
    features: [
      'Vertical-specific schema and fields',
      'Per-product catalogue and pricing',
      'Product-scoped roles and permissions',
      'Domain-specific reporting surfaces',
      'Feature and workflow configuration',
      'Migration and import tooling',
    ],
  },
  {
    id: 'employee',
    title: 'Employee & Internal Management Portal',
    accent: '#a3e635',
    kicker: 'E',
    description:
      'An internal platform for the Belqora and Belvo Ventures Group teams — the place where work is assigned, tracked and reported across the group.',
    features: [
      'Employee management',
      'Task allocation',
      'Attendance',
      'Internal reporting',
      'Team coordination',
      'Operational management',
    ],
  },
  {
    id: 'enterprise',
    title: 'Business & Enterprise Portals',
    accent: '#4aa3e6',
    kicker: 'F',
    description:
      'Specialised digital environments for businesses, organisations and enterprise customers — deployment shapes that scale from a single outlet to a multi-entity enterprise.',
    features: [
      'Multi-branch & multi-entity rollups',
      'Enterprise SSO and directory sync',
      'Group-level consolidation reporting',
      'Advanced approval hierarchies',
      'Custom workflow and policy engine',
      'Dedicated environment provisioning',
    ],
  },
];

export const portalEcosystem = [centralPortal, ...adminPortals];
