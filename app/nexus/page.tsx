import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import "../home-paper.css";
import { FaqAccordion } from "@/components/marketing/faq-section";
import { NexusBridge } from "@/components/marketing/nexus";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "ZAH Nexus: One Workspace for Your Team and Ours",
  description:
    "ZAH Nexus is our in-house workflow platform. UK accountancy practices see every job, checklist, review point and deadline in one workspace. Real screens inside.",
  path: "/nexus",
  keywords: ["outsourced accounting workflow", "accounting outsourcing portal", "offshore accounting team visibility"],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "ZAH Nexus" }];

const TRIAL_HREF = "/contact?offer=free-trial";

const gaps = [
  {
    worry: "“We never know where a job stands.”",
    answer: "Every job shows a live stage - assigned, preparing, internal review, with your team, completed.",
  },
  {
    worry: "“Queries get lost in long email chains.”",
    answer: "Review points are logged against the job, answered there and closed - nothing sits in an inbox.",
  },
  {
    worry: "“The same mistake comes back next quarter.”",
    answer: "Feedback stays on the client record, so the preparer sees last period's points before starting.",
  },
  {
    worry: "“Deadlines depend on someone remembering.”",
    answer: "VAT quarters, year-ends and 31 January are planned back from the due date for every client.",
  },
];

const features = [
  { title: "Live job status", text: "Each job moves through the same tracked stages, so your UK team always knows what is being prepared, what is in review and what is ready." },
  { title: "A checklist for every service", text: "VAT, bookkeeping, year-end and Self Assessment each have a short checklist. A job cannot go to review until it is complete." },
  { title: "Two levels of review", text: "Work is prepared, then checked by a ZAH reviewer, before it reaches your team for final review." },
  { title: "Review points in one place", text: "Raise a point on the job. We reply with workings - clarifications are answered, genuine mistakes are acknowledged and fixed." },
  { title: "Deadlines tracked for you", text: "Every client's VAT quarters, year-end and tax deadlines sit on one calendar, with work scheduled ahead of the due date." },
  { title: "Clear ownership", text: "A named preparer and reviewer on every job, so you always know who to speak to." },
  { title: "Call notes become tasks", text: "Action points from our catch-up calls are recorded and turned into tasks, so what we agree actually gets done." },
  { title: "Lessons carry forward", text: "Feedback is kept against each client, so quality improves period after period rather than starting from scratch." },
];

const flow = [
  { title: "You send the work", text: "Records arrive in your software or portal as usual. We log the job in Nexus with its deadline." },
  { title: "We prepare", text: "A named ZAH team member works through the service checklist inside your accounting software." },
  { title: "We review", text: "A ZAH reviewer checks the work and clears any points before it leaves us." },
  { title: "Your team reviews", text: "Your UK team sees the job in Nexus, reviews it and raises any review points." },
  { title: "Close and file", text: "Points are answered and closed. You approve and file from your own software." },
];

const faqs = [
  { question: "Do we need to install anything to use ZAH Nexus?", answer: "No. ZAH Nexus runs in the browser. Your UK team is given its own login to track jobs and raise review points." },
  { question: "Does ZAH Nexus replace Xero, QuickBooks or our practice software?", answer: "No. The accounting work is still done in your own software. Nexus sits alongside it and tracks the workflow - who is doing what, where each job stands and what is due next." },
  { question: "Who files returns with HMRC and Companies House?", answer: "Your firm does, from your own software, once you have reviewed and approved the work. ZAH prepares and reviews; you stay in control of filing." },
  { question: "Can we still use email and calls?", answer: "Of course. Nexus keeps the job record and review points in one place, and we still speak regularly so nothing depends on a screen alone." },
];

export default function NexusPage() {
  return (
    <div className="wp">
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / ZAH Nexus
          </span>
          <span>Ref: ZAH/NEXUS/01</span>
          <span>Our in-house workflow platform</span>
        </nav>
        <div className="hero single">
          <div>
            <div className="eb">ZAH Nexus</div>
            <h1 className="serif">One workspace for your UK team and ours.</h1>
            <p className="sub">
              Distance is the biggest worry with outside support. ZAH Nexus, the platform our team works
              in every day, closes that gap: every job, checklist, review point and deadline in one place.
            </p>
            <div className="ctas">
              <Link href={TRIAL_HREF} className="btn">
                Test us on 3 free jobs
              </Link>
              <a href={siteConfig.nexusDemoUrl} className="btn gold" target="_blank" rel="noopener noreferrer">
                See the demo
              </a>
              <Link href="/contact" className="lnk">
                See it on a call →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Real screens */}
      <section id="screens" className="nx">
        <div className="c">
          <div className="sh">
            <span className="l">A</span>
            <h2 className="serif">The real screens</h2>
            <span className="r mono">Names hidden for confidentiality</span>
          </div>
          <div className="screens">
            <figure className="shot">
              <div className="bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>ZAH Nexus · Practice overview</span>
              </div>
              <Image
                src="/images/nexus/nexus-dashboard.webp"
                alt="ZAH Nexus practice overview: work needing attention by service, with clients, deliverables and team capacity"
                width={1600}
                height={708}
                sizes="(max-width: 900px) 100vw, 1100px"
              />
            </figure>
            <figure className="shot">
              <div className="bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>ZAH Nexus · VAT Hub</span>
              </div>
              <Image
                src="/images/nexus/nexus-vat-hub.webp"
                alt="ZAH Nexus VAT Hub: active returns, overdue filings, deadlines and returns filed with HMRC"
                width={1537}
                height={802}
                sizes="(max-width: 900px) 100vw, 1100px"
              />
            </figure>
          </div>
          <p className="illus">
            Real ZAH Nexus screens. Practice and staff names are hidden to protect client confidentiality.
          </p>
          <div className="ctas">
            <a href={siteConfig.nexusDemoUrl} className="btn gold" target="_blank" rel="noopener noreferrer">
              See the demo
            </a>
            <span className="demo-note">Click through Nexus yourself. A made-up practice, no login needed.</span>
          </div>
        </div>
      </section>

      {/* B – why */}
      <section id="why">
        <div className="c">
          <div className="sh">
            <span className="l">B</span>
            <h2 className="serif">Outsourcing fails on visibility, not on skill</h2>
            <span className="r mono">Built around what UK partners ask us</span>
          </div>
          <div className="wq">
            {gaps.map((g, i) => (
              <div key={g.worry} className="w">
                <span className="id">N{i + 1}</span>
                <p className="fear">{g.worry}</p>
                <p className="ans">
                  <b>In Nexus:</b> {g.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C – bridge */}
      <section id="bridge" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">C</span>
            <h2 className="serif">Your practice and our team, on the same page</h2>
          </div>
          <NexusBridge />
        </div>
      </section>

      {/* D – features */}
      <section id="features">
        <div className="c">
          <div className="sh">
            <span className="l">D</span>
            <h2 className="serif">What it does</h2>
            <span className="r mono">Built around how UK accounting work flows</span>
          </div>
          <div className="svc four">
            {features.map((f, i) => (
              <div key={f.title} className="pr">
                <span className="n">D{i + 1}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E – flow */}
      <section id="flow" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">E</span>
            <h2 className="serif">A job in Nexus, start to finish</h2>
          </div>
          <ol className="steps">
            {flow.map((s, i) => (
              <li key={s.title}>
                <span className="init">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <b>{s.title}</b>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="note">Nothing is filed by ZAH without your practice&apos;s approval.</p>
        </div>
      </section>

      {/* F – FAQ */}
      <section id="faq">
        <div className="c faqwrap">
          <div className="sh">
            <span className="l">F</span>
            <h2 className="serif">Questions about ZAH Nexus</h2>
          </div>
          <FaqAccordion items={faqs} idPrefix="nexus" />
          <p className="more">
            <Link href="/how-we-work" className="lnk">
              How we work →
            </Link>{" "}
            ·{" "}
            <Link href="/security" className="lnk">
              Security and data →
            </Link>
          </p>
        </div>
      </section>

      <section id="start" className="startsec">
        <div className="c">
          <div className="start">
            <div>
              <div className="lab">Start here</div>
              <div className="bignum">3</div>
              <h2 className="serif">jobs, free. See Nexus on your own work.</h2>
              <p style={{ color: "#3a4a60" }}>
                Any three jobs, across any of our services, tracked in ZAH Nexus from day one.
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
