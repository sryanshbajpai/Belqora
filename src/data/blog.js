export const posts = [
  {
    slug: 'one-ecosystem-every-industry',
    title: 'One Ecosystem. Every Industry. Smarter Operations.',
    excerpt:
      'Why 101 products under one brand is not fragmentation — and how a shared platform layer turns vertical depth into compounding advantage.',
    category: 'Ecosystem',
    date: '2026-12-01',
    read: '7 min',
    author: 'Belqora Editorial',
    cover: '/images/blog-ecosystem.jpg',
    body: [
      'Most vertical software companies pick an industry and go deep. Belqora does the opposite: go deep in twelve industries, then build the layer that makes all of it compound.',
      'The catalogue runs from Oralix in a dental clinic to Belvo OS at the strategic centre. Between those two poles sit 99 other products — each solving a specific operational problem for a specific kind of business. The instinct is to call that sprawl. It is closer to a grid.',
      'A grid has shared foundations. Identity is solved once and reused by every product. The intelligence layer is trained once and queried everywhere. Documentation, compliance, notifications and analytics are infrastructure rather than features. When a product ships, it inherits all of it.',
      'That is what "Smarter Operations" means in the tagline. It is not a slogan about being clever. It is a description of what happens when operating software stops being a series of separate databases.',
      'The Portal Ecosystem is the visible half of this idea. Twenty-six product-specific portals are already named and mapped. The other half is invisible and more important: the shared services underneath them, which is where most of the engineering leverage actually lives.',
      'Over the coming phases we will publish more detail on each vertical — the operating problems, the workflows, the shape of the data. For now, the map is the message: one ecosystem, every industry, and a platform that gets smarter with every product added to it.',
    ],
  },
  {
    slug: 'designing-the-belvo-agent-layer',
    title: 'Designing the Belvo Agent Layer',
    excerpt:
      'Belvo Agent, Belvo Writer, Belvo Query, Belvo Vision — a look at how the AI category is being composed as a set of composable capabilities rather than a single chatbot.',
    category: 'AI & Innovation',
    date: '2026-11-24',
    read: '6 min',
    author: 'Belqora AI Practice',
    cover: '/images/blog-ai.jpg',
    body: [
      'The AI & Artificial Intelligence category holds twelve entries. Read as a list, it looks redundant — two assistants, three analytics products, a writing tool, a vision tool. Read as a stack, it is coherent.',
      'The bottom of the stack is understanding: Belvo Vision interprets documents, images and screens; Knowza holds the retrieval layer that grounds every answer; Cartivo and Belvo Query turn questions into numbers and numbers into decisions.',
      'The middle is generation and action: Belvo Writer produces, Belvo Recruit screens, Belvo Research investigates, Belvo Translate carries meaning across languages, Belvo Audit checks the output against a rule set.',
      'The top is agency: Belvo Agent orchestrates the rest. Cognexa and Aivora provide the assistant surfaces — one built for operators, one for knowledge work — that make the stack legible to people who do not think in APIs.',
      'The important design decision is that none of this is a separate product family. Belvo Agent does not know about clinic management or hotel operations. It knows about tools, documents, data and permission. The verticals stay vertical; the intelligence stays horizontal.',
      'We think that is the only way AI survives contact with regulated, physical, badly-documented businesses. The intelligence has to be a capability, not a product you have to buy separately.',
    ],
  },
  {
    slug: 'portal-ecosystem-blueprint',
    title: 'Inside the Portal Ecosystem Blueprint',
    excerpt:
      'Central Customer Portal, 26 product portals, four administrative environments — how the Belqora access layer is structured and why it matters.',
    category: 'Product',
    date: '2026-11-17',
    read: '8 min',
    author: 'Belqora Platform Team',
    cover: '/images/blog-portal.jpg',
    body: [
      'A portal is a promise: this is the place where a specific person does a specific job. Belqora plans six kinds of portal, and they are not variations of each other.',
      'The Central Customer Portal is the commercial and identity spine — registration, account management, product discovery, product access, subscription overview, billing and invoices, support management, and account settings. It is the only place a customer has to think about "my Belqora account".',
      'Product-specific portals are where the work happens. An Oralix Clinic Portal looks nothing like a Belvo LMS Portal, because the jobs are different. They share the identity layer, the design language and the platform services — nothing else.',
      'Then there are four administrative environments. The Super Admin Portal governs the ecosystem itself: tenants, entitlements, global configuration, platform-wide telemetry. Product Admin Portals are vertical-specific consoles. The Employee & Internal Management Portal covers employee management, task allocation, attendance, internal reporting, team coordination and operational management. And Business & Enterprise Portals are the scale-up environments for multi-branch and multi-entity customers.',
      'None of these portals is live. They are the blueprint — but a blueprint specific enough that engineering can start from it, which is more than most ecosystem announcements ever offer.',
    ],
  },
  {
    slug: 'why-we-built-belqora',
    title: 'Why We Built Belqora',
    excerpt:
      'A note from Belvo Ventures Group on the founding logic behind a multi-industry ecosystem company — and the problem it was created to solve.',
    category: 'Company',
    date: '2026-11-09',
    read: '5 min',
    author: 'Belvo Ventures Group',
    cover: '/images/office/studio-floor.jpg',
    body: [
      'Every mid-market business runs on a patchwork. A clinic management system here, a billing tool there, spreadsheets in between, and a separate login for each. Every handover between them loses context.',
      'We built Belqora to remove the patchwork. Not to replace it with one giant application — nothing that broad survives contact with reality — but to build the shared layer that lets specialised systems behave like one system.',
      'That means a real investment in identity, data, intelligence and the portal layer. It also means a long build, sequenced by vertical, with each product standing on its own before it plugs into the whole.',
      'Belqora is a Belvo Ventures Group company. We intend to be around for a long time, and the only way to do that is to build things that make our customers measurably better at what they already do.',
    ],
  },
  {
    slug: 'twelve-categories-explained',
    title: 'Twelve Categories, Explained',
    excerpt:
      'A guided tour through the Belqora product taxonomy — why the categories are drawn where they are, and how the boundaries work.',
    category: 'Products',
    date: '2026-10-30',
    read: '6 min',
    author: 'Belqora Product Council',
    cover: '/images/blog-portal.jpg',
    body: [
      'The twelve categories are not a taxonomy for its own sake. Each one groups products that share a vocabulary of data, a rhythm of work and a set of constraints.',
      'Healthcare & Clinics groups Oralix, Mednexa, Labora, Pharmiq and Clinova because they all describe the same underlying event — a person receiving care — from different stations in the building.',
      'Food, Café & Hospitality and Beauty, Fitness & Wellness are separate for a practical reason: the customer is buying time in one and a result in the other, and the booking, billing and retention maths differ accordingly.',
      'Retail & Commercial carries nine products because retail is where the transaction model varies most — boutiques, jewellery, optical, real estate, automobiles, workshops, logistics, laundry. Splitting them would have been tidier and less useful.',
      'Enterprise Business, Advanced Business Platforms and AI & Artificial Intelligence are the horizontal layers: what every vertical needs, what every platform needs, and what every platform will increasingly ask of.',
      'A taxonomy earns its keep when a customer can guess which box a problem lives in. Ours is built so that they can.',
    ],
  },
  {
    slug: 'connected-ecosystem-positioning',
    title: 'How We Position the Connected Business Ecosystem',
    excerpt:
      'We reference 40 platforms across 20 categories. This is about interoperability intent — not a claim of live integrations.',
    category: 'Strategy',
    date: '2026-10-18',
    read: '4 min',
    author: 'Belqora Strategy',
    cover: '/images/office/studio-boardroom.jpg',
    body: [
      'Belqora is not trying to replace the global software landscape. It is trying to sit alongside it.',
      'The Connected Business Ecosystem lists 20 categories — CRM, HRMS, payroll, accounting, expense management, project management, team communication, video meetings, email and calendars, file storage, customer support, sales automation, marketing automation, product analytics, engineering and code hosting, device and access management, recruiting, contracts and e-signature, business intelligence, and knowledge bases — with two reference platforms in each.',
      'These are ecosystem references and planned integration possibilities. To be explicit: no integration with any of them is currently operational, and none of these platforms is a Belqora product.',
      'What the list does is describe intent. Belqora is being designed so that it can meet the tools our customers already run, rather than asking them to rip and replace. The platform layer, the API surface and the identity model are where that intent has to be earned.',
    ],
  },
];

export const postCategories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];

export function findPost(slug) {
  return posts.find((p) => p.slug === slug);
}
