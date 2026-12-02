import {
  Briefcase,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  LayoutDashboard,
  Leaf,
  type LucideIcon,
  Radar,
  ShieldCheck,
  TrendingUp,
  UserCheck,
} from "lucide-react";

import type { Stat } from "@/types/content";

export interface Differentiator {
  title: string;
  tagline: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  href: string;
  linkLabel: string;
}

/** "Why ZAH" - what a practice gets from its ZAH practice operations team. */
export const whyDifferentiators: Differentiator[] = [
  {
    title: "You see every job in ZAH Nexus",
    tagline: "Nothing disappears into a black box",
    description:
      "ZAH Nexus is the workflow platform we built and use every day. Your UK team logs in to the same workspace we work in, so you never have to chase an email to find out where a job is.",
    points: [
      "Live status on every job, from assigned to completed",
      "Review points logged against the job, answered and closed",
      "VAT quarters, year-ends and 31 January tracked for every client",
    ],
    icon: LayoutDashboard,
    href: "/nexus",
    linkLabel: "How ZAH Nexus works",
  },
  {
    title: "Reviewed twice before it reaches you",
    tagline: "You receive reviewed work, not a first draft",
    description:
      "Every job is prepared by one accountant and checked by a second against the service checklist, with founder review on every engagement. Review points are logged in ZAH Nexus so the same point does not come back next period.",
    points: [
      "Preparer and independent reviewer on every job",
      "A written checklist for each service, completed before review",
      "Queries sent back in one clear list",
    ],
    icon: ShieldCheck,
    href: "/how-we-work",
    linkLabel: "How we work",
  },
  {
    title: "Your software, your templates, your SOPs",
    tagline: "It runs like part of your practice",
    description:
      "We work inside Xero, QuickBooks, Sage, FreeAgent and the tools your clients already use, to your file formats and checklists. Your process is written down, so it does not depend on one person.",
    points: [
      "Client and service SOPs agreed from the first job",
      "Holiday and sickness covered from within our team",
      "Output that goes out under your name, in your house style",
    ],
    icon: ClipboardCheck,
    href: "/sample-working-papers",
    linkLabel: "See sample working papers",
  },
  {
    title: "Covered under UK GDPR, in writing",
    tagline: "Contracts signed before your first file",
    description:
      "Outsourcing to India is lawful under UK GDPR with the right contracts and safeguards. We provide them all, and the evidence behind our security, before you share a single file.",
    points: [
      "Article 28 DPA and the ICO IDTA or UK Addendum, with a transfer risk assessment",
      "Encrypted company laptops, two-step login and USB storage blocked",
      "Breach notice within 24 hours where practicable",
    ],
    icon: UserCheck,
    href: "/gdpr",
    linkLabel: "Our UK GDPR approach",
  },
  {
    title: "Proactive, so you are not chasing us",
    tagline: "We raise it before you have to ask",
    description:
      "Our day in India starts while the UK is still asleep, so your jobs have moved on before you open your inbox. Missing records and questions are raised early, not at the deadline.",
    points: [
      "Deadlines worked back from the due date for every client",
      "Queries batched and raised early, usually answered within 24 hours",
      "Capacity planned ahead of January and year-end",
    ],
    icon: Radar,
    href: "/uk-tax-deadlines",
    linkLabel: "UK tax deadline calculator",
  },
  {
    title: "Grow beyond capacity",
    tagline: "More clients, without more hires",
    description:
      "With the compliance engine running, your qualified people spend their time on clients, advice and new work. Scale up for busy seasons and back down after, without recruitment fees or new desks.",
    points: [
      "Take on new clients without adding headcount",
      "Pay per hour, per job or for a dedicated accountant",
      "Your first 3 jobs are free, so you can judge us on your own work",
    ],
    icon: TrendingUp,
    href: "/pricing-calculator",
    linkLabel: "Estimate your cost",
  },
];

/** Typical outsourcing vs ZAH practice operations. */
export const whyCompare: [string, string][] = [
  ["Send work, wait, hope it comes back", "We run your compliance workflow end to end"],
  ["A black box - no idea where a job is", "Every job, review point and deadline live in ZAH Nexus"],
  ["One person checks their own work", "Prepared by one accountant, reviewed by a second"],
  ["Data protection left to you", "UK GDPR contracts signed before the first file"],
  ["Sold on being cheap", "Built for capacity - take on more clients"],
  ["An offshore vendor", "Your practice's own operations team"],
];

/** Run. See. Grow. - the ZAH model. */
export const whyModel: { n: string; title: string; line: string; text: string }[] = [
  {
    n: "01",
    title: "Run",
    line: "We run your compliance engine.",
    text: "Bookkeeping, year-end, VAT, payroll, CIS and tax prepared in your software, to your templates, then reviewed by a second accountant.",
  },
  {
    n: "02",
    title: "See",
    line: "You see everything in ZAH Nexus.",
    text: "Your team logs in and sees every job, query, review point and deadline, live. No chasing emails.",
  },
  {
    n: "03",
    title: "Grow",
    line: "You grow beyond capacity.",
    text: "Take on new clients and busy seasons without new hires, desks or recruitment fees.",
  },
];

/** Results agreed for the site (from live engagements with UK practices). */
export const whyResults: Stat[] = [
  { value: 100, suffix: "%", label: "VAT returns submitted on time" },
  { value: 0, label: "Penalties on returns we prepared" },
  { value: 5000, suffix: "+", label: "Hours delivered for UK firms" },
  { value: 99, suffix: "%", label: "Jobs delivered on time" },
];

/** The problems that bring practices to ZAH, and the answer to each. */
export const whyChallenges: { challenge: string; solution: string }[] = [
  { challenge: "Not enough qualified staff", solution: "A trained team working in your software" },
  { challenge: "January and year-end peaks", solution: "Scale up for the season, then back down" },
  { challenge: "Partners stuck in compliance", solution: "Work reviewed before it reaches you" },
  { challenge: "No idea where work stands", solution: "Live status for every job in ZAH Nexus" },
  { challenge: "Deadlines kept in people's heads", solution: "Every deadline tracked in ZAH Nexus" },
  { challenge: "Worried about client data", solution: "UK GDPR contracts before the first file" },
  { challenge: "The person you trained leaves", solution: "SOPs and team cover, not one person" },
  { challenge: "The cost of another hire", solution: "Pay per hour, per job or for a dedicated team" },
  { challenge: "Not sure it will work", solution: "Your first 3 jobs are free" },
];

export interface CsrInitiative {
  title: string;
  description: string;
  icon: LucideIcon;
}

/** Corporate social responsibility - growth that gives back. */
export const csrInitiatives: CsrInitiative[] = [
  {
    title: "A tree for every engagement",
    description:
      "For every new client engagement, we contribute to tree-planting initiatives that support a greener future.",
    icon: Leaf,
  },
  {
    title: "Developing local talent",
    description:
      "We mentor and support aspiring accounting professionals, helping build valuable skills and career opportunities.",
    icon: GraduationCap,
  },
  {
    title: "Community well-being",
    description:
      "We support initiatives that promote education, opportunity, and positive community development.",
    icon: HeartHandshake,
  },
  {
    title: "Creating Meaningful Careers",
    description:
      "We provide a supportive environment where individuals can learn, grow, and build rewarding long-term careers.",
    icon: Briefcase,
  },
];
