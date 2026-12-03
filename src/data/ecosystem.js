/**
 * CONNECTED BUSINESS ECOSYSTEM
 * ---------------------------------------------------------------------------
 * 20 categories · 40 reference platforms.
 *
 * IMPORTANT: These are REFERENCE PLATFORMS and potential integration
 * ecosystems only. They are NOT Belqora-owned products, and no integration
 * with any of them is claimed to be operational.
 */

export const ecosystemCategories = [
  {
    title: 'CRM — Customer Relationship Management',
    blurb: 'Pipeline, contact and account management at the centre of the revenue engine.',
    platforms: ['Salesforce', 'HubSpot'],
  },
  {
    title: 'HRMS / HRIS — Human Resource Management',
    blurb: 'Employee records, lifecycle, policy and organisation design.',
    platforms: ['BambooHR', 'Rippling'],
  },
  {
    title: 'Payroll',
    blurb: 'Salary processing, statutory compliance and payslip delivery.',
    platforms: ['Gusto', 'ADP'],
  },
  {
    title: 'Accounting',
    blurb: 'Ledgers, journals, reconciliation and statutory filings.',
    platforms: ['QuickBooks', 'Xero'],
  },
  {
    title: 'Expense Management',
    blurb: 'Spend capture, policy enforcement and reimbursements.',
    platforms: ['Ramp', 'Brex'],
  },
  {
    title: 'Project Management',
    blurb: 'Sprints, boards, dependencies and delivery planning.',
    platforms: ['Asana', 'ClickUp'],
  },
  {
    title: 'Team Communication',
    blurb: 'Channels, threads and team context in one channel.',
    platforms: ['Slack', 'Microsoft Teams'],
  },
  {
    title: 'Video Meetings',
    blurb: 'Scheduled calls, recordings and meeting intelligence.',
    platforms: ['Zoom', 'Google Meet'],
  },
  {
    title: 'Email & Calendars',
    blurb: 'Mail, scheduling and shared availability.',
    platforms: ['Google Workspace', 'Microsoft 365'],
  },
  {
    title: 'File Storage & Collaboration',
    blurb: 'Document storage, versioning and team co-authoring.',
    platforms: ['Google Drive', 'Dropbox'],
  },
  {
    title: 'Customer Support',
    blurb: 'Ticketing, knowledge deflection and customer conversations.',
    platforms: ['Zendesk', 'Intercom'],
  },
  {
    title: 'Sales Automation',
    blurb: 'Outreach sequencing, enrichment and pipeline acceleration.',
    platforms: ['Outreach', 'Apollo'],
  },
  {
    title: 'Marketing Automation',
    blurb: 'Campaign journeys, segmentation and lifecycle messaging.',
    platforms: ['Mailchimp', 'HubSpot'],
  },
  {
    title: 'Product Analytics',
    blurb: 'Event pipelines, funnels and behavioural insight.',
    platforms: ['Amplitude', 'Mixpanel'],
  },
  {
    title: 'Engineering & Code Hosting',
    blurb: 'Repositories, review flow and CI collaboration.',
    platforms: ['GitHub', 'GitLab'],
  },
  {
    title: 'IT Device & Access Management',
    blurb: 'Device posture, identity federation and lifecycle provisioning.',
    platforms: ['JumpCloud', 'Okta'],
  },
  {
    title: 'Recruiting / ATS',
    blurb: 'Candidate pipelines, interviews and hiring workflows.',
    platforms: ['Greenhouse', 'Lever'],
  },
  {
    title: 'Contract & E-signature Management',
    blurb: 'Agreement drafting, signing and obligation tracking.',
    platforms: ['DocuSign', 'PandaDoc'],
  },
  {
    title: 'Business Intelligence & Reporting',
    blurb: 'Modelled metrics, semantic layers and executive reporting.',
    platforms: ['Looker', 'Power BI'],
  },
  {
    title: 'Knowledge Base / Internal Wiki',
    blurb: 'Institutional knowledge, runbooks and team documentation.',
    platforms: ['Notion', 'Confluence'],
  },
];

export const ecosystemPlatforms = ecosystemCategories.flatMap((c) =>
  c.platforms.map((p) => ({ name: p, category: c.title }))
);

export const ecosystemStats = {
  categories: ecosystemCategories.length,
  platforms: ecosystemPlatforms.length,
};
