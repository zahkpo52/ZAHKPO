import type { Metadata } from "next";
import Link from "next/link";

import "../home-paper.css";
import { PracticeCheck } from "@/components/marketing/practice-check";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Practice Capacity Check for UK Accountants",
  description:
    "A free 2-minute check for UK accountancy practices: see where the pressure is, which work to outsource first, and straight answers to your worries.",
  path: "/practice-check",
  keywords: [
    "accounting practice capacity check",
    "should I outsource my accounting practice work",
    "accountancy practice backlog",
    "outsourcing for accountants UK",
  ],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Practice Capacity Check" }];

export default function PracticeCheckPage() {
  return (
    <div className="wp">
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / Practice Capacity Check
          </span>
          <span>Ref: ZAH/CHECK/01</span>
          <span>Free · 2 minutes</span>
        </nav>

        <div className="hero single">
          <div>
            <div className="eb">For UK accountancy practices</div>
            <h1 className="serif">Practice Capacity Check</h1>
            <p className="sub">
              Find out where your practice is losing time, which work to hand over first, and how ZAH answers the
              worries most practice owners have about outsourcing.
            </p>
          </div>
        </div>
      </div>

      <section className="paperbg">
        <div className="c">
          <PracticeCheck source="page" />
        </div>
      </section>
    </div>
  );
}
