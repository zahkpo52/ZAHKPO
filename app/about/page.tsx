import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import "../home-paper.css";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { mission, vision } from "@/content/about";
import { founders } from "@/content/team";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Us – Your Extended Finance Operations Team",
  description:
    "Meet ZAH KPO: a founder-led finance operations team in Khargone, India, preparing bookkeeping, VAT, year-end, payroll and tax work for UK accounting practices.",
  path: "/about",
  keywords: ["about ZAH KPO", "finance operations team UK", "accounting outsourcing partner UK", "KPO for accountants"],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "About" }];

const TRIAL_HREF = "/contact?offer=free-trial";

const principles: [string, string, string][] = [
  ["B1", "Your software, your templates", "We work inside the software your practice already uses, to your house style."],
  ["B2", "A checklist for every service", "Each job is prepared against our written checklist for that service."],
  ["B3", "Reviewed twice", "A senior reviewer checks every job before it comes back to you."],
  ["B4", "You sign off", "Your practice reviews, approves and files. The client relationship stays yours."],
  ["B5", "Queries in one clear list", "Anything we need from you or your client comes back in one list, not a stream of emails."],
  ["B6", "Tracked in ZAH Nexus", "Every job has an owner, a status, review points and a deadline in our own platform."],
];

const glance: [string, string][] = [
  ["Company", "Zah Professional Services Private Limited, trading as ZAH KPO. Founded 2025."],
  ["Who we serve", "UK accountancy practices and bookkeeping firms."],
  ["Where we work", "Delivery centre in Khargone, India, working inside your UK software."],
  ["Team", "A core team of 5 to 6 people, growing as practices join. We hire continuously, so capacity grows with your work."],
  ["Leadership", "Husain Sangam (Chartered Accountant) and Mustafa Bag (B.Com, ACCA part-qualified)."],
  ["Services", "Bookkeeping, year-end accounts, VAT, payroll and CIS, management accounts, tax and audit support."],
  ["Software", "Xero, QuickBooks, Sage, FreeAgent, Dext, Hubdoc and Excel."],
  ["Pricing", "Per hour, per job or a dedicated team. Your first three jobs are free; see the pricing calculator for indicative ranges."],
  ["Quality", "Every job prepared against a checklist and checked by a senior reviewer, tracked in ZAH Nexus."],
  ["Data protection", "Article 28 DPA and the ICO's IDTA or UK Addendum, signed before any file is shared. Around 110 written policies, procedures and registers."],
  ["Contact", "info@zahkpo.com or WhatsApp +44 784 842 6766 (messages only)."],
];

export default function AboutPage() {
  return (
    <div className="wp">
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / About
          </span>
          <span>Ref: ZAH/ABOUT/01</span>
          <span>Founded 2025 · Khargone, India</span>
        </nav>

        <div className="hero">
          <div>
            <div className="eb">About ZAH KPO</div>
            <h1 className="serif">A finance operations team, built for UK accountancy firms.</h1>
            <p className="sub">
              ZAH KPO was founded in 2025. Our team in Khargone, India prepares bookkeeping, VAT,
              year-end, payroll and tax work for UK practices, in their software and to their templates. A
              senior reviewer checks every job, and your practice signs it off.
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
          <div className="paper">
            <div className="ph">
              <Image
                src="/images/office/mustafa-cabin.webp"
                alt="Mustafa Bag, co-founder of ZAH KPO, working at his desk in the Khargone delivery centre"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 520px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="cap">Attachment A1 · Mustafa Bag, co-founder, at our Khargone office</div>
          </div>
        </div>
      </div>

      {/* A – founders */}
      <section id="founders" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">A</span>
            <h2 className="serif">Founder-led</h2>
            <span className="r mono">12+ combined years in UK accounting, audit and compliance</span>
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
                  <p>
                    <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="lnk">
                      LinkedIn →
                    </a>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B – how we work */}
      <section id="principles">
        <div className="c">
          <div className="sh">
            <span className="l">B</span>
            <h2 className="serif">How we work with practices</h2>
            <span className="r mono">Same on every engagement</span>
          </div>
          <div className="svc">
            {principles.map(([n, t, d]) => (
              <div key={n} className="pr">
                <span className="n">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <p className="more">
            <Link href="/how-we-work" className="lnk">
              See how a job moves through our process →
            </Link>
          </p>
        </div>
      </section>

      {/* C – office */}
      <section id="office" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">C</span>
            <h2 className="serif">Where the work is done</h2>
            <span className="r mono">Delivery centre</span>
          </div>
          <div className="nxg about-office">
            <div>
              <p className="lead" style={{ margin: "0 0 18px" }}>
                Our team works from our own delivery centre on company laptops, inside the systems and
                permissions each practice authorises.
              </p>
              <ul className="plain">
                <li>
                  <b>Delivery centre:</b> GF 178, New Radhavallabh Market, Khargone, Madhya Pradesh
                  451001, India
                </li>
                <li>
                  <b>UK correspondence address:</b> 5 Ruislip Road, Greenford, England, UB6 9QD
                </li>
                <li>
                  <b>Contact:</b> info@zahkpo.com · WhatsApp +44 784 842 6766 (messages only)
                </li>
              </ul>
            </div>
            <div className="gallery">
              {[
                ["/images/office-workstations.webp", "Two ZAH KPO team members working on client files at the Khargone office", "C1 · Team at work"],
                ["/images/office-cabin.webp", "A ZAH KPO team member working in a cabin at the Khargone office", "C2 · Cabin"],
              ].map(([src, alt, cap]) => (
                <figure key={src} className="g">
                  <div className="gi">
                    <Image src={src} alt={alt} fill sizes="(max-width: 900px) 100vw, 340px" style={{ objectFit: "cover" }} />
                  </div>
                  <figcaption>Attachment {cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D – vision and mission */}
      <section id="vision">
        <div className="c">
          <div className="sh">
            <span className="l">D</span>
            <h2 className="serif">Vision and mission</h2>
          </div>
          <div className="fd">
            <div className="quote">
              <div className="lab">Our vision</div>
              <p>{vision}</p>
            </div>
            <div className="quote">
              <div className="lab">Our mission</div>
              <p>{mission}</p>
            </div>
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
              <span>Company laptops, two-step login, and only the systems you authorise.</span>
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
            </Link>
          </p>
        </div>
      </section>

      {/* E – in brief */}
      <section id="in-brief">
        <div className="c">
          <div className="sh">
            <span className="l">E</span>
            <h2 className="serif">ZAH KPO in brief</h2>
            <span className="r mono">The key facts</span>
          </div>
          <dl className="glance">
            {glance.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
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
