import type { Metadata } from "next";
import Link from "next/link";

import "../home-paper.css";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Case Study: Clearing a UK Practice's Backlog",
  description:
    "How ZAH cleared a UK practice's bookkeeping and VAT backlog while the owner was abroad, and set up a routine that keeps it clear: 100% of VAT returns on time.",
  path: "/case-study",
  keywords: ["accounting outsourcing case study", "clear accounting backlog UK practice", "UK accountancy practice outsourcing results"],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Case study" }];

const situation = [
  "The practice owner was out of the UK for an extended period",
  "Bookkeeping and VAT returns had built up into a backlog across many clients",
  "Monthly management accounts were running late",
  "The small in-house team was stretched, especially at peak times",
  "Nobody had one clear list of what was outstanding and when it was due",
];

const steps = [
  {
    t: "Took stock",
    d: "We listed every outstanding job by client, service and deadline in ZAH Nexus, so the practice could see the whole backlog in one place for the first time.",
  },
  {
    t: "Worked deadline-first",
    d: "VAT returns and anything with a filing date came first, then the rest of the bookkeeping, oldest periods first.",
  },
  {
    t: "Set up a dedicated ZAH team",
    d: "The same people worked on the practice's clients every time, in the practice's own software and to a written checklist for each service.",
  },
  {
    t: "Reviewed everything twice",
    d: "Every job was prepared, then checked by a senior reviewer. Questions for clients went back to the practice in one clear list, not a stream of emails.",
  },
  {
    t: "Kept the owner in control from abroad",
    d: "With a clear status on every job and one query list, the owner could review and approve remotely. Nothing was filed without the practice's approval.",
  },
  {
    t: "Turned the clean-up into a routine",
    d: "Once the backlog was clear, monthly bookkeeping, VAT quarters and month-end moved onto a fixed timetable, tracked job by job in ZAH Nexus.",
  },
];

const outcome: [string, string][] = [
  ["Backlog", "Cleared in full"],
  ["VAT returns", "100% submitted on time"],
  ["Penalties on returns we prepared", "0"],
  ["Way of working", "Every job has a status, a reviewer and a deadline in ZAH Nexus"],
  ["The practice", "Runs on a routine instead of catching up"],
  ["The owner", "Reviews and signs off, instead of chasing work"],
];

export default function CaseStudyPage() {
  return (
    <div className="wp">
      <JsonLd data={[breadcrumbSchema(crumbs)]} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / Case study
          </span>
          <span>Ref: ZAH/CASE/01</span>
          <span>Client name withheld for confidentiality</span>
        </nav>

        <div className="hero single">
          <div>
            <div className="eb">Case study</div>
            <h1 className="serif">The owner was abroad. The backlog still got cleared.</h1>
            <p className="sub">
              A growing UK accountancy practice serving SME clients on cloud accounting software. Its owner was out
              of the country, the work had piled up, and the practice needed it cleared without losing control of
              its clients.
            </p>
          </div>
        </div>
      </div>

      <section className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">A</span>
            <h2 className="serif">The situation</h2>
            <span className="r mono">Before ZAH</span>
          </div>
          <ul style={{ margin: 0, paddingLeft: 22, fontSize: 16.5, lineHeight: 1.8, color: "#16253b", listStyle: "disc" }}>
            {situation.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="c">
          <div className="sh">
            <span className="l">B</span>
            <h2 className="serif">What we did</h2>
            <span className="r mono">Six steps</span>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.t}>
                <span className="mono" style={{ color: "#80590b", fontWeight: 700 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <b>{s.t}</b>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">C</span>
            <h2 className="serif">The result</h2>
            <span className="r mono">After ZAH</span>
          </div>
          <dl className="glance">
            {outcome.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="start" className="startsec">
        <div className="c">
          <div className="start">
            <div>
              <div className="lab">D · Your practice</div>
              <div className="bignum">3</div>
              <h2 className="serif">jobs, free. Start with what is piling up.</h2>
              <p style={{ color: "#3a4a60" }}>
                Send us any three jobs from your backlog, across any of our services, and judge the reviewed work
                before you commit.
              </p>
              <div className="ctas">
                <Link href="/contact?offer=free-trial" className="btn">
                  Test us on 3 free jobs
                </Link>
                <a href={siteConfig.bookingUrl} className="lnk" target="_blank" rel="noopener noreferrer">
                  Book a call →
                </a>
              </div>
            </div>
            <div className="st3">
              <div>
                <b>1. A short call</b>What is outstanding, which software, which deadlines.
              </div>
              <div>
                <b>2. Secure set-up</b>Data agreements signed, access to your systems.
              </div>
              <div>
                <b>3. Three free jobs</b>Prepared, reviewed twice, back to you for sign-off.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
