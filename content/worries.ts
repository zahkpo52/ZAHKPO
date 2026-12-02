/**
 * The six worries UK practice owners raise about outsourcing, and how ZAH
 * answers each one. Used by the home hero (worry cards) and the risk
 * register on /why-zah-kpo. Keep every claim backed by something on the site.
 */
export interface Worry {
  id: string;
  /** The worry, in the practice owner's words. */
  fear: string;
  /** Short risk name for the register. */
  risk: string;
  /** Risk level before ZAH's control. */
  before: "HIGH" | "MED";
  /** One-line answer: how ZAH works. */
  fix: string;
  /** Supporting detail. */
  detail: string;
  /** Proof the visitor can check. */
  proof: string;
  /** Where the proof lives on the site. */
  href: string;
}

export const worries: Worry[] = [
  {
    id: "R1",
    fear: "My clients' data won't be safe in India.",
    risk: "Client data is not safe in India",
    before: "HIGH",
    fix: "Contracts signed before your first file.",
    detail: "Article 28 DPA and ICO IDTA. Encrypted laptops, USB blocked, breach notice in 24 hours.",
    proof: "Client Assurance Pack",
    href: "/gdpr",
  },
  {
    id: "R2",
    fear: "Their mistakes will reach my client under my name.",
    risk: "Errors reach my client under my name",
    before: "HIGH",
    fix: "Two accountants check every job.",
    detail: "Prepared, then reviewed against a checklist. Review points are logged so they don't repeat.",
    proof: "0 penalties on returns we prepared",
    href: "/case-study",
  },
  {
    id: "R3",
    fear: "I'll lose control. I won't know where a job is.",
    risk: "I lose sight of where work is",
    before: "HIGH",
    fix: "You see every job, live.",
    detail: "Log in to ZAH Nexus for status, queries and the next HMRC deadline. No chasing emails.",
    proof: "See ZAH Nexus on a call",
    href: "/nexus",
  },
  {
    id: "R4",
    fear: "Time zones and slow replies will hold me up.",
    risk: "Slow replies across time zones",
    before: "MED",
    fix: "Work moves while the UK sleeps.",
    detail: "Our day starts before yours. Queries come in one clear list, usually answered within 24 hours.",
    proof: "24-hour typical reply",
    href: "/how-we-work",
  },
  {
    id: "R5",
    fear: "The person I train will leave and I start again.",
    risk: "Trained person leaves, I start again",
    before: "MED",
    fix: "Your process lives in SOPs, not one person.",
    detail: "Every service runs on a written checklist, with cover from within the team for holidays and sickness.",
    proof: "Sample working papers",
    href: "/sample-working-papers",
  },
  {
    id: "R6",
    fear: "I'll pay before I know it works.",
    risk: "I pay before I know it works",
    before: "MED",
    fix: "Your first 3 jobs are free.",
    detail: "Judge us on your own clients' work. Then pay per hour, per job or for a dedicated accountant.",
    proof: "Try it at no cost",
    href: "/contact?offer=free-trial",
  },
];
