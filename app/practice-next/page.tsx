import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import "../home-paper.css";
import { MagazineForm } from "@/components/marketing/magazine-form";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

const base = buildMetadata({
  title: "PRACTICE / NEXT: Free Magazine for Practices",
  description:
    "A free 22-page magazine for UK accountancy practice owners: capacity, AI, Making Tax Digital, advisory work and a scorecard for your own practice.",
  path: "/practice-next",
  keywords: ["magazine for accountants UK", "accountancy practice management", "practice efficiency scorecard"],
});

const share = {
  url: "/og/practice-next-share.png",
  width: 1200,
  height: 627,
  alt: "PRACTICE / NEXT, a free magazine for UK accountancy practices",
};

export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [share] },
  twitter: { ...base.twitter, images: [share.url] },
};

const crumbs = [{ label: "Home", href: "/" }, { label: "PRACTICE / NEXT" }];

const articles = [
  ["The AI Efficiency Trap", "Why saving time is not the same as making money."],
  ["From Accountant to Fractional CFO", "What clients are really asking for beyond the annual accounts."],
  ["The Future of Accounting Practices", "Growing without piling more on the same few people."],
  ["Making Tax Digital", "Why every client starts from a different place, and where to begin."],
  ["Beyond Revenue", "Six areas to look at when fees are up but it doesn't feel like it. Includes the scorecard."],
  ["Outsource the Work, Keep the Control", "How work can leave the office without leaving your sight."],
  ["Data Security and Confidentiality", "What to ask before anyone else touches your clients' data."],
];

export default function PracticeNextPage() {
  return (
    <div className="wp">
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / PRACTICE / NEXT
          </span>
          <span>2026 issue</span>
          <span>Free for UK practice owners</span>
        </nav>

        <div className="hero">
          <div>
            <div className="eb">Free magazine</div>
            <h1 className="serif">Something to read that isn&apos;t from HMRC.</h1>
            <p className="sub">
              PRACTICE / NEXT is a 22-page magazine for people who run UK accountancy practices. Seven short reads and a
              scorecard for your own practice. One pot of tea should cover it.
            </p>
            <div className="ctas">
              <a href="#copy" className="btn">
                Get your free copy
              </a>
              <a href="#inside" className="lnk">
                See what&apos;s inside →
              </a>
            </div>
          </div>
          <Image
            src="/images/practice-next/cover.webp"
            alt="Cover of PRACTICE / NEXT, the 2026 issue"
            width={840}
            height={1189}
            priority
            className="mx-auto h-auto w-full max-w-[350px] rounded-md shadow-[0_30px_60px_-25px_rgba(6,28,58,0.6)]"
          />
        </div>
      </div>

      <section id="inside" className="paperbg">
        <div className="c">
          <div className="sh">
            <span className="l">A</span>
            <h2 className="serif">What&apos;s inside</h2>
            <span className="r mono">7 short reads</span>
          </div>
          <ol className="steps">
            {articles.map(([t, d], i) => (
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
            We should be upfront: ZAH KPO publishes it, and articles 6 and 7 include how we work ourselves. The rest is
            useful whether or not you ever outsource anything.
          </p>
        </div>
      </section>

      <section id="copy">
        <div className="c">
          <div className="sh">
            <span className="l">B</span>
            <h2 className="serif">Where shall we send it?</h2>
            <span className="r mono">PDF by email</span>
          </div>
          <div className="contact-grid">
            <div className="form-card">
              <div className="jh mono">
                <b>Your copy</b>
                <span>Free</span>
              </div>
              <div className="fc-body">
                <MagazineForm />
              </div>
            </div>
            <div>
              <ul className="plain">
                <li>
                  <b>What you get:</b> the full PDF by email, within one working day.
                </li>
                <li>
                  <b>What happens next:</b> nothing, unless you ask. Leave the box unticked and this is the only issue we
                  send.
                </li>
                <li>
                  <b>Prefer LinkedIn?</b> Message{" "}
                  <a
                    href="https://www.linkedin.com/in/mustafa-bag-764449228/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lnk"
                  >
                    Mustafa Bag
                  </a>{" "}
                  the word NEXT and he will send it there.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
