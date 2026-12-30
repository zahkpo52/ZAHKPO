import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import "./home-paper.css";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqAccordion } from "@/components/marketing/faq-section";
import { homeFaqs } from "@/content/home";
import { founders } from "@/content/team";
import { clientTestimonials } from "@/content/testimonials";
import { siteConfig } from "@/lib/site";
import { PracticeCheckButton } from "@/components/marketing/practice-check";

export const metadata: Metadata = buildMetadata({
  title: "ZAH KPO | Extended Finance Operations Team for UK Practices",
  absoluteTitle: true,
  description:
    "Prepared by ZAH, reviewed twice, signed off by you: bookkeeping, year-end, VAT, payroll and tax for UK accounting practices. Your first 3 jobs are free.",
  path: "/",
  keywords: [
    "accounting outsourcing UK",
    "accountancy firm outsourcing",
    "bookkeeping outsourcing",
    "white label accounting",
    "outsourced accounting team",
    "accounting outsourcing India UK GDPR",
    "ZAH Nexus",
    "finance operations team",
    "extended practice team UK accountants",
  ],
});

const TRIAL_HREF = "/contact?offer=free-trial";

const worries = [
  {
    id: "R1",
    fear: "Client data is not safe overseas.",
    answer:
      "an Article 28 DPA and UK transfer documents are signed before you share a single file.",
    from: "HIGH",
  },
  {
    id: "R2",
    fear: "Mistakes will reach my client.",
    answer:
      "every job is prepared against a checklist and checked by a senior reviewer. You review it before anything goes out.",
    from: "HIGH",
  },
  {
    id: "R3",
    fear: "I will lose sight of the work.",
    answer:
      "every job, review point and deadline is tracked in ZAH Nexus, and queries come back to you in one clear list.",
    from: "HIGH",
  },
  {
    id: "R4",
    fear: "I will pay before I know it works.",
    answer: "your first 3 jobs are free, across any of our services.",
    from: "MED",
  },
];

const services = [
  {
    n: "B1",
    slug: "bookkeeping",
    title: "Bookkeeping and reconciliations",
    text: "We keep your clients' books up to date and reconcile the bank and control accounts, so records are ready for month-end and VAT.",
  },
  {
    n: "B2",
    slug: "year-end-accounts",
    title: "Year-end accounts support",
    text: "We prepare the working papers, schedules and draft accounts. You review and finalise them.",
  },
  {
    n: "B3",
    slug: "vat-returns",
    title: "VAT and tax support",
    text: "We prepare VAT returns and reconciliations, and the tax work you agree with us, ready for your review.",
  },
  {
    n: "B4",
    slug: "payroll",
    title: "Payroll and CIS",
    text: "We run payroll schedules and CIS returns, with clear agreement on who does what.",
  },
  {
    n: "B5",
    slug: "management-accounts",
    title: "Management accounts",
    text: "We build monthly reporting packs, budget-versus-actual and cash-flow schedules for your clients.",
  },
  {
    n: "B6",
    slug: "audit-support",
    title: "Audit and practice support",
    text: "We prepare audit files, organise evidence and take on other agreed practice work.",
  },
];

const results = [
  { value: "99%", label: "Jobs delivered on time" },
  { value: "0", label: "Penalties on returns we prepared" },
  { value: "5,000+", label: "Hours delivered for UK practices" },
];

const fileIndex: [string, string, string][] = [
  ["A", "Your worries about outsourcing, answered", "#worries"],
  ["B", "What we prepare", "#services"],
  ["C", "How every job is reviewed", "#review"],
  ["D", "ZAH Nexus: see where work stands", "#nexus"],
  ["E", "Who is behind ZAH", "#founders"],
  ["F", "Start with 3 free jobs", "#start"],
];

export default function HomePage() {
  return (
    <div className="wp">
      <JsonLd data={[faqSchema(homeFaqs)]} />

      <Link href="/free-trial" className="offer">
        New to ZAH? <b>Your first 3 jobs are free</b>, across any of our services.{" "}
        <u>Claim your 3 free jobs →</u>
      </Link>

      <div className="c">
        <div className="ref mono">
          <span>Ref: ZAH/HOME/01</span>
          <span>For: UK accountancy practices</span>
          <span>Prepared: ZAH team · Reviewed: senior reviewer · Approved: you</span>
        </div>

        {/* Hero */}
        <div className="hero">
          <div>
            <div className="eb">Your Extended Finance Operations Team</div>
            <h1 className="serif">Prepared by ZAH. Reviewed twice. Signed off by you.</h1>
            <p className="sub">
              We prepare the routine work for UK accounting practices: bookkeeping, VAT, year-end,
              payroll and tax. It is done in your software, to your templates. A senior reviewer checks
              every job, and nothing goes to your client or HMRC until you approve it.{" "}
              <b>Outsource the work. Keep the control.</b>
            </p>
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
              <PracticeCheckButton source="home_hero" />
            </div>
            <div className="freebox">
              <span className="big">3</span>
              <div>
                <b>jobs free, before you commit</b>
                <br />
                Any three jobs, across any of our services.
              </div>
            </div>
          </div>

          <div className="paper">
            <div className="ph">
              <Image
                src="/images/office-workstations.webp"
                alt="The ZAH KPO team at work in the Khargone delivery centre"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 520px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="cap">Attachment A1 · Our team at work in Khargone, India</div>
            <div className="anno" style={{ left: -26, top: 40 }} aria-hidden="true">
              ✓ your software
            </div>
            <div className="anno" style={{ right: 26, top: 150 }} aria-hidden="true">
              ✓ checklist per job
            </div>
            <div className="stamp" aria-hidden="true">
              REVIEWED ✓
            </div>
          </div>
        </div>

        <div className="lab">File index – read the parts that matter to you</div>
        <nav className="index" aria-label="On this page">
          <div className="h mono">
            <b>ZAH KPO – practice file</b>
            <span>6 sections · about 4 min</span>
          </div>
          <div className="rows">
            {fileIndex.map(([l, t, href]) => (
              <a key={l} href={href}>
                <b>{l}</b>
                {t}
              </a>
            ))}
          </div>
        </nav>
      </div>

      {/* A – worries */}
      <section id="worries">
        <div className="c">
          <div className="sh">
            <span className="l">A</span>
            <h2 className="serif">Your worries about outsourcing, answered</h2>
            <span className="r mono">Ref ZAH/RR/01</span>
          </div>
          <div className="wq">
            {worries.map((w) => (
              <div key={w.id} className="w">
                <span className="id">{w.id}</span>
                <p className="fear">“{w.fear}”</p>
                <p className="ans">
                  <b>How ZAH works:</b> {w.answer}
                </p>
                <span className="lv">
                  <span className="hi">{w.from}</span> → <span className="lo">LOW</span>
                </span>
              </div>
            ))}
          </div>
          <p className="more">
            <Link href="/why-zah-kpo#risk-register" className="lnk">
              See the full risk register →
            </Link>
          </p>
        </div>
      </section>

      {/* B – services */}
      <section id="services" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">B</span>
            <h2 className="serif">What we prepare</h2>
            <span className="r mono">Scope agreed with each practice</span>
          </div>
          <div className="svc">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                <span className="n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Link>
            ))}
          </div>
          <p className="tools">
            We work in the software you already use: Xero, QuickBooks, Sage, FreeAgent, Dext, Hubdoc and
            Excel.
          </p>
        </div>
      </section>

      {/* C – review trail */}
      <section id="review">
        <div className="c">
          <div className="sh">
            <span className="l">C</span>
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

      {/* D – Nexus */}
      <section id="nexus" className="nx">
        <div className="c">
          <div className="sh">
            <span className="l">D</span>
            <h2 className="serif">ZAH Nexus: see where work stands</h2>
            <span className="r mono">Our in-house workflow platform</span>
          </div>
          <p className="lead">
            Most outside teams are a black box. ZAH Nexus is the system our team works in every day, so
            every job has an owner, a status, a review trail and a deadline.
          </p>
          <div className="nxg">
            <div>
              <ul>
                <li>
                  <b>Status</b> on every job, from preparation to filing
                </li>
                <li>
                  <b>Review points</b> logged against the job, answered and closed
                </li>
                <li>
                  <b>Deadlines</b> worked back from HMRC and Companies House dates
                </li>
                <li>
                  <b>Queries</b> sent back to your practice in one clear list
                </li>
              </ul>
              <div className="ctas">
                <a href={siteConfig.nexusDemoUrl} className="btn gold" target="_blank" rel="noopener noreferrer">
                  See the demo
                </a>
                <Link href="/nexus" className="lnk">
                  More about ZAH Nexus →
                </Link>
              </div>
            </div>
            <div>
              <div className="shot">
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
                  sizes="(max-width: 900px) 100vw, 700px"
                />
              </div>
              <div className="shot small">
                <Image
                  src="/images/nexus/nexus-vat-hub.webp"
                  alt="ZAH Nexus VAT Hub: active returns, overdue filings, deadlines and returns filed with HMRC"
                  width={1537}
                  height={802}
                  sizes="(max-width: 900px) 100vw, 420px"
                />
              </div>
              <p className="illus">
                Real ZAH Nexus screens. Practice and staff names are hidden to protect client confidentiality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* E – founders */}
      <section id="founders">
        <div className="c">
          <div className="sh">
            <span className="l">E</span>
            <h2 className="serif">Who is behind ZAH</h2>
            <span className="r mono">Founder-led, close to the work</span>
          </div>
          <div className="fd">
            {founders.map((f) => (
              <div key={f.name} className="f">
                <div className="p">
                  <Image
                    src={f.image.src}
                    alt={f.image.alt}
                    fill
                    sizes="170px"
                    style={{ objectFit: "cover", objectPosition: "center 15%" }}
                  />
                </div>
                <div>
                  <h3 className="serif">{f.name}</h3>
                  <div className="r">
                    {f.role} · {f.credential}
                  </div>
                  <p>{f.bio}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="proof">
            {clientTestimonials[0] ? (
              <figure className="quote">
                <div className="lab">Client evidence</div>
                <blockquote className="serif">{clientTestimonials[0].quote}</blockquote>
                <figcaption>
                  {clientTestimonials[0].author}, {clientTestimonials[0].role}
                </figcaption>
              </figure>
            ) : null}
            <div className="nums">
              {results.map((r) => (
                <div key={r.label}>
                  <b className="serif">{r.value}</b>
                  {r.label}
                </div>
              ))}
              <small>Since we started in 2025.</small>
            </div>
          </div>
          <div className="prove">
            <b>What we can show you on day one</b>
            <ul>
              <li>every job reviewed twice</li>
              <li>nothing filed without your approval</li>
              <li>DPA signed before the first file</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Data */}
      <section className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">§</span>
            <h2 className="serif">Your clients&apos; data</h2>
            <span className="r mono">Agreed in writing before work starts</span>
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
            ZAH is working towards ISO 9001 and ISO 27001. We are not certified yet and say so.{" "}
            <Link href="/security" className="lnk">
              Security details →
            </Link>{" "}
            <Link href="/blog/outsourcing-accounting-to-india-uk-gdpr-checklist" className="lnk">
              UK GDPR checklist for outsourcing to India →
            </Link>
          </p>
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

      {/* FAQ */}
      <section id="faq">
        <div className="c faqwrap">
          <div className="sh">
            <span className="l">?</span>
            <h2 className="serif">Questions practices ask us</h2>
          </div>
          <FaqAccordion items={homeFaqs} idPrefix="home" />
          <p className="more">
            <Link href="/faq" className="lnk">
              All questions →
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
