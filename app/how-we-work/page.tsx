import type { Metadata } from "next";
import Link from "next/link";

import "../home-paper.css";
import { FaqAccordion } from "@/components/marketing/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "How Outsourcing With ZAH Works",
  description:
    "How UK practices work with ZAH: a short call, secure set-up, 3 free jobs, then reviewed work in your software. Per hour, per job or a dedicated team.",
  path: "/how-we-work",
  keywords: ["how accounting outsourcing works", "dedicated offshore accountant", "outsourcing engagement model"],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "How we work" }];

const TRIAL_HREF = "/contact?offer=free-trial";

const steps: [string, string, string][] = [
  ["01", "Discovery call", "We learn how your practice works, the services you want to hand over, your software and your deadlines."],
  ["02", "Scope and quote", "We agree what is in scope, your house style and review points, and send a clear quote."],
  ["03", "Secure set-up", "The DPA and UK transfer documents are signed, and you give our team named access to your software. Nothing is copied outside your systems unless agreed."],
  ["04", "3 free jobs", "Your first three jobs are free, across any of our services, so you can judge quality, turnaround and communication before you pay."],
  ["05", "Reviewed delivery", "Every job is prepared against a checklist, checked by a senior reviewer and comes back with one clear query list."],
  ["06", "Regular check-ins", "We go through feedback and review points with you, so each period runs more smoothly than the last."],
];

const models: { n: string; title: string; text: string; points: string[] }[] = [
  {
    n: "M1",
    title: "Pay per hour",
    text: "Buy a block of hours and use them on whatever you need. The simplest way to try us without handing over a whole workload.",
    points: ["Ad-hoc and overflow work", "Pay only for time used"],
  },
  {
    n: "M2",
    title: "Pay per job",
    text: "A fixed price per job: a VAT quarter, a set of year-end accounts, monthly bookkeeping for a client. Cost follows the volume of work.",
    points: ["Known cost before we start", "Good for seasonal peaks"],
  },
  {
    n: "M3",
    title: "Dedicated team",
    text: "A dedicated ZAH team member works on your clients every day, learns your processes and becomes part of your practice.",
    points: ["Same people on your clients", "Best for steady, ongoing volume"],
  },
];

const needs = [
  "Access to the client files in your accounting software",
  "Your templates, checklists and house style",
  "A named contact for queries at your practice",
  "Your preferred deadlines and review points",
];

const faqs = [
  { question: "How long does it take to get started?", answer: "Once the scope is agreed and secure access is set up, we can start on your three free jobs. The pace after that is up to you." },
  { question: "Do we have to commit to a minimum volume?", answer: "No. Many practices start with a few jobs or a single service and add more once they are happy with the quality." },
  { question: "When does your team work?", answer: "Monday to Friday, 11:00–20:00 India time. That is 05:30–14:30 UK time in winter (GMT) and 06:30–15:30 in summer (BST), so work moves on during your morning. We reply to queries within one working day." },
  { question: "Who talks to our clients?", answer: "Usually your practice does. We send our queries to you in one clear list, and you decide what goes to the client." },
  { question: "How is your pricing structured?", answer: "It is flexible: per hour, a fixed price per job, or a dedicated team. The pricing calculator gives an indicative range for your mix of work, and we confirm a quote once we understand your volumes." },
  { question: "Can we start with just a few hours?", answer: "Yes. Many practices do not hand over all their work at the start. You can begin with a small block of hours or a handful of jobs and scale up when you are comfortable." },
  { question: "Can we switch between models?", answer: "Yes. Many practices start per hour or per job and move to a dedicated team once their volume is steady." },
];

export default function HowWeWorkPage() {
  return (
    <div className="wp">
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / How we work
          </span>
          <span>Ref: ZAH/PROCESS/01</span>
          <span>Prepared: ZAH team · Reviewed: senior reviewer · Approved: you</span>
        </nav>

        <div className="hero single">
          <div>
            <div className="eb">How we work</div>
            <h1 className="serif">A simple, low-risk way to add capacity.</h1>
            <p className="sub">
              From the first call to regular delivery, this is exactly how working with ZAH runs, and
              the three ways practices choose to work with us.
            </p>
            <div className="ctas">
              <Link href={TRIAL_HREF} className="btn">
                Test us on 3 free jobs
              </Link>
              <a href={siteConfig.bookingUrl} className="lnk" target="_blank" rel="noopener noreferrer">
                Book a call →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* A – process */}
      <section id="process" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">A</span>
            <h2 className="serif">From first call to reviewed delivery</h2>
            <span className="r mono">Six steps</span>
          </div>
          <div className="svc">
            {steps.map(([n, t, d]) => (
              <div key={n} className="pr">
                <span className="n">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B – review trail */}
      <section id="review">
        <div className="c">
          <div className="sh">
            <span className="l">B</span>
            <h2 className="serif">How every job is reviewed</h2>
            <span className="r mono">Same trail on every engagement</span>
          </div>
          <div className="flow">
            <div className="fs">
              <span className="init">PR</span>
              <div>
                <b>1. Prepared</b>
                <p>
                  <u>Who:</u> a ZAH team member
                  <br />
                  <u>What:</u> works the job in your software, using our written checklist for that
                  service
                </p>
              </div>
            </div>
            <div className="arr" aria-hidden="true">→</div>
            <div className="fs">
              <span className="init">RV</span>
              <div>
                <b>2. Senior review</b>
                <p>
                  <u>Who:</u> a senior ZAH reviewer
                  <br />
                  <u>What:</u> checks the work and sends any questions to you in one clear list
                </p>
              </div>
            </div>
            <div className="arr" aria-hidden="true">→</div>
            <div className="fs you">
              <span className="init" style={{ borderColor: "#1e7a45", color: "#1e7a45" }}>
                YOU
              </span>
              <div>
                <b>3. Your sign-off</b>
                <p>
                  <u>Who:</u> your practice
                  <br />
                  <u>What:</u> you review, approve and file. The client stays yours.
                </p>
              </div>
            </div>
          </div>
          <p className="note">Nothing is filed by ZAH without your practice&apos;s approval.</p>
        </div>
      </section>

      {/* C – models */}
      <section id="models" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">C</span>
            <h2 className="serif">Three ways to work with us</h2>
            <span className="r mono">Start small, scale when ready</span>
          </div>
          <div className="wq models">
            {models.map((m) => (
              <div key={m.n} className="w">
                <span className="id">{m.n}</span>
                <h3 className="serif">{m.title}</h3>
                <p>{m.text}</p>
                <ul className="ticks">
                  {m.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="more">
            <Link href="/pricing-calculator" className="lnk">
              See indicative ranges in the pricing calculator →
            </Link>
          </p>
        </div>
      </section>

      {/* D – Nexus */}
      <section id="nexus" className="nx">
        <div className="c">
          <div className="sh">
            <span className="l">D</span>
            <h2 className="serif">Every job tracked in ZAH Nexus</h2>
            <span className="r mono">Our in-house workflow platform</span>
          </div>
          <div className="nxg">
            <ul>
              <li>
                <b>Tracked stages:</b> assigned, preparing, internal review and delivered
              </li>
              <li>
                <b>Service checklists:</b> completed before review
              </li>
              <li>
                <b>Deadlines:</b> VAT quarters, year-ends and 31 January planned in advance
              </li>
              <li>
                <b>Clear ownership:</b> a named preparer and reviewer on every job
              </li>
            </ul>
            <ul>
              <li>
                <b>UK team login:</b> your team logs in to track jobs and review the work
              </li>
              <li>
                <b>Review points:</b> your queries are answered and closed against the job
              </li>
              <li>
                <Link href="/nexus" className="lnk">
                  More about ZAH Nexus →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* E – getting ready + FAQ */}
      <section id="faq">
        <div className="c">
          <div className="sh">
            <span className="l">E</span>
            <h2 className="serif">Getting ready, and common questions</h2>
          </div>
          <div className="nxg ready">
            <div>
              <div className="lab">What we need from you</div>
              <ul className="plain">
                {needs.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <p className="more">
                <Link href="/security" className="lnk">
                  How we protect your data →
                </Link>
              </p>
              <p className="more">
                <Link href="/blog/outsourcing-accounting-to-india-uk-gdpr-checklist" className="lnk">
                  UK GDPR checklist for outsourcing to India →
                </Link>
              </p>
            </div>
            <div>
              <FaqAccordion items={faqs} idPrefix="how" />
            </div>
          </div>
        </div>
      </section>

      {/* F – start */}
      <section id="start" className="startsec">
        <div className="c">
          <div className="start">
            <div>
              <div className="lab">F · Start here</div>
              <div className="bignum">3</div>
              <h2 className="serif">jobs, free. Judge us on your own work.</h2>
              <p style={{ color: "#3a4a60" }}>
                Any three jobs, across any of our services. See the work, the review trail and the
                communication before you commit.
              </p>
              <div className="ctas">
                <Link href={TRIAL_HREF} className="btn">
                  Test us on 3 free jobs
                </Link>
                <a href={siteConfig.bookingUrl} className="lnk" target="_blank" rel="noopener noreferrer">
                  Book a call →
                </a>
              </div>
            </div>
            <div className="st3">
              <div>
                <b>1. A short call</b>Your software, your templates, what is piling up.
              </div>
              <div>
                <b>2. Secure set-up</b>DPA signed, access agreed.
              </div>
              <div>
                <b>3. Three jobs, reviewed</b>Delivered through the same trail as every paid job.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
