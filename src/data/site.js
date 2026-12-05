export const brand = {
  name: 'Belqora',
  parent: 'Belvo Ventures Group',
  parentShort: 'BVG',
  tagline: 'One Ecosystem. Every Industry. Smarter Operations.',
  industry: 'SaaS, Technology, Artificial Intelligence, Enterprise Software & Digital Innovation',
  location: 'Mumbai, India',
  address:
    'Resource Workspace, HMG House, Plot Number 33, MIDC Central Road, Chakala Industrial Area, MIDC, Andheri East, Mumbai, Maharashtra',
  domain: 'belvo.buzz',
  email: 'belqora@bvg.com',
  press: 'belqora@bvg.com',
  linkedin: 'https://www.linkedin.com/company/belvo.buzz/',
};

/** Reference-image headline structure: eyebrow / line 1 / gradient line 2 */
export const heroCopy = {
  eyebrow: 'Belvo Ventures Group  /  SaaS  /  AI  /  Enterprise',
  line1: 'One Ecosystem.',
  line2: 'Every Industry.',
  body:
    'Belqora is a multi-industry technology ecosystem under Belvo Ventures Group — 101 software products across 12 categories, one portal ecosystem, and a shared intelligence layer. Built for businesses that refuse to run on fragments.',
  script: 'Smarter\nOperations',
};

export const heroStats = [
  { value: '100+', label: 'Products', sub: 'multi-industry suite', icon: 'cube' },
  { value: '15+', label: 'Categories', sub: 'vertical & core layers', icon: 'grid' },
  { value: '25+', label: 'Portals', sub: 'dedicated environments', icon: 'layers' },
  { value: '50+', label: 'Platforms', sub: 'ecosystem integrations', icon: 'network' },
];

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Ecosystem', to: '/ecosystem', mega: 'ecosystem' },
  { label: 'Products', to: '/products', mega: 'products' },
  { label: 'Portals', to: '/portals' },
  { label: 'AI & Innovation', to: '/ai-innovation' },
  { label: 'Blog', to: '/blog' },
  { label: 'Careers', to: '/careers' },
];

export const megaMenus = {
  ecosystem: {
    columns: [
      {
        title: 'The Company',
        items: [
          { label: 'About Belqora', to: '/about', desc: 'Who we are and how we build' },
          { label: 'Our Vision', to: '/vision', desc: 'Where the ecosystem is going' },
          { label: 'AI & Innovation', to: '/ai-innovation', desc: 'The intelligence layer' },
        ],
      },
      {
        title: 'The Ecosystem',
        items: [
          { label: 'Our Ecosystem', to: '/ecosystem', desc: '12 categories, 101 products' },
          { label: 'Industries We Serve', to: '/industries', desc: 'Where Belqora operates' },
          { label: 'Connected Business Ecosystem', to: '/connected-ecosystem', desc: '20 categories · 40 platforms' },
        ],
      },
      {
        title: 'Join Belqora',
        items: [
          { label: 'Careers', to: '/careers', desc: 'Open roles & culture' },
          { label: 'Contact Us', to: '/contact', desc: 'Talk to the team' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Belvo Ventures Group',
      title: 'One Ecosystem. Every Industry. Smarter Operations.',
      body: 'A complete multi-industry technology ecosystem — 101 products, 12 categories, one portal layer.',
      to: '/about',
      cta: 'Read the brief',
    },
  },
  products: {
    columns: [
      {
        title: 'Verticals',
        items: [
          { label: 'Healthcare & Clinics', to: '/products?c=healthcare', desc: '5 products' },
          { label: 'Food, Café & Hospitality', to: '/products?c=food-hospitality', desc: '5 products' },
          { label: 'Beauty, Fitness & Wellness', to: '/products?c=beauty-wellness', desc: '4 products' },
          { label: 'Education & Institutions', to: '/products?c=education-institutions', desc: '4 products' },
          { label: 'Retail & Commercial', to: '/products?c=retail-commercial', desc: '9 products' },
          { label: 'Professional Services', to: '/products?c=professional-services', desc: '8 products' },
        ],
      },
      {
        title: 'Platforms',
        items: [
          { label: 'Enterprise Business', to: '/products?c=enterprise-business', desc: '11 products' },
          { label: 'Marketing & E-commerce', to: '/products?c=marketing-ecommerce', desc: '10 products' },
          { label: 'AI & Artificial Intelligence', to: '/products?c=ai-intelligence', desc: '12 products' },
          { label: 'Cybersecurity & Infrastructure', to: '/products?c=cybersecurity-infrastructure', desc: '9 products' },
          { label: 'Education & Productivity', to: '/products?c=education-productivity', desc: '10 products' },
          { label: 'Advanced Business Platforms', to: '/products?c=advanced-platforms', desc: '14 products' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Product Catalogue',
      title: '101 products. One catalogue.',
      body: 'Every project in the Belqora ecosystem, organised across twelve categories.',
      to: '/products',
      cta: 'Browse all',
    },
  },
};

export const footerNav = [
  {
    title: 'Company',
    links: [
      { label: 'About Belqora', to: '/about' },
      { label: 'Our Vision', to: '/vision' },
      { label: 'Careers', to: '/careers' },
      { label: 'Blog', to: '/blog' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    title: 'Ecosystem',
    links: [
      { label: 'Our Ecosystem', to: '/ecosystem' },
      { label: 'Industries We Serve', to: '/industries' },
      { label: 'Our Products', to: '/products' },
      { label: 'Portal Ecosystem', to: '/portals' },
      { label: 'Connected Business Ecosystem', to: '/connected-ecosystem' },
    ],
  },
  {
    title: 'Intelligence',
    links: [
      { label: 'AI & Innovation', to: '/ai-innovation' },
      {label: 'Cognexa', to: '/products/cognexa' },
      { label: 'Belvo Agent', to: '/products/belvo-agent' },
      { label: 'Belvo OS', to: '/products/belvo-os' },
    ],
  },
];

/**
 * Items flagged for confirmation per the brief's final instructions.
 * These are surfaced on the site (About → Brand Integrity) and in
 * BELQORA-DELIVERABLES.md. Nothing has been silently renamed.
 */
export const brandFlags = [
  {
    type: 'Duplicate product name',
    title: 'Cartivo appears in two categories',
    detail:
      'Listed as "Cartivo — E-commerce" under Marketing & E-commerce, and as "Cartivo — Analytics" under AI & Artificial Intelligence. Both entries are shown as supplied; neither has been renamed or merged.',
    ask: 'Confirm whether these are one product with two capabilities, or two distinct products sharing a name.',
  },
  {
    type: 'Duplicate reference platform',
    title: 'HubSpot appears in two ecosystem categories',
    detail:
      'Listed under CRM — Customer Relationship Management and again under Marketing Automation. Both placements are preserved as supplied.',
    ask: 'Confirm whether HubSpot should appear in both categories, or only one.',
  },
  {
    type: 'Overlapping positioning',
    title: 'Analytics appears across three products',
    detail:
      '"Datavanta — Analytics" (Enterprise Business), "Belvo Analytics — Analytics" (Marketing & E-commerce) and "Belvo Query — Analytics" (AI & Artificial Intelligence) describe overlapping capability.',
    ask: 'Confirm the intended boundary between enterprise BI, marketing analytics and conversational analytics.',
  },
  {
    type: 'Generic naming',
    title: 'Five cybersecurity products use platform-generic names',
    detail:
      'Access — Access Control, Backup — Backup Management, Monitor — Monitoring, Cloud — Cloud Management, Verify — Verification are preserved exactly as supplied, though the names collide with common product categories.',
    ask: 'Confirm these remain as-is, or supply approved brand-qualified names.',
  },
  {
    type: 'Scope note',
    title: 'About vs. Our Products',
    detail:
      'The brief asks the About section to showcase all 101 entries while also listing "Our Products" as a separate page. We surface the full catalogue on both: About carries the complete ecosystem index, and Our Products provides the filterable catalogue view.',
    ask: 'Confirm this split is acceptable, or direct the full catalogue to one page only.',
  },
];

export const disclosure =
  'All Belqora products, portals and platforms shown on this website are conceptual representations created for the Belvo Ventures Group corporate website. Nothing described here is currently available for purchase, and no third-party integration described is operational.';
