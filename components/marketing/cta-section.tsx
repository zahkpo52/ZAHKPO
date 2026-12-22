import Link from "next/link";

import "@/app/home-paper.css";
import { siteConfig } from "@/lib/site";

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

/** Closing call to action in the "Working Paper" look: the 3 free jobs offer. */
export function CTASection({ title, description, primaryLabel, primaryHref }: CTASectionProps) {
  // A page that passes its own call to action (e.g. Careers) gets a plain closing block.
  if (title || primaryHref) {
    return (
      <div className="wp">
        <section className="startsec">
          <div className="c">
            <div className="start single-cta">
              <div>
                <h2 className="serif">{title ?? "Talk to ZAH KPO"}</h2>
                {description ? <p style={{ color: "#3a4a60" }}>{description}</p> : null}
                <div className="ctas">
                  <Link href={primaryHref ?? "/contact"} className="btn">
                    {primaryLabel ?? "Get in touch"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }
  return (
    <div className="wp">
      <section className="startsec">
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
