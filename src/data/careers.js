export const departments = [
  { name: 'Engineering', count: 8, icon: 'code', blurb: 'Product, platform, mobile and infrastructure teams across the vertical stack.' },
  { name: 'AI & Research', count: 4, icon: 'brain', blurb: 'The intelligence layer — models, evaluation, retrieval and agent orchestration.' },
  { name: 'Design', count: 3, icon: 'sparkle', blurb: 'Product design, design systems, motion and brand.' },
  { name: 'Product', count: 3, icon: 'compass', blurb: 'Vertical discovery, roadmap and go-to-market shaping.' },
  { name: 'Quality & Security', count: 2, icon: 'shield', blurb: 'Automated QA, penetration testing and compliance readiness.' },
  { name: 'Sales & Success', count: 5, icon: 'network', blurb: 'Founders, account executives, onboarding and customer success.' },
];

export const roles = [
  {
    id: 'eng-1',
    title: 'Senior Backend Engineer — Platform',
    dept: 'Engineering',
    type: 'Full-time',
    location: 'Mumbai · Hybrid',
    level: 'Senior',
    summary:
      'Build the shared services that every Belqora product runs on — identity, tenancy, documents, notifications and the event spine.',
    skills: ['Go', 'PostgreSQL', 'Kubernetes', 'Event-driven design'],
  },
  {
    id: 'eng-2',
    title: 'Full-Stack Engineer — Healthcare Vertical',
    dept: 'Engineering',
    type: 'Full-time',
    location: 'Mumbai · Hybrid',
    level: 'Mid',
    summary:
      'Ship Oralix, Mednexa, Labora, Pharmiq and Clinova — clinical workflows with real regulatory weight.',
    skills: ['TypeScript', 'React', 'Node.js', 'FHIR'],
  },
  {
    id: 'eng-3',
    title: 'Mobile Engineer — Android & iOS',
    dept: 'Engineering',
    type: 'Full-time',
    location: 'Remote (India)',
    level: 'Mid',
    summary:
      'Own the field applications our customers use on the floor, in the clinic and on the road.',
    skills: ['Kotlin', 'Swift', 'Offline-first sync'],
  },
  {
    id: 'ai-1',
    title: 'Applied AI Engineer — Agents',
    dept: 'AI & Research',
    type: 'Full-time',
    location: 'Mumbai · Hybrid',
    level: 'Senior',
    summary:
      'Build the Belvo Agent layer: tool use, permission-aware planning, evaluation and safe fallback.',
    skills: ['Python', 'LLM orchestration', 'Evaluation harnesses', 'RAG'],
  },
  {
    id: 'ai-2',
    title: 'ML Engineer — Document & Vision Intelligence',
    dept: 'AI & Research',
    type: 'Full-time',
    location: 'Remote (India)',
    level: 'Mid',
    summary:
      'Power Belvo Vision and Knowza with extraction, OCR, layout understanding and retrieval quality.',
    skills: ['PyTorch', 'OCR pipelines', 'Vector search'],
  },
  {
    id: 'ai-3',
    title: 'Research Engineer — Evaluation & Safety',
    dept: 'AI & Research',
    type: 'Full-time',
    location: 'Mumbai · Hybrid',
    level: 'Senior',
    summary:
      'Make reliability measurable — red teaming, grounding checks and audit trails for every generated output.',
    skills: ['Red teaming', 'Metrics design', 'Python'],
  },
  {
    id: 'ds-1',
    title: 'Senior Product Designer',
    dept: 'Design',
    type: 'Full-time',
    location: 'Mumbai · Hybrid',
    level: 'Senior',
    summary:
      'Own the Belqora design system and the vertical-specific patterns that make 101 products feel like one family.',
    skills: ['Design systems', 'Figma', 'Motion', 'Prototyping'],
  },
  {
    id: 'ds-2',
    title: '3D & Motion Designer',
    dept: 'Design',
    type: 'Full-time',
    location: 'Remote (India)',
    level: 'Mid',
    summary:
      'Craft the spatial language — WebGL scenes, transitions and the motion that carries the ecosystem identity.',
    skills: ['Three.js', 'GLSL', 'Motion design'],
  },
  {
    id: 'pr-1',
    title: 'Product Manager — Vertical Suite',
    dept: 'Product',
    type: 'Full-time',
    location: 'Mumbai · Hybrid',
    level: 'Senior',
    summary:
      'Own the roadmap for a category — Retail & Commercial, Professional Services or Enterprise Business.',
    skills: ['Discovery', 'Roadmapping', 'B2B SaaS'],
  },
  {
    id: 'qa-1',
    title: 'Security Engineer',
    dept: 'Quality & Security',
    type: 'Full-time',
    location: 'Remote (India)',
    level: 'Mid',
    summary:
      'Harden the platform layer — threat modelling, pen testing and the trust story we tell enterprise buyers.',
    skills: ['Threat modelling', 'Burp', 'AppSec'],
  },
  {
    id: 'sl-1',
    title: 'Founding Account Executive — SMB',
    dept: 'Sales & Success',
    type: 'Full-time',
    location: 'Mumbai · On-site',
    level: 'Mid',
    summary:
      'Take Belqora to clinics, cafés, retailers and workshops — the businesses the ecosystem was built for.',
    skills: ['B2B sales', 'SaaS selling', 'Founding team'],
  },
  {
    id: 'sl-2',
    title: 'Customer Success Lead — Enterprise Rollout',
    dept: 'Sales & Success',
    type: 'Full-time',
    location: 'Remote (India)',
    level: 'Mid',
    summary:
      'Guide multi-branch and enterprise customers through their first live deployment.',
    skills: ['Onboarding', 'Change management', 'Multi-tenant rollouts'],
  },
  {
    id: 'int-1',
    title: 'Full-Stack Engineering Intern',
    dept: 'Engineering',
    type: 'Internship',
    location: 'Mumbai · Hybrid',
    level: '6 Months · PPO Track',
    summary:
      'Build vertical product modules and shared portal components alongside senior Belqora engineers.',
    skills: ['React', 'Node.js / TypeScript', 'REST / Postgres'],
  },
  {
    id: 'int-2',
    title: 'AI & Agent Engineering Intern',
    dept: 'AI & Research',
    type: 'Internship',
    location: 'Mumbai · Hybrid',
    level: '6 Months · PPO Track',
    summary:
      'Work on Belvo Agent workflows, structured extraction pipelines and evaluation harnesses.',
    skills: ['Python', 'LLM Tool Calling', 'Evals & RAG'],
  },
  {
    id: 'int-3',
    title: 'Product Design (UI/UX) Intern',
    dept: 'Design',
    type: 'Internship',
    location: 'Mumbai · Hybrid',
    level: '3–6 Months',
    summary:
      'Craft vertical workflows, glassmorphic portal surfaces and reusable design tokens in Figma.',
    skills: ['Figma', 'Design Systems', 'Prototyping'],
  },
  {
    id: 'int-4',
    title: 'Growth & Ecosystem Operations Intern',
    dept: 'Sales & Success',
    type: 'Internship',
    location: 'Mumbai · On-site',
    level: '3–6 Months',
    summary:
      'Support vertical market research, product documentation, partner outreach and launch ops.',
    skills: ['SaaS Ops', 'Market Research', 'Communication'],
  },
];

export const benefits = [
  { title: 'Meaningful ownership', body: 'Equity participation for every full-time team member, with transparent vesting.', icon: 'sparkle' },
  { title: 'Learning budget', body: 'Annual budget for courses, conferences and certifications, plus internal guilds.', icon: 'cap' },
  { title: 'Health cover', body: 'Family health insurance, mental-health support and an annual wellness allowance.', icon: 'cross' },
  { title: 'Flexible hours', body: 'Core collaboration hours, with the rest of the day genuinely yours.', icon: 'clock' },
  { title: 'Hardware of choice', body: 'Your own machine and peripherals, refreshed every two years.', icon: 'cube' },
  { title: 'Family first', body: 'Paid parental leave and a return-to-work ramp that is actually planned.', icon: 'heart' },
];

export const values = [
  {
    title: 'Depth over breadth',
    body: 'Twelve categories only works if each one is genuinely solved. We would rather be excellent in fewer boxes than adequate in many.',
  },
  {
    title: 'One platform, many surfaces',
    body: 'Every product we ship must inherit the shared layer. If it cannot, we do not ship it.',
  },
  {
    title: 'Say the real thing',
    body: 'We publish what is built and what is planned. Conceptual is labelled conceptual — always.',
  },
  {
    title: 'Own the outcome',
    body: 'Small teams, full ownership, clear measures of success. No theatre, no handoffs into the void.',
  },
];

export const hiringProcess = [
  { step: 'Application', body: 'A short form and your CV. No cover letter theatre.' },
  { step: 'Intro call', body: '30 minutes with the hiring lead about the work and what you want from it.' },
  { step: 'Craft session', body: 'A paid, practical exercise close to the real role — reviewed together, in full.' },
  { step: 'Team conversations', body: 'Meet the people you would work with, and ask them the hard questions.' },
  { step: 'Offer', body: 'A clear package, a clear level, and a written plan for your first ninety days.' },
];

export const studioSpaces = [
  {
    src: '/images/office/studio-floor.jpg',
    title: 'Engineering & Product Floor',
    tag: 'Open Studio',
    caption: 'Sunlit workstations and dedicated team bays where the core platform and verticals are built.',
    wide: true,
  },
  {
    src: '/images/office/studio-boardroom.jpg',
    title: 'Strategy & Architecture Room',
    tag: 'Boardroom',
    caption: 'Architecture reviews, vertical deep-dives and partner walkthroughs.',
    wide: true,
  },
  {
    src: '/images/office/studio-pod.jpg',
    title: 'Collaboration Pod',
    tag: 'Team Room',
    caption: 'Glass-walled room for sprint planning, pair reviews and craft interviews.',
  },
  {
    src: '/images/office/studio-cabin.jpg',
    title: 'Focus Cabins',
    tag: 'Deep Work',
    caption: 'Quiet acoustic cabins for uninterrupted engineering and product design.',
  },
  {
    src: '/images/office/studio-cafe.jpg',
    title: 'Workstations & Coffee Bar',
    tag: 'Studio Bar',
    caption: 'Quick standups, espresso breaks and informal product demos.',
  },
  {
    src: '/images/office/studio-lounge.jpg',
    title: 'Lounge & Pantry',
    tag: 'Breakout',
    caption: 'Relaxed seating and shared pantry space between build sessions.',
  },
];
