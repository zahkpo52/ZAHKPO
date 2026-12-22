import type { Metadata } from "next";
import Link from "next/link";

import "../home-paper.css";
import { PricingEstimator } from "@/components/marketing/pricing-estimator";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Outsourced Accounting Pricing Calculator for UK Practices",
  description:
    "Estimate what outsourcing bookkeeping, VAT, year-end accounts, Self Assessment and payroll to ZAH KPO could cost your UK practice. Indicative ranges, senior review included, first 3 jobs free.",
  path: "/pricing-calculator",
  keywords: ["outsourced accounting pricing UK", "outsourced bookkeeping cost for accountants", "offshore accounting price per hour", "white label accounting pricing UK"],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Free tools", href: "/free-tools" }, { label: "Pricing calculator" }];

const TRIAL_HREF = "/contact?offer=free-trial";

const models = [
  { n: "M1", name: "Per hour", range: "£10 - £16 an hour", text: "Pay only for the time worked. Good for ad-hoc work, catch-up projects and busy seasons." },
  { n: "M2", name: "Per job", range: "Fixed price per job", text: "A fixed fee per return or set of accounts, agreed before we start. No surprises at the end." },
  { n: "M3", name: "Dedicated team", range: "£1,100 - £1,800 a month", text: "A full-time ZAH team member working only for your practice, managed and reviewed by us." },
];

const jobs = [
  ["Bookkeeping", "£35 - £120 per client a month"],
  ["VAT return", "£25 - £60 per return"],
  ["Year-end accounts and CT600", "£150 - £350 per company"],
  ["Self Assessment return", "£50 - £120 per return"],
  ["Payroll", "£3 - £6 per payslip"],
  ["CIS return", "£15 - £35 per month"],
  ["Management accounts", "£60 - £180 per client a month"],
];

const faqs = [
  {
    question: "How much does it cost to outsource accounting work to ZAH KPO?",
    answer:
      "As a guide, £10 to £16 an hour, or a fixed price per job - for example £25 to £60 for a VAT return or £150 to £350 for small-company year-end accounts and CT600. Your exact quote depends on volume, software and the state of the records, and follows a short call.",
  },
  {
    question: "Why give a range rather than a price list?",
    answer:
      "Two clients with the same service can need very different time - a tidy Xero file with bank feeds is not the same as a year of cash receipts. A range is honest; your fixed quote comes once we have seen a sample.",
  },
  {
    question: "Is the review included in the price?",
    answer:
      "Yes. Every job is prepared by a ZAH team member and checked by a senior reviewer before it reaches you, with a checklist, working papers and tracking in ZAH Nexus.",
  },
  {
    question: "Can we try before we pay?",
    answer: "Yes. UK practices new to ZAH get their first 3 jobs free, across any of our services.",
  },
];

export default function PricingCalculatorPage() {
  return (
    <div className="wp">
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / <Link href="/free-tools">Free tools</Link> / Pricing
          </span>
          <span>Ref: ZAH/PRICE/01</span>
          <span>Indicative ranges, not a quote</span>
        </nav>
        <div className="hero single">
          <div>
            <div className="eb">Pricing</div>
            <h1 className="serif">What would outsourcing cost your practice?</h1>
            <p className="sub">
              Tell us what you would send and how tidy the records usually are. You get an indicative
              monthly range, and every job comes prepared, reviewed twice and ready for your sign-off.
              Your first 3 jobs are free.
            </p>
            <div className="ctas">
              <Link href={TRIAL_HREF} className="btn">
                Test us on 3 free jobs
              </Link>
              <Link href="/contact" className="lnk">
                Get an exact quote →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section id="calculator" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">A</span>
            <h2 className="serif">Estimate your monthly cost</h2>
            <span className="r mono">Takes about a minute</span>
          </div>
          <div className="estimator">
            <PricingEstimator />
          </div>
        </div>
      </section>

      <section id="models">
        <div className="c">
          <div className="sh">
            <span className="l">B</span>
            <h2 className="serif">Three ways to work with us</h2>
            <span className="r mono">Switch any time</span>
          </div>
          <div className="wq models">
            {models.map((m) => (
              <div key={m.name} className="w">
                <span className="id">{m.n}</span>
                <h3 className="serif">{m.name}</h3>
                <p className="price serif">{m.range}</p>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ranges" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">C</span>
            <h2 className="serif">Typical ranges by service</h2>
            <span className="r mono">Per job</span>
          </div>
          <dl className="ranges">
            {jobs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="secn">
            Indicative ranges for UK accounting practices, not a quote. Catch-up work, very high volumes or
            specialist sectors are priced on review.
          </p>
        </div>
      </section>

      <section id="faq">
        <div className="c faqwrap">
          <div className="sh">
            <span className="l">D</span>
            <h2 className="serif">About our pricing</h2>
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
              <h2 className="serif">jobs, free. Then decide.</h2>
              <p style={{ color: "#3a4a60" }}>
                Any three jobs, across any of our services, before you pay anything.
              </p>
              <div className="ctas">
                <Link href={TRIAL_HREF} className="btn">
                  Test us on 3 free jobs
                </Link>
                <Link href="/free-trial" className="lnk">
                  How the free jobs work →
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
