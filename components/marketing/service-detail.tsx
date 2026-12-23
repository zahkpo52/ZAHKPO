import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import "@/app/home-paper.css";
import type { OfferingBase } from "@/types/content";
import { FaqAccordion } from "./faq-section";
import type { Crumb } from "./breadcrumb";
import { siteConfig } from "@/lib/site";
import { PracticeCheckButton } from "@/components/marketing/practice-check";

export interface ReadingItem {
  href: string;
  title: string;
  description: string;
}

export interface RelatedItem {
  href: string;
  title: string;
  summary: string;
  icon: LucideIcon;
}

const TRIAL_HREF = "/contact?offer=free-trial";
const SA_NOTICE_UNTIL = Date.UTC(2027, 1, 1);

export function ServiceDetail({
  offering,
  crumbs,
  related,
  reading = [],
}: {
  offering: OfferingBase;
  crumbs: Crumb[];
  related: RelatedItem[];
  reading?: ReadingItem[];
}) {
  const code = offering.slug.toUpperCase().replace(/-/g, "");
  // Seasonal box on the personal tax page; hidden automatically on builds from 1 Feb 2027.
  const showSaNotice = offering.slug === "personal-tax" && Date.now() < SA_NOTICE_UNTIL;
  return (
    <div className="wp">
      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            {crumbs.map((c, i) => (
              <span key={c.label}>
                {i > 0 ? " / " : ""}
                {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
              </span>
            ))}
          </span>
          <span>Ref: ZAH/SVC/{code.slice(0, 10)}</span>
          <span>Prepared: ZAH team · Reviewed: senior reviewer · Approved: you</span>
        </nav>

        <div className="hero">
          <div>
            <div className="eb">{offering.hero.eyebrow}</div>
            <h1 className="serif">{offering.hero.heading}</h1>
            <p className="sub">{offering.hero.subheading}</p>
            <div className="ctas">
              <Link href={TRIAL_HREF} className="btn">
                Test us on 3 free jobs
              </Link>
              <a href={siteConfig.bookingUrl} className="lnk" target="_blank" rel="noopener noreferrer">
                Book a call →
              </a>
            </div>
              <div className="pc-launch">
              <span>Not sure what to hand over first?</span>
              <PracticeCheckButton source="service_hero" />
            </div>
            {showSaNotice ? (
              <div className="sa-note" role="note">
                <b>January Self Assessment capacity</b>
                <p>
                  The 31 January deadline for 2025&ndash;26 online returns is close. We have limited
                  spaces left for Self Assessment preparation for UK practices this January. You send the records, we
                  prepare the return in your software with a working paper and one clear query list, and
                  you review and file. Your first 3 jobs are free.
                </p>
                <div className="ctas">
                  <Link href={TRIAL_HREF} className="btn">
                    Start your free trial
                  </Link>
                  <a href={siteConfig.bookingUrl} className="lnk" target="_blank" rel="noopener noreferrer">
                    Book a 15-minute call →
                  </a>
                </div>
              </div>
            ) : null}
          </div>
          <div className="jobsheet" aria-label={`${offering.title} checklist`}>
            <div className="jh mono">
              <b>Job sheet · {offering.title}</b>
              <span>Checklist</span>
            </div>
            <ul>
              {offering.deliverables.slice(0, 6).map((d) => (
                <li key={d.title}>
                  <span className="bx" aria-hidden="true">
                    ✓
                  </span>
                  {d.title}
                </li>
              ))}
            </ul>
            <div className="jf mono">
              <span>PR: ZAH team</span>
              <span>RV: senior reviewer</span>
              <span className="you">Sign-off: you</span>
            </div>
          </div>
        </div>
      </div>

      {/* A – what we handle */}
      <section id="scope" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">A</span>
            <h2 className="serif">What we handle</h2>
            <span className="r mono">Scope agreed with each practice</span>
          </div>
          <div className="svc">
            {offering.deliverables.map((d, i) => (
              <div key={d.title} className="pr">
                <span className="n">A{i + 1}</span>
                <h3>{d.title}</h3>
                <p>{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B – process */}
      {offering.process?.length ? (
        <section id="process">
          <div className="c">
            <div className="sh">
              <span className="l">B</span>
              <h2 className="serif">How it works</h2>
              <span className="r mono">From handover to sign-off</span>
            </div>
            <ol className="steps">
              {offering.process.map((s, i) => (
                <li key={s.title}>
                  <span className="init">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <b>{s.title}</b>
                    <p>{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="note">Nothing is filed by ZAH without your practice&apos;s approval.</p>
          </div>
        </section>
      ) : null}

      {/* C – why */}
      <section id="why" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">C</span>
            <h2 className="serif">Why practices hand this to ZAH</h2>
          </div>
          <div className="svc four">
            {offering.benefits.map((b, i) => (
              <div key={b.title} className="pr">
                <span className="n">C{i + 1}</span>
                <h3>{b.title}</h3>
                <p>{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D – next steps */}
      <section id="next">
        <div className="c">
          <div className="sh">
            <span className="l">D</span>
            <h2 className="serif">Before you decide</h2>
          </div>
          <div className="wq models">
            <Link href="/pricing-calculator" className="w card-link">
              <span className="id">D1</span>
              <h3 className="serif">Pricing</h3>
              <p>Per hour, a fixed price per job, or a dedicated team. See an indicative range for your mix of work.</p>
              <span className="lnk">Open the pricing calculator →</span>
            </Link>
            <Link href="/sample-working-papers" className="w card-link">
              <span className="id">D2</span>
              <h3 className="serif">See the output</h3>
              <p>Download the VAT, bank reconciliation and year-end files we hand back.</p>
              <span className="lnk">Download samples →</span>
            </Link>
            <Link href={TRIAL_HREF} className="w card-link gold">
              <span className="id">D3</span>
              <h3 className="serif">Your first 3 jobs are free</h3>
              <p>Prepared, reviewed twice and tracked in ZAH Nexus. Judge the quality before you pay.</p>
              <span className="lnk">Claim your 3 free jobs →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* E – FAQ */}
      {offering.faqs?.length ? (
        <section id="faq" className="paperbg">
          <div className="c faqwrap">
            <div className="sh">
              <span className="l">E</span>
              <h2 className="serif">Common questions</h2>
            </div>
            <FaqAccordion items={offering.faqs} idPrefix={offering.slug} />
          </div>
        </section>
      ) : null}

      {/* F – related */}
      {related.length || reading.length ? (
        <section id="related">
          <div className="c">
            <div className="sh">
              <span className="l">F</span>
              <h2 className="serif">Related</h2>
            </div>
            <div className="svc">
              {related.map((r) => (
                <Link key={r.href} href={r.href}>
                  <span className="n">Service</span>
                  <h3>{r.title}</h3>
                  <p>{r.summary}</p>
                </Link>
              ))}
              {reading.map((r) => (
                <Link key={r.href} href={r.href}>
                  <span className="n">Guide</span>
                  <h3>{r.title}</h3>
                  <p>{r.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Start */}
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
