import type { Metadata } from "next";
import Link from "next/link";

import "../home-paper.css";
import { FaqAccordion } from "@/components/marketing/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { assurancePackHref, neverDo, securityGroups } from "@/content/trust";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Data Security & Quality Control",
  description:
    "How ZAH KPO protects UK practices' client data: signed DPA and IDTA, MFA, encrypted company laptops, USB storage blocked, and a senior review on every job.",
  path: "/security",
  keywords: ["accounting outsourcing data security", "GDPR outsourcing India", "quality control outsourcing"],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Security & quality" }];

const quality: [string, string][] = [
  ["Preparer and senior reviewer", "Every job is prepared by a ZAH team member and checked by a senior reviewer before it reaches you."],
  ["Service checklists", "A short checklist for each service must be complete before work goes to review."],
  ["Documented procedures", "Standard procedures mean the same standard on every job, whoever prepares it."],
  ["Review points in ZAH Nexus", "Your UK team raises review points in ZAH Nexus; we answer and close each one, and lessons carry into the next period."],
  ["One query list", "Questions come back to you in one clear list, not scattered emails."],
  ["You sign off", "Your practice reviews, approves and files. Nothing is filed by ZAH without your approval."],
];

const faqs = [
  { question: "Where is our clients' data stored?", answer: "Wherever possible we work inside your own software and document portal, so the data stays on your systems and you control access. Any working files are kept only in our business Microsoft 365 and on encrypted company laptops." },
  { question: "Do your staff sign confidentiality agreements?", answer: "Yes. Everyone signs a confidentiality agreement and a data protection undertaking before they get access, and an exit declaration when they leave." },
  { question: "Can our team audit your controls?", answer: "Yes. Our Client Assurance Pack covers our security measures with evidence, and the DPA gives you information and audit rights. Ask us for the pack - we share it under NDA." },
  { question: "Do you use AI tools on client data?", answer: "Only approved business tools under our written AI policy. Client data is never put into free or consumer AI tools." },
  { question: "What do we need for UK GDPR?", answer: "An Article 28 data processing agreement and a transfer safeguard for access from India - the ICO's IDTA or the UK Addendum - with a transfer risk assessment. We provide all of them. See our UK GDPR page for the detail." },
  { question: "What happens if we stop working together?", answer: "You remove our access to your systems, and any working files we hold are returned or deleted, with a deletion certificate on request." },
];

export default function SecurityPage() {
  return (
    <div className="wp">
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / Security &amp; quality
          </span>
          <span>Ref: ZAH/SEC/01</span>
          <span>Agreed in writing before work starts</span>
        </nav>
        <div className="hero single">
          <div>
            <div className="eb">Security &amp; quality</div>
            <h1 className="serif">Your clients&apos; data protected. Every job checked.</h1>
            <p className="sub">
              Trust is the whole job. This is how we keep your clients&apos; information safe and make sure
              the work you receive is right.
            </p>
            <div className="ctas">
              <a href={assurancePackHref} className="btn">
                Request our assurance pack
              </a>
              <Link href="/gdpr" className="lnk">
                Our UK GDPR approach →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* A – contracts */}
      <section id="contracts" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">A</span>
            <h2 className="serif">Signed before any file is shared</h2>
            <span className="r mono">UK GDPR</span>
          </div>
          <div className="sec">
            <div>
              <b>Article 28 DPA</b>
              <span>Where ZAH acts as processor, signed before any file is shared.</span>
            </div>
            <div>
              <b>UK transfer documents</b>
              <span>ICO IDTA or UK Addendum, with a transfer risk assessment.</span>
            </div>
            <div>
              <b>Controlled access</b>
              <span>Work only in the systems and permissions you authorise.</span>
            </div>
            <div>
              <b>Breach notice</b>
              <span>Within 24 hours where practicable.</span>
            </div>
          </div>
          <p className="secn">
            ZAH is working towards ISO 9001 and ISO 27001. We are not certified yet and say so.
          </p>
        </div>
      </section>

      {/* B – controls */}
      <section id="controls">
        <div className="c">
          <div className="sh">
            <span className="l">B</span>
            <h2 className="serif">Controls we can show you, not just describe</h2>
            <span className="r mono">Evidence in our Client Assurance Pack</span>
          </div>
          <div className="svc">
            {securityGroups.map((g, i) => (
              <div key={g.title} className="pr">
                <span className="n">B{i + 1}</span>
                <h3>{g.title}</h3>
                <ul className="ticks">
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="more">
            <a href={assurancePackHref} className="lnk">
              Request the evidence (shared under NDA) →
            </a>
          </p>
        </div>
      </section>

      {/* C – never */}
      <section id="never" className="nx">
        <div className="c">
          <div className="sh">
            <span className="l">C</span>
            <h2 className="serif">What we never do with your clients&apos; data</h2>
            <span className="r mono">Signed by every member of the team</span>
          </div>
          <ul className="never">
            {neverDo.map((n) => (
              <li key={n}>
                <span aria-hidden="true">✕</span>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* D – quality */}
      <section id="quality" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">D</span>
            <h2 className="serif">How we check every job</h2>
            <span className="r mono">Prepared · reviewed · signed off by you</span>
          </div>
          <div className="svc">
            {quality.map(([t, d], i) => (
              <div key={t} className="pr">
                <span className="n">D{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E – FAQ */}
      <section id="faq">
        <div className="c faqwrap">
          <div className="sh">
            <span className="l">E</span>
            <h2 className="serif">Security questions</h2>
          </div>
          <FaqAccordion items={faqs} idPrefix="security" />
          <p className="more">
            <Link href="/gdpr" className="lnk">
              Our UK GDPR approach →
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
              <h2 className="serif">jobs, free. Judge us on your own work.</h2>
              <p style={{ color: "#3a4a60" }}>
                The DPA and transfer documents are signed before your first free job starts.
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
