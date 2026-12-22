import type { Metadata } from "next";
import Link from "next/link";

import "../home-paper.css";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { PracticeCheckButton } from "@/components/marketing/practice-check";

export const metadata: Metadata = buildMetadata({
  title: "3 Free Jobs for UK Accounting Practices",
  description:
    "New to ZAH KPO? Your first 3 jobs are free, any service. Prepared, reviewed twice and tracked in ZAH Nexus, so you judge the work before you pay.",
  path: "/free-trial",
  keywords: ["free trial accounting outsourcing", "outsourced bookkeeping free trial UK", "try outsourcing accounting free"],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "3 free jobs" }];

const FORM_HREF = "/contact?offer=free-trial";

const faqs = [
  {
    question: "Who can claim the 3 free jobs?",
    answer: "UK accounting practices that have not worked with ZAH KPO before. One offer per practice.",
  },
  {
    question: "Which jobs can we send?",
    answer: "Any three jobs from our services: for example a VAT return, a month of bookkeeping, a set of year-end accounts or a payroll run. We agree the scope of each job with you in writing before we start.",
  },
  {
    question: "Is there any obligation afterwards?",
    answer: "No. The three jobs are free of charge, and there is no obligation to continue.",
  },
  {
    question: "What about our clients' data?",
    answer: "Before you share any client data, we sign a data processing agreement and the UK transfer documents with your practice.",
  },
  {
    question: "Who files the work?",
    answer: "Your practice. You review and approve the work, and you stay responsible for anything filed with HMRC or Companies House.",
  },
];

export default function FreeTrialPage() {
  return (
    <div className="wp">
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / 3 free jobs
          </span>
          <span>Ref: ZAH/TRIAL/01</span>
          <span>For UK accountancy practices new to ZAH</span>
        </nav>

        <div className="hero">
          <div>
            <div className="eb">Try us first</div>
            <h1 className="serif">Your first 3 jobs are free. Judge us on your own work.</h1>
            <p className="sub">
              Send us any three jobs, across any of our services. Each one is done in your software, to
              your templates, checked by a senior reviewer and tracked in ZAH Nexus, exactly like paid
              work. If you are not happy, you owe nothing.
            </p>
            <div className="ctas">
              <Link href={FORM_HREF} className="btn">
                Claim your 3 free jobs
              </Link>
              <a href={siteConfig.bookingUrl} className="lnk" target="_blank" rel="noopener noreferrer">
                Book a call first →
              </a>
            </div>
            <div className="pc-launch">
              <span>Not sure what to hand over first?</span>
              <PracticeCheckButton source="free_trial" />
            </div>

          </div>
          <div className="jobsheet" aria-label="What is included">
            <div className="jh mono">
              <b>Free trial · what you get</b>
              <span>3 jobs</span>
            </div>
            <ul>
              {[
                "Any three jobs, any service",
                "Scope agreed in writing first",
                "DPA and UK transfer documents signed",
                "Prepared against our checklist",
                "Checked by a senior reviewer",
                "Tracked in ZAH Nexus",
                "No obligation to continue",
              ].map((t) => (
                <li key={t}>
                  <span className="bx" aria-hidden="true">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="jf mono">
              <span>Cost: £0</span>
              <span className="you">Sign-off: you</span>
            </div>
          </div>
        </div>
      </div>

      <section id="steps" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">A</span>
            <h2 className="serif">How it works</h2>
            <span className="r mono">Usually started within days</span>
          </div>
          <ol className="steps">
            {[
              ["Tell us about your practice", "Use the form: your software, the services you are thinking of handing over and what is piling up."],
              ["A short call", "We agree the three jobs, your templates and your review points."],
              ["Secure set-up", "The DPA and UK transfer documents are signed, and you give our team named access to your software."],
              ["We prepare and review", "Each job is prepared against a checklist, checked by a senior reviewer, and comes back with one clear query list."],
              ["You decide", "Review the work. If you want to continue, we agree a model: per hour, per job or a dedicated team."],
            ].map(([t, d], i) => (
              <li key={t}>
                <span className="init">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="note">
            Nothing is filed by ZAH without your practice&apos;s approval. Full terms:{" "}
            <Link href="/terms#free-trial" className="lnk">
              free trial terms
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="faq">
        <div className="c faqwrap">
          <div className="sh">
            <span className="l">B</span>
            <h2 className="serif">Questions about the free jobs</h2>
          </div>
          <dl className="glance one">
            {faqs.map((f) => (
              <div key={f.question}>
                <dt>{f.question}</dt>
                <dd>{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="start" className="startsec">
        <div className="c">
          <div className="start">
            <div>
              <div className="lab">Start here</div>
              <div className="bignum">3</div>
              <h2 className="serif">jobs, free. No obligation.</h2>
              <p style={{ color: "#3a4a60" }}>
                Tell us about your practice and we will arrange a short call.
              </p>
              <div className="ctas">
                <Link href={FORM_HREF} className="btn">
                  Claim your 3 free jobs
                </Link>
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
