import type { Metadata } from "next";
import Link from "next/link";

import "../home-paper.css";
import { ContactForm } from "@/components/marketing/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us – Discuss Outsourcing Your Work",
  description:
    "Talk to ZAH KPO about handing over your practice's routine work, or claim your 3 free jobs. Email info@zahkpo.com or WhatsApp our UK number.",
  path: "/contact",
  keywords: ["ZAH KPO", "contact ZAH KPO", "accounting outsourcing enquiry", "book a call", "ZAH KPO Head Office"],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Contact" }];

export default function ContactPage() {
  const { contact } = siteConfig;
  const wa = `https://wa.me/${contact.ukOffice.phoneHref.replace("+", "")}`;

  return (
    <div className="wp">
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <div className="c">
        <nav aria-label="Breadcrumb" className="ref mono">
          <span>
            <Link href="/">Home</Link> / Contact
          </span>
          <span>Ref: ZAH/CONTACT/01</span>
          <span>We reply within one working day</span>
        </nav>

        <div className="hero single">
          <div>
            <div className="eb">Contact</div>
            <h1 className="serif">Tell us what is piling up.</h1>
            <p className="sub">
              Send a message, claim your 3 free jobs or book a short call. We reply within one working
              day, usually much sooner.
            </p>
          </div>
        </div>
      </div>

      <section id="form" className="paperbg">
        <div className="c">
          <div className="contact-grid">
            <div className="form-card">
              <div className="jh mono">
                <b>Enquiry form</b>
                <span>Opens your email app</span>
              </div>
              <div className="fc-body">
                <ContactForm />
              </div>
            </div>

            <div>
              <ul className="plain">
                <li>
                  <b>Email:</b>{" "}
                  <a href={`mailto:${contact.khOffice.email}`} className="lnk">
                    {contact.khOffice.email}
                  </a>
                </li>
                <li>
                  <b>Book a call:</b>{" "}
                  <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="lnk">
                    15-minute Teams intro with Mustafa →
                  </a>
                </li>
                <li>
                  <b>WhatsApp us (messages only):</b>{" "}
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="lnk">
                    {contact.ukOffice.phone}
                  </a>
                </li>
                <li>
                  <b>Working hours:</b> Monday to Friday, 11:00–20:00 IST. That is 05:30–14:30 UK time in winter
                  (GMT) and 06:30–15:30 in summer (BST). We reply within one working day.
                </li>
                <li>
                  <b>UK correspondence address:</b> {contact.ukOffice.address.join(", ")}
                </li>
                <li>
                  <b>Delivery centre:</b> {contact.khOffice.address.join(", ")}
                  <br />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Radhavallabh+Market+Khargone+Madhya+Pradesh+451001"
                    target="_blank"
                    rel="noreferrer"
                    className="lnk"
                  >
                    Delivery centre on Google Maps →
                  </a>
                </li>
              </ul>
              <div className="w card-link gold" style={{ marginTop: 22 }}>
                <span className="id">Try us first</span>
                <h2 className="serif" style={{ margin: "6px 0 8px", fontSize: 23, fontWeight: 600 }}>
                  Your first 3 jobs are free
                </h2>
                <p>Any three jobs, across any of our services. No obligation to continue.</p>
                <Link href="/free-trial" className="lnk">
                  How the free jobs work →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
