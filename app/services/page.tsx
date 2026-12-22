import type { Metadata } from "next";
import Link from "next/link";

import "../home-paper.css";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { serviceCategories, services } from "@/content/services";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Outsourced Accounting Services for UK Firms",
  description:
    "Bookkeeping, year-end, VAT, payroll, tax and audit support for UK accountancy practices. Prepared by ZAH, reviewed twice, signed off by you.",
  path: "/services",
  keywords: ["outsourced accounting services", "audit support outsourcing", "accounting outsourcing UK practices"],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Services" }];

const TRIAL_HREF = "/contact?offer=free-trial";

const categoryCopy: Record<string, string> = {
  "Core Finance & Accounting": "Books, year-end and monthly reporting",
  Compliance: "VAT, payroll, CIS and tax",
  "CFO & Advisory": "Forecasting and reporting support",
  "Audit Support": "Working papers and file preparation",
  "Company Secretarial": "Company set-up and registrations",
};

export default function ServicesPage() {
  return (
    <div className="wp">
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / Services
          </span>
          <span>Ref: ZAH/SVC/INDEX</span>
          <span>Scope agreed with each practice</span>
        </nav>

        <div className="hero single">
          <div>
            <div className="eb">Services</div>
            <h1 className="serif">The routine work, prepared and reviewed before it reaches you.</h1>
            <p className="sub">
              Pick the work your practice wants to hand over. Every job is done in your software, to your
              templates, prepared against a checklist and checked by a senior reviewer. You approve and
              file.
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

      {serviceCategories.map((category, i) => {
        const items = services.filter((s) => s.category === category);
        if (!items.length) return null;
        const letter = String.fromCharCode(65 + i);
        return (
          <section key={category} className={i % 2 === 0 ? "paperbg" : undefined}>
            <div className="c">
              <div className="sh">
                <span className="l">{letter}</span>
                <h2 className="serif">{category}</h2>
                <span className="r mono">{categoryCopy[category]}</span>
              </div>
              <div className="svc">
                {items.map((s, j) => (
                  <Link key={s.slug} href={`/services/${s.slug}`}>
                    <span className="n">
                      {letter}
                      {j + 1}
                    </span>
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section id="start" className="startsec">
        <div className="c">
          <div className="start">
            <div>
              <div className="lab">Start here</div>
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
