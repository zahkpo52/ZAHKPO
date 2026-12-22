import {
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Clock,
  FileCode,
  FileSearch,
  Gauge,
  HardHat,
  LineChart,
  Lock,
  PieChart,
  PoundSterling,
  ReceiptText,
  Rocket,
  Scale,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";

import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    slug: "year-end-accounts",
    title: "Year-End Accounts",
    category: "Core Finance & Accounting",
    icon: ClipboardCheck,
    summary: "Statutory accounts to FRS 102 and FRS 105, reviewed and ready to file.",
    metaTitle: "Year-End Accounts Outsourcing for UK Firms",
    metaDescription:
      "Year-end accounts outsourcing for UK accountancy firms: FRS 102 and FRS 105 accounts, working papers, iXBRL and filing support, reviewed and on time.",
    hero: {
      eyebrow: "Core Finance & Accounting",
      heading: "Year-end accounts, off your desk and on time",
      subheading:
        "Hand us the trial balance and we hand back clean, FRS-compliant statutory accounts - fully reviewed, iXBRL-ready and filed before the deadline.",
    },
    deliverables: [
      { title: "Extended trial balance", description: "Reviewed income, expenses and control accounts with everything reconciled." },
      { title: "Working papers", description: "Audit-ready schedules and supporting reconciliations for every balance." },
      { title: "Adjusting entries", description: "Accruals, prepayments and corrections posted and clearly documented." },
      { title: "FRS-format financial statements", description: "Statutory accounts prepared to the correct reporting standard." },
      { title: "Draft accounts (PDF + iXBRL)", description: "Client-ready drafts plus a tagged file ready for HMRC." },
      { title: "Filing support", description: "Companies House and HMRC submission handled or supported end to end." },
    ],
    process: [
      { title: "Review", description: "We check income, expenses and control accounts against your records." },
      { title: "Prepare", description: "Working papers and reconciliations are built and adjusting entries posted." },
      { title: "Draft", description: "We generate statutory accounts and a tagged iXBRL file." },
      { title: "Two-level QA", description: "Every set is prepared, then checked by a senior reviewer." },
      { title: "Finalise & file", description: "Approved accounts are filed with Companies House and HMRC on time." },
    ],
    benefits: [
      { title: "No deadline panic", description: "Predictable turnaround so filing season stops being a scramble.", icon: Clock },
      { title: "Lower overheads", description: "Senior capacity without the cost of another full-time hire.", icon: PoundSterling },
      { title: "Compliance you can trust", description: "Two-level review keeps accuracy and standards high.", icon: ShieldCheck },
      { title: "Capacity to grow", description: "Free your team for advisory work that actually earns fees.", icon: TrendingUp },
    ],
    faqs: [
      { question: "Which accounting standards do you work to?", answer: "We prepare accounts to the appropriate FRS standard for the entity, including micro and small-company regimes, and produce a tagged iXBRL file ready for submission." },
      { question: "Do you work in our software?", answer: "Yes. We work inside your existing systems and templates so the output matches your house style and slots straight into your workflow." },
      { question: "Can you handle filing as well as preparation?", answer: "We can prepare drafts for your review and, once approved, support or complete the Companies House and HMRC submissions." },
      { question: "How does outsourcing year-end accounts work?", answer: "You share the records or give us access to the client file, we prepare the trial balance, working papers, adjustments and draft statutory accounts, and you review and approve before anything is filed. Queries come back to you in one consolidated list rather than piecemeal." },
      { question: "Who reviews the accounts before they come back to us?", answer: "Every set is prepared by a ZAH team member and checked by a senior reviewer before it reaches you, so you receive reviewed drafts rather than a first attempt." },
      { question: "Is it safe to outsource year-end accounts to India?", answer: "Before any file is shared we sign an Article 28 data processing agreement and the ICO's International Data Transfer Agreement or UK Addendum, and complete a transfer risk assessment. Work is done on encrypted company laptops with named log-ins, and access to your systems stays under your control." },
      { question: "How quickly can you turn round a set of year-end accounts?", answer: "Timing depends on the state of the records. We agree a date for each set at the start and track it in ZAH Nexus, so you can see where every job is. Incomplete records come back as one query list rather than a stream of emails." },
      { question: "Can we try your year-end work before committing?", answer: "Yes. New UK practices get their first 3 jobs free, any service, so a year-end set can be one of them." },
    ],
    related: ["management-accounts", "bookkeeping", "ixbrl-tagging"],
  },
  {
    slug: "management-accounts",
    title: "Management Accounts",
    category: "Core Finance & Accounting",
    icon: LineChart,
    summary: "Monthly insight, variance analysis and forecasts that drive decisions.",
    metaTitle: "Outsourced Management Accounts for Accountants",
    metaDescription:
      "Monthly and quarterly management accounts with variance analysis, cash-flow monitoring and custom MIS, prepared for your clients by our team.",
    hero: {
      eyebrow: "Core Finance & Accounting",
      heading: "Numbers your clients can actually act on",
      subheading:
        "Timely monthly and quarterly management accounts - with the analysis that turns a set of figures into a clear story about the business.",
    },
    deliverables: [
      { title: "Monthly & quarterly reports", description: "Consistent, on-time reporting packs tailored to each client." },
      { title: "Variance analysis", description: "Actuals against budget with the drivers behind the movement." },
      { title: "Cash-flow monitoring", description: "Rolling visibility of cash position and short-term runway." },
      { title: "Budgeting & forecasting", description: "Forward-looking models that support planning conversations." },
      { title: "Balance-sheet reconciliations", description: "Clean, reconciled balances you can rely on each period." },
      { title: "Custom MIS", description: "KPI dashboards and management information built to your spec." },
    ],
    process: [
      { title: "Scope", description: "We agree the reporting pack, KPIs and timetable with you." },
      { title: "Build", description: "Data is reconciled and the management pack is prepared." },
      { title: "Analyse", description: "We add variance commentary and the insight behind the numbers." },
      { title: "Deliver", description: "Reviewed packs land on schedule, every period." },
    ],
    benefits: [
      { title: "Decision-ready insight", description: "Clear analysis, not just a data dump.", icon: LineChart },
      { title: "Reliable cadence", description: "Reports arrive on the same day every month.", icon: Clock },
      { title: "Advisory headroom", description: "Free your team to advise rather than assemble.", icon: TrendingUp },
      { title: "Lower cost to serve", description: "Add reporting clients without adding headcount.", icon: PoundSterling },
    ],
    faqs: [
      { question: "How quickly after month-end can we have packs?", answer: "We agree a fixed timetable up front and deliver to it - typically within a few working days of receiving complete data." },
      { question: "Can you match our existing report format?", answer: "Yes. We replicate your house template and KPIs so clients see a seamless, consistent pack." },
      { question: "Can you work to our existing reporting pack?", answer: "Yes. We build each client's pack to your layout, KPIs and commentary style, so the reports go out under your name looking the way your clients expect." },
      { question: "Which accounting software do you use?", answer: "We work in the software you and your clients already use, including Xero, QuickBooks, Sage and FreeAgent." },
    ],
    related: ["year-end-accounts", "bookkeeping", "vat-returns"],
  },
  {
    slug: "bookkeeping",
    title: "Bookkeeping",
    category: "Core Finance & Accounting",
    icon: BookOpen,
    summary: "Accurate reconciliations and ledger upkeep, ready for reporting.",
    metaTitle: "Outsourced Bookkeeping for UK Accountants",
    metaDescription:
      "White label bookkeeping for UK accounting firms: bank reconciliations, AP/AR, ledgers and fixed asset registers in Xero, QuickBooks or Sage.",
    hero: {
      eyebrow: "Core Finance & Accounting",
      heading: "Clean books, every month, without the headcount",
      subheading:
        "Reliable day-to-day bookkeeping that keeps ledgers accurate and reporting-ready - so month-end and year-end run smoothly.",
    },
    deliverables: [
      { title: "Bank & card reconciliation", description: "Every account reconciled and tied back to source." },
      { title: "Accounts payable", description: "Purchase invoices captured, coded and ready to pay." },
      { title: "Accounts receivable", description: "Sales invoicing and receipts tracked and matched." },
      { title: "General ledger upkeep", description: "Coded transactions and a tidy, trustworthy ledger." },
      { title: "Fixed asset register", description: "Asset registers maintained with depreciation kept current." },
      { title: "P&L and balance sheet", description: "Period statements prepared from clean underlying data." },
    ],
    benefits: [
      { title: "Fewer month-end surprises", description: "Issues are caught early, not at year-end.", icon: CheckCircle2 },
      { title: "Scalable capacity", description: "Flex up or down as your client base moves.", icon: Gauge },
      { title: "Controlled access", description: "Encrypted file handling and role-based access to client data.", icon: Lock },
      { title: "More billable time", description: "Your team focuses on advice, not data entry.", icon: TrendingUp },
    ],
    faqs: [
      { question: "What do you need to get started?", answer: "Access to the accounting software, prior-year working papers, and any documented procedures or coding rules so we can match how you work." },
      { question: "How is pricing structured?", answer: "Flexibly - many firms use a pay-as-you-use model that scales with transaction volume rather than a fixed in-house cost." },
      { question: "How often do you update the books?", answer: "Weekly, monthly or quarterly - we agree the frequency for each client so the ledger is current when VAT, management accounts or year-end work is due." },
      { question: "Do you work in Xero and QuickBooks?", answer: "Yes. We work directly in your clients' Xero, QuickBooks, Sage or FreeAgent files, with receipt tools such as Dext and Hubdoc, so there is nothing new for your team or your clients to learn." },
    ],
    related: ["management-accounts", "year-end-accounts", "payroll"],
  },
  {
    slug: "payroll",
    title: "Payroll",
    category: "Compliance",
    icon: Wallet,
    summary: "Fully managed, compliant payroll - accurate and on schedule.",
    metaTitle: "Payroll Outsourcing for UK Accountancy Firms",
    metaDescription:
      "White label payroll for UK accountancy firms: salary processing, statutory deductions, pensions and RTI reporting, run on schedule.",
    hero: {
      eyebrow: "Compliance",
      heading: "Payroll that runs like clockwork",
      subheading:
        "Accurate salary processing, statutory deductions and pension handling - delivered securely, on time, with a named contact who knows your account.",
    },
    deliverables: [
      { title: "Salary processing", description: "Accurate pay runs with all calculations checked." },
      { title: "Tax & statutory deductions", description: "PAYE, NIC and statutory pay handled correctly." },
      { title: "Pension contributions", description: "Auto-enrolment and contributions managed and reported." },
      { title: "Time & attendance", description: "Hours, overtime and absences factored into each run." },
      { title: "Payroll reporting", description: "Clear payslips, summaries and period reports." },
      { title: "New-joiner setup", description: "Starters, leavers and documentation handled cleanly." },
    ],
    process: [
      { title: "Secure transfer", description: "Employee and pay data is shared through encrypted channels." },
      { title: "Prepare & approve", description: "We prepare the run and send it to you for sign-off." },
      { title: "Pay on schedule", description: "Payments and filings are processed to the agreed calendar." },
      { title: "Report", description: "Payslips and reports are delivered with full clarity." },
    ],
    benefits: [
      { title: "Always compliant", description: "Calculations kept current with changing regulations.", icon: ShieldCheck },
      { title: "A named contact", description: "One person who knows your payroll inside out.", icon: UserCheck },
      { title: "Fewer errors", description: "Automation and review cut mistakes to a minimum.", icon: CheckCircle2 },
      { title: "Time back", description: "Reclaim the hours payroll quietly eats every cycle.", icon: Clock },
    ],
    faqs: [
      { question: "Can you run weekly and monthly payrolls?", answer: "Yes. We work to whatever pay calendar your clients need and build the schedule around their deadlines." },
      { question: "Do you handle auto-enrolment pensions?", answer: "We manage contributions and reporting and keep enrolment obligations on track each period." },
      { question: "Do you handle RTI submissions and auto-enrolment?", answer: "Yes. We prepare each pay run with its Full Payment Submission to HMRC, and manage pension auto-enrolment assessments and contribution reporting alongside it." },
      { question: "Who approves each pay run?", answer: "You do. We prepare the run and the reports, send them for sign-off, and only process payments and filings once they are approved." },
    ],
    related: ["bookkeeping", "cis-returns", "management-accounts"],
  },
  {
    slug: "cis-returns",
    title: "CIS Returns",
    category: "Compliance",
    icon: HardHat,
    summary: "Construction Industry Scheme returns, prepared accurately and on time.",
    metaTitle: "Outsourced CIS Returns for UK Accountants",
    metaDescription:
      "Monthly CIS returns for your contractor clients: deduction calculations, subcontractor verification and HMRC-ready submissions.",
    hero: {
      eyebrow: "Compliance",
      heading: "CIS compliance without the monthly stress",
      subheading:
        "Monthly CIS returns calculated, verified and submitted in line with HMRC rules - so contractors stay compliant and on time.",
    },
    deliverables: [
      { title: "Monthly CIS calculations", description: "Deductions worked out accurately for every subcontractor." },
      { title: "Subcontractor verification", description: "Status and deduction rates verified with HMRC." },
      { title: "HMRC submission", description: "Returns filed correctly and on time each month." },
      { title: "Deduction statements", description: "Clear statements issued for subcontractor records." },
      { title: "Compliance monitoring", description: "Ongoing checks that keep filings accurate." },
    ],
    benefits: [
      { title: "No late-filing penalties", description: "Returns land before the monthly deadline.", icon: ShieldCheck },
      { title: "Accurate deductions", description: "Right rates, verified status, fewer disputes.", icon: CheckCircle2 },
      { title: "Less admin", description: "The monthly cycle is handled end to end.", icon: Clock },
      { title: "Full transparency", description: "Clear reporting on every return submitted.", icon: LineChart },
    ],
    faqs: [
      { question: "Do you verify subcontractors with HMRC?", answer: "Yes. We confirm subcontractor status and the correct deduction rate before each return so figures are right first time." },
      { question: "Can you handle contractors of any size?", answer: "From a handful of subcontractors to large monthly schedules, the process scales to your clients' volume." },
      { question: "When are CIS returns due?", answer: "Monthly CIS returns are due by the 19th of each month for the tax month ending on the 5th. We work to that calendar so returns, deduction statements and payments are ready in time." },
      { question: "Do you verify subcontractors with HMRC?", answer: "Yes. We verify new subcontractors so the correct deduction rate is applied, and keep the records needed to issue monthly payment and deduction statements." },
    ],
    related: ["payroll", "bookkeeping", "vat-returns"],
  },
  {
    slug: "ixbrl-tagging",
    title: "iXBRL Tagging",
    category: "Compliance",
    icon: FileCode,
    summary: "HMRC-ready, machine-readable accounts with validated tagging.",
    metaTitle: "iXBRL Tagging Service for UK Accountants",
    metaDescription:
      "Convert financial statements into HMRC-compliant, machine-readable iXBRL with automated validation and careful review - faster filing, fewer errors.",
    hero: {
      eyebrow: "Compliance",
      heading: "Turn statements into clean, compliant iXBRL",
      subheading:
        "Accurate iXBRL tagging that meets HMRC requirements - converted, validated and reviewed so submissions go through first time.",
    },
    deliverables: [
      { title: "Accurate tagging", description: "Financial statements converted to compliant iXBRL." },
      { title: "Automated validation", description: "Tagging checked against the taxonomy to catch errors." },
      { title: "HMRC-aligned output", description: "Files prepared to current HMRC tagging requirements." },
      { title: "Careful review", description: "A human check on top of automated validation." },
      { title: "Filing support", description: "Tagged files delivered ready for submission." },
    ],
    benefits: [
      { title: "Faster submissions", description: "Tagged files ready to file without rework.", icon: Gauge },
      { title: "Fewer rejections", description: "Validation reduces errors and resubmissions.", icon: CheckCircle2 },
      { title: "Full compliance", description: "Output aligned to HMRC's latest requirements.", icon: ShieldCheck },
      { title: "Lower cost", description: "Skip the licences and the in-house learning curve.", icon: PoundSterling },
    ],
    faqs: [
      { question: "What is iXBRL and why is it needed?", answer: "iXBRL is the tagged, machine-readable format HMRC requires for the accounts and tax computations filed with a company's CT600 return. Each figure is tagged so HMRC's systems can read it." },
      { question: "Can you tag accounts prepared by someone else?", answer: "Yes. We can take finished accounts and computations prepared by your team and return a validated, tagged file ready to submit with the return." },
      { question: "Do you check the tagging before returning it?", answer: "Yes. Files are validated and the tags are reviewed against the figures in the accounts, so errors are caught before submission rather than by HMRC." },
    ],
    related: ["year-end-accounts", "corporation-tax", "management-accounts"],
  },
  {
    slug: "vat-returns",
    title: "VAT Returns",
    category: "Compliance",
    icon: ReceiptText,
    summary: "Quarterly VAT returns prepared and filed under Making Tax Digital.",
    metaTitle: "VAT Return Outsourcing for UK Accountants",
    metaDescription:
      "Quarterly VAT returns prepared and reviewed under Making Tax Digital for UK accountancy firms, with error checks before your sign-off.",
    hero: {
      eyebrow: "Compliance",
      heading: "Quarterly VAT, prepared and filed under MTD",
      subheading:
        "Input and output VAT calculated, reviewed and submitted to HMRC under Making Tax Digital - accurate every quarter, never late.",
    },
    deliverables: [
      { title: "VAT preparation", description: "Input and output VAT calculated from clean data." },
      { title: "MTD-compliant filing", description: "Returns submitted through approved digital channels." },
      { title: "Error review", description: "Workings checked before anything reaches HMRC." },
      { title: "Approval workflow", description: "Reports shared for your sign-off before submission." },
      { title: "VAT advisory", description: "Guidance on schemes, edge cases and treatment." },
      { title: "Enquiry support", description: "Help responding to HMRC VAT queries." },
    ],
    process: [
      { title: "Use your systems", description: "We work inside the client's existing bookkeeping." },
      { title: "Calculate & review", description: "VAT workings are prepared and double-checked." },
      { title: "Approve", description: "You review the figures before we submit." },
      { title: "File & support", description: "Returns are filed under MTD with ongoing support." },
    ],
    benefits: [
      { title: "No missed deadlines", description: "Quarterly filing handled on a reliable calendar.", icon: Clock },
      { title: "Fewer penalties", description: "Accurate, reviewed figures reduce HMRC risk.", icon: ShieldCheck },
      { title: "Retain control", description: "Nothing is filed without your approval.", icon: CheckCircle2 },
      { title: "Scalable", description: "Handle more VAT clients without adding staff.", icon: Gauge },
    ],
    faqs: [
      { question: "Are your filings MTD compliant?", answer: "Yes. All VAT returns are prepared and submitted through Making Tax Digital-compatible processes." },
      { question: "Do you review before filing?", answer: "Always. We share the workings for your approval and only submit once you've signed off." },
      { question: "Do you file under Making Tax Digital?", answer: "Yes. All VAT-registered businesses must keep digital records and file through MTD-compatible software, and we prepare and file returns that way from the client's records." },
      { question: "Can you handle the Flat Rate Scheme and partial exemption?", answer: "Yes. We work across the standard, cash accounting and Flat Rate schemes, and flag partial exemption, reverse charge and other areas that need your judgement before the return is filed." },
    ],
    related: ["personal-tax", "corporation-tax", "bookkeeping"],
  },
  {
    slug: "personal-tax",
    title: "Personal Tax",
    category: "Compliance",
    icon: UserCheck,
    summary: "Self-Assessment without the January crunch.",
    metaTitle: "Self Assessment Tax Return Outsourcing",
    metaDescription:
      "Self Assessment returns prepared and reviewed for UK accountancy firms, so your team gets through January without the crunch.",
    hero: {
      eyebrow: "Compliance",
      heading: "Self-Assessment season, minus the crunch",
      subheading:
        "Accurate personal tax returns prepared and reviewed ahead of deadline - so the January rush stops dominating your practice.",
    },
    deliverables: [
      { title: "Return preparation", description: "Self-Assessment returns prepared from client records." },
      { title: "Peak-season capacity", description: "Extra hands exactly when you need them most." },
      { title: "Two-level review", description: "Every return checked by preparer and reviewer." },
      { title: "Deadline monitoring", description: "Filing dates tracked so nothing slips." },
      { title: "Secure document handling", description: "Sensitive data managed under strict controls." },
    ],
    benefits: [
      { title: "Beat the rush", description: "Returns delivered early, not at the wire.", icon: Clock },
      { title: "Predictable cost", description: "Turn seasonal overtime into a fixed cost.", icon: PoundSterling },
      { title: "Scale on demand", description: "Add capacity for the season without hiring.", icon: Gauge },
      { title: "Advisory focus", description: "Free seniors for higher-value client work.", icon: TrendingUp },
    ],
    faqs: [
      { question: "Can you absorb our January peak?", answer: "Yes - peak-season support is exactly what this service is built for, with capacity that flexes to your volume." },
      { question: "Who reviews the returns?", answer: "Each return goes through a two-level review before it comes back to you, ready to file." },
      { question: "Can you help us prepare for Making Tax Digital for Income Tax?", answer: "Yes. Sole traders and landlords with qualifying income over £50,000 joined MTD for Income Tax from April 2026, with lower thresholds following in 2027 and 2028. We can keep their digital records and prepare the quarterly updates for your review." },
      { question: "What do you need from us to prepare a return?", answer: "The client's income records, bank statements or bookkeeping file, and any supporting documents such as P60s, rental statements or dividend vouchers. We send one consolidated query list if anything is missing." },
    ],
    related: ["vat-returns", "corporation-tax", "tax-registrations"],
  },
  {
    slug: "corporation-tax",
    title: "Corporation Tax",
    category: "Compliance",
    icon: Building2,
    summary: "CT600 computations, risk-checked and filed on time.",
    metaTitle: "Corporation Tax & CT600 Outsourcing",
    metaDescription:
      "CT600 computations and corporation tax returns prepared and risk-checked for UK accountancy firms, ready for your review.",
    hero: {
      eyebrow: "Compliance",
      heading: "Corporation tax, computed and filed with confidence",
      subheading:
        "CT600 computations and returns prepared, risk-checked and submitted on time - current with the rules, light on your team.",
    },
    deliverables: [
      { title: "CT computations", description: "Corporation tax calculated from the statutory accounts." },
      { title: "CT600 returns", description: "Returns prepared accurately and ready to file." },
      { title: "Risk checks", description: "Reviewed for exposure before submission." },
      { title: "Timely filing", description: "Submitted to HMRC ahead of deadline." },
      { title: "Planning support", description: "Guidance on reliefs and treatment where relevant." },
    ],
    benefits: [
      { title: "Fewer errors & penalties", description: "Risk-checked computations reduce exposure.", icon: ShieldCheck },
      { title: "Deadlines met", description: "Filing handled to a dependable timetable.", icon: Clock },
      { title: "Specialist expertise", description: "Current technical knowledge on tap.", icon: Scale },
      { title: "Simpler administration", description: "One less complex task on your plate.", icon: CheckCircle2 },
    ],
    faqs: [
      { question: "When is corporation tax due?", answer: "For most companies, corporation tax is payable nine months and one day after the end of the accounting period, and the CT600 return is due 12 months after the period end. We plan work back from both dates." },
      { question: "Do you prepare the computations and the CT600?", answer: "Yes. We prepare the tax computation, capital allowances and the CT600, with the accounts and computations tagged in iXBRL, ready for your review and submission." },
      { question: "Do you flag reliefs and risk areas?", answer: "Yes. We highlight items that need your judgement - such as R&D claims, loss relief, associated companies or director loan account charges - rather than leaving them to be found later." },
    ],
    related: ["vat-returns", "personal-tax", "ixbrl-tagging"],
  },
  {
    slug: "business-setup",
    title: "Business Setup & Support",
    category: "Company Secretarial",
    icon: Rocket,
    summary: "Company formation to dissolution, fully supported.",
    metaTitle: "UK Business Setup Support for Accountants",
    metaDescription:
      "Company formation to dissolution: registrations, statutory records, confirmation statements and admin support for your clients.",
    hero: {
      eyebrow: "Company Secretarial",
      heading: "Company formation to closure, handled",
      subheading:
        "End-to-end corporate lifecycle support - from incorporation and registrations through ongoing compliance to a clean strike-off.",
    },
    deliverables: [
      { title: "Company formation", description: "Registration, director/shareholder setup and registered office." },
      { title: "Statutory documentation", description: "Share certificates and incorporation paperwork prepared." },
      { title: "Ongoing compliance", description: "Annual accounts, confirmation statements and filings maintained." },
      { title: "Confirmation statements", description: "PSC, share capital and registered-office details kept current." },
      { title: "Virtual admin support", description: "Document prep, data entry and back-office coordination." },
      { title: "Company dissolution", description: "Strike-off, final accounts and authority liaison." },
    ],
    benefits: [
      { title: "One accountable partner", description: "A single point of ownership across the lifecycle.", icon: UserCheck },
      { title: "Compliant from day one", description: "Registrations and filings done right first time.", icon: ShieldCheck },
      { title: "No missed statutory dates", description: "Deadlines tracked and met throughout.", icon: Clock },
      { title: "Cost-effective", description: "Lifecycle support without a full-time hire.", icon: PoundSterling },
    ],
    faqs: [
      { question: "Can you help with Companies House identity verification?", answer: "Yes. Companies House now requires identity verification for directors and people with significant control. We organise the information and documents and guide clients through verification with GOV.UK One Login or an authorised provider." },
      { question: "Do you handle company closures as well as formations?", answer: "Yes. We support the whole life of a company - incorporation, confirmation statements and changes, through to striking off or dissolution - working to your instructions." },
    ],
    related: ["tax-registrations", "corporate-due-diligence", "corporation-tax"],
  },
  {
    slug: "tax-registrations",
    title: "Tax Registrations & Filings",
    category: "Company Secretarial",
    icon: ClipboardList,
    summary: "VAT, PAYE, SA and CIS registrations - right first time.",
    metaTitle: "UK Tax Registrations & Filings Support",
    metaDescription:
      "VAT, PAYE, Self-Assessment and CIS registrations, statutory filings and HMRC correspondence handled correctly first time - compliant from day one.",
    hero: {
      eyebrow: "Company Secretarial",
      heading: "Registrations and filings, correct first time",
      subheading:
        "VAT, PAYE, Self-Assessment and CIS registrations plus statutory filings and HMRC correspondence - set up properly so nothing comes back to bite you.",
    },
    deliverables: [
      { title: "VAT registration", description: "Standard, flat-rate or voluntary registration handled." },
      { title: "PAYE employer setup", description: "Employer registration for running payroll." },
      { title: "Self-Assessment & CIS", description: "Director UTRs and contractor/subcontractor enrolment." },
      { title: "Statutory filings", description: "Annual and dormant accounts and CT600 submissions." },
      { title: "Companies House", description: "Deadline tracking and on-time filing." },
      { title: "HMRC correspondence", description: "Letters, penalty disputes and Time to Pay support." },
    ],
    benefits: [
      { title: "Compliant from launch", description: "References issued correctly the first time.", icon: ShieldCheck },
      { title: "No penalty risk", description: "Statutory deadlines tracked and met.", icon: Clock },
      { title: "Expert handling", description: "Specialist support without an internal hire.", icon: Scale },
      { title: "Less founder admin", description: "We absorb the back-office paperwork.", icon: CheckCircle2 },
    ],
    faqs: [
      { question: "Which registrations can you handle?", answer: "VAT, PAYE, Self Assessment, CIS and corporation tax registrations, plus the related changes and deregistrations, prepared accurately and submitted to your instructions." },
      { question: "How do you avoid delays with HMRC?", answer: "We check the information against what HMRC asks for before submitting, so applications are complete first time and fewer come back with questions." },
    ],
    related: ["business-setup", "corporate-due-diligence", "vat-returns"],
  },
  {
    slug: "corporate-due-diligence",
    title: "Corporate Due Diligence",
    category: "Company Secretarial",
    icon: ShieldCheck,
    summary: "Director IDV, AML/KYC and statutory support, done securely.",
    metaTitle: "Due Diligence & Statutory Support",
    metaDescription:
      "Director ID verification, PSC checks, AML/KYC due diligence and ICO correspondence - Companies House-compliant statutory support, handled securely.",
    hero: {
      eyebrow: "Company Secretarial",
      heading: "Identity, due diligence and statutory support",
      subheading:
        "Director ID verification, PSC checks, AML/KYC due diligence and ICO correspondence - handled accurately and securely to meet Companies House requirements.",
    },
    deliverables: [
      { title: "Director ID verification", description: "Document collection, validation and Companies House filing." },
      { title: "PSC verification", description: "Persons with Significant Control identified and checked." },
      { title: "AML / KYC", description: "Client and enhanced due diligence with documentation." },
      { title: "Ongoing monitoring", description: "Compliance kept current as circumstances change." },
      { title: "ICO correspondence", description: "Data-protection notices and queries drafted and resolved." },
    ],
    benefits: [
      { title: "Regulatory assurance", description: "Confidence that statutory duties are met.", icon: ShieldCheck },
      { title: "Secure handling", description: "Sensitive documents managed under strict controls.", icon: Lock },
      { title: "Reputation protected", description: "Verified records reduce filing and AML risk.", icon: CheckCircle2 },
      { title: "Capacity freed", description: "Time-consuming checks taken off your team.", icon: Users },
    ],
    faqs: [
      { question: "What does your due diligence support cover?", answer: "Organising client identity and AML/KYC documents, director and PSC identity verification support, and statutory registers and filings - prepared securely so your team can make the decisions." },
      { question: "Who makes the final AML decision?", answer: "Your firm does. We gather, check and organise the evidence and flag gaps, but the risk assessment and acceptance decision stay with you as the supervised firm." },
    ],
    related: ["business-setup", "tax-registrations", "corporation-tax"],
  },
  {
    slug: "cfo-advisory",
    title: "CFO & Advisory",
    category: "CFO & Advisory",
    icon: Briefcase,
    summary: "Virtual CFO support, forecasting and KPI reporting that drive decisions.",
    metaTitle: "Virtual CFO Support for UK Accountancy Firms",
    metaDescription:
      "Virtual CFO support for UK firms and their clients: budgets, cash-flow forecasts, financial models and KPI dashboards.",
    hero: {
      eyebrow: "CFO & Advisory",
      heading: "Senior financial insight, on demand",
      subheading:
        "Give your clients CFO-level thinking without the CFO salary - budgeting, forecasting, financial modelling and KPI reporting that turn the numbers into a clear plan.",
    },
    deliverables: [
      { title: "Virtual CFO", description: "Strategic financial oversight and a senior sounding board for key decisions." },
      { title: "Budgeting & forecasting", description: "Forward-looking budgets and rolling forecasts that support planning." },
      { title: "Cash-flow forecasting", description: "Rolling visibility of cash position and short-term runway." },
      { title: "Financial modelling", description: "Scenario models for growth, funding and investment decisions." },
      { title: "KPI dashboard reporting", description: "The metrics that matter, presented clearly and on schedule." },
      { title: "Business performance reviews", description: "Regular reviews that surface what's working and what needs attention." },
    ],
    process: [
      { title: "Understand", description: "We learn the business, its goals and the decisions ahead." },
      { title: "Model", description: "Budgets, forecasts and scenarios are built from clean data." },
      { title: "Report", description: "KPI dashboards and reviews are delivered on a fixed cadence." },
      { title: "Advise", description: "We translate the numbers into clear, actionable recommendations." },
    ],
    benefits: [
      { title: "CFO insight, lower cost", description: "Senior advisory capacity without a full-time hire.", icon: PoundSterling },
      { title: "Decision-ready numbers", description: "Forecasts and KPIs you can act on with confidence.", icon: LineChart },
      { title: "Forward visibility", description: "See cash and performance before issues arise.", icon: TrendingUp },
      { title: "Stronger client relationships", description: "Offer advisory value that deepens client trust.", icon: Briefcase },
    ],
    faqs: [
      { question: "Is this a fully outsourced CFO?", answer: "It's flexible - from periodic advisory and reporting through to a virtual CFO acting as an ongoing senior financial partner for your client." },
      { question: "Can you build dashboards in our tools?", answer: "Yes. We build KPI dashboards and reports in Excel, tailored to the metrics each client cares about." },
      { question: "Is this support for us or for our clients?", answer: "Both. We can work behind the scenes so your firm offers CFO-level support under its own name, or work alongside your partners on client forecasts, KPIs and board reporting." },
    ],
    related: ["management-accounts", "year-end-accounts", "audit-support"],
  },
  {
    slug: "audit-support",
    title: "Audit Support",
    category: "Audit Support",
    icon: FileSearch,
    summary: "Working papers, lead schedules and audit file preparation, done right.",
    metaTitle: "Audit Support Outsourcing for UK Firms",
    metaDescription:
      "Outsourced audit support for UK firms: working papers, lead schedules, sampling and audit file preparation to your methodology.",
    hero: {
      eyebrow: "Audit Support",
      heading: "Audit-ready files, prepared off your desk",
      subheading:
        "Free your audit team from the heavy preparation work - working papers, lead schedules, sampling and file build handled accurately, so they can focus on judgement and review.",
    },
    deliverables: [
      { title: "Audit working papers", description: "Structured, referenced working papers prepared to your file standards." },
      { title: "Lead schedules", description: "Lead schedules built and tied back to the trial balance." },
      { title: "Sampling support", description: "Sample selection and testing support documented clearly." },
      { title: "Audit file preparation", description: "Complete audit files assembled and ready for review." },
      { title: "Financial statement drafting", description: "Statutory financial statements drafted to the correct standard." },
    ],
    benefits: [
      { title: "Capacity for busy season", description: "Extra hands through the audit peak, without hiring.", icon: Gauge },
      { title: "Reviewer-ready files", description: "Clean, referenced files that speed up review.", icon: CheckCircle2 },
      { title: "Consistent quality", description: "SOP-driven preparation and multi-level checks.", icon: ShieldCheck },
      { title: "Senior time freed", description: "Your auditors focus on judgement, not assembly.", icon: PieChart },
    ],
    faqs: [
      { question: "Do you perform the audit?", answer: "No - we provide preparation and support work under your firm's direction and methodology. Audit opinion, review and sign-off remain entirely with you." },
      { question: "Can you work to our audit file structure?", answer: "Yes. We follow your templates, referencing and methodology so files slot straight into your review process." },
      { question: "Do you sign audit opinions?", answer: "No. We prepare working papers, lead schedules and supporting analysis; the audit judgement and opinion always stay with your responsible individual." },
    ],
    related: ["year-end-accounts", "cfo-advisory", "corporation-tax"],
  },
];

export const servicesBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

export function getService(slug: string): Service | undefined {
  return servicesBySlug[slug];
}

export const serviceCategories = [
  "Core Finance & Accounting",
  "Compliance",
  "CFO & Advisory",
  "Audit Support",
  "Company Secretarial",
] as const;
