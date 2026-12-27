export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface MegaGroup {
  label: string;
  items: NavLink[];
}

/** Services grouped for the mega menu and the /services hub. */
export const serviceGroups: MegaGroup[] = [
  {
    label: "Core Finance & Accounting",
    items: [
      {
        label: "Bookkeeping",
        href: "/services/bookkeeping",
        description: "Reconciliations, AP/AR and ledger upkeep.",
      },
      {
        label: "Year-End Accounts",
        href: "/services/year-end-accounts",
        description: "FRS-compliant statutory accounts, filed on time.",
      },
      {
        label: "Management Accounts",
        href: "/services/management-accounts",
        description: "Monthly insight, variance analysis and forecasts.",
      },
    ],
  },
  {
    label: "Compliance",
    items: [
      {
        label: "VAT Returns",
        href: "/services/vat-returns",
        description: "MTD-compliant quarterly VAT, reviewed and filed.",
      },
      {
        label: "Payroll",
        href: "/services/payroll",
        description: "Fully managed, compliant, on schedule.",
      },
      {
        label: "CIS Returns",
        href: "/services/cis-returns",
        description: "Construction Industry Scheme, penalty-free.",
      },
      {
        label: "Corporation Tax",
        href: "/services/corporation-tax",
        description: "CT600 computations, risk-checked and filed.",
      },
      {
        label: "Personal Tax",
        href: "/services/personal-tax",
        description: "Self-Assessment without the January crunch.",
      },
      {
        label: "iXBRL Tagging",
        href: "/services/ixbrl-tagging",
        description: "HMRC-ready, machine-readable accounts.",
      },
    ],
  },
  {
    label: "CFO & Advisory",
    items: [
      {
        label: "CFO & Advisory",
        href: "/services/cfo-advisory",
        description: "Virtual CFO, forecasting and KPI reporting.",
      },
    ],
  },
  {
    label: "Audit Support",
    items: [
      {
        label: "Audit Support",
        href: "/services/audit-support",
        description: "Working papers, lead schedules and file prep.",
      },
    ],
  },
];

// export const specialtyLinks: NavLink[] = [
//   {
//     label: "Dental",
//     href: "/specialties/cloud-accounting",
//     description: "Migrate to the cloud without disruption.",
//   },
//   {
//     label: "Hospitality",
//     href: "/specialties/mtd",
//     description: "Stress-free digital tax compliance.",
//   },
//   {
//     label: "Construction",
//     href: "/specialties/ai-accounting",
//     description: "Automation with human quality control.",
//   },
//   {
//     label: "Pharma",
//     href: "/specialties/marketing-services",
//     description: "Branding, content and lead generation.",
//   },
// ];

// export const specialtiesGroup: MegaGroup = {
//   label: "Industries",
//   items: specialtyLinks,
// };

/**
 * Balanced columns for the desktop Services mega menu. Compliance is the tallest
 * group, so the short CFO & Advisory and Audit Support groups share a column, to
 * keep the panel height even. Business setup, tax registrations and due diligence
 * stay live as pages but are no longer in the menu (decision 22 Dec 2026).
 */
export const serviceMenuColumns: MegaGroup[][] = [
  serviceGroups.filter((g) => g.label === "Core Finance & Accounting"),
  serviceGroups.filter((g) => g.label === "Compliance"),
  serviceGroups.filter((g) => g.label === "CFO & Advisory" || g.label === "Audit Support"),
];

export const resourceLinks: NavLink[] = [
  { label: "Blog", href: "/blog", description: "Guides on outsourcing, tax and cloud." },
  { label: "ZAH Nexus", href: "/nexus", description: "One workspace for your UK team and ours." },
  { label: "UK GDPR", href: "/gdpr", description: "DPA, IDTA and our client assurance pack." },
  { label: "Practice Capacity Check", href: "/practice-check", description: "2-minute check: what to outsource first." },
  { label: "Case study", href: "/case-study", description: "How we cleared a UK practice's backlog." },
  { label: "Industries", href: "/industries", description: "Construction, hospitality, property and charities." },
  { label: "Free tools", href: "/free-tools", description: "Calculators, deadlines and sample working papers." },
  { label: "UK tax deadline calculator", href: "/uk-tax-deadlines", description: "Year-end dates and a live deadline countdown." },
  { label: "Pricing calculator", href: "/pricing-calculator", description: "Indicative ranges for the work you send." },
  { label: "In-house vs outsourcing", href: "/in-house-cost-calculator", description: "What a new hire really costs your practice." },
  { label: "Sample working papers", href: "/sample-working-papers", description: "Download the files we hand back." },
  { label: "FAQ", href: "/faq", description: "Answers to common outsourcing questions." },
];

/**
 * Main menu (decision 22 Dec 2026): five items only – How we work, Services,
 * ZAH Nexus, Security, About – plus Client login and "Test us on 3 free jobs".
 * Everything else is reached from the footer, and on mobile from "More".
 */
export const primaryNav: NavLink[] = [
  { label: "How we work", href: "/how-we-work" },
  { label: "Services", href: "/services" },
  { label: "ZAH Nexus", href: "/nexus" },
  { label: "Security & quality", href: "/security" },
  { label: "About", href: "/about" },
];

/** Mobile menu "More" list. */
export const moreLinks: NavLink[] = [
  { label: "Practice Capacity Check", href: "/practice-check" },
  { label: "Why ZAH", href: "/why-zah-kpo" },
  { label: "Case study", href: "/case-study" },
  { label: "Blog", href: "/blog" },
  { label: "Free tools", href: "/free-tools" },
  { label: "Pricing calculator", href: "/pricing-calculator" },
  { label: "FAQ", href: "/faq" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Bookkeeping", href: "/services/bookkeeping" },
      { label: "Year-End Accounts", href: "/services/year-end-accounts" },
      { label: "VAT Returns", href: "/services/vat-returns" },
      { label: "Payroll", href: "/services/payroll" },
      { label: "Management Accounts", href: "/services/management-accounts" },
      { label: "Audit Support", href: "/services/audit-support" },
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Practice Capacity Check", href: "/practice-check" },
      { label: "PRACTICE / NEXT magazine", href: "/practice-next" },
      { label: "Blog", href: "/blog" },
      { label: "Case study", href: "/case-study" },
      { label: "Industries", href: "/industries" },
      { label: "Free tools", href: "/free-tools" },
      { label: "Pricing calculator", href: "/pricing-calculator" },
      { label: "In-house vs outsourcing", href: "/in-house-cost-calculator" },
      { label: "UK tax deadline calculator", href: "/uk-tax-deadlines" },
      { label: "Sample working papers", href: "/sample-working-papers" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How we work", href: "/how-we-work" },
      { label: "Why ZAH", href: "/why-zah-kpo" },
      { label: "About", href: "/about" },
      { label: "ZAH Nexus", href: "/nexus" },
      { label: "Security & quality", href: "/security" },
      { label: "UK GDPR", href: "/gdpr" },
      { label: "Software we use", href: "/software" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
