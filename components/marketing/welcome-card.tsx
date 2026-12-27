"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { trackEvent } from "@/components/consent/consent-scripts";

const CLOSED_KEY = "zah-welcome-closed";
const SHOW_AGAIN_AFTER_DAYS = 7;
const CONSENT_KEY = "zah-cookie-consent";
const HIDDEN_ON = ["/practice-next", "/contact", "/privacy", "/terms", "/accessibility", "/thank-you", "/practice-check"];
/** Desktop opens sooner; phones wait longer or until the visitor has scrolled, so the card never greets them before the page. */
const DESKTOP_DELAY_MS = 3500;
const PHONE_DELAY_MS = 8000;

function recentlyClosed() {
  try {
    const t = Number(window.localStorage.getItem(CLOSED_KEY) || 0);
    return t > 0 && Date.now() - t < SHOW_AGAIN_AFTER_DAYS * 86_400_000;
  } catch {
    return false;
  }
}

function consentAnswered() {
  try {
    return window.localStorage.getItem(CONSENT_KEY) !== null;
  } catch {
    return true;
  }
}

const waHref = `https://wa.me/${siteConfig.contact.ukOffice.phoneHref.replace("+", "")}?text=${encodeURIComponent(
  "Hi Mustafa, I saw the ZAH KPO website and would like to talk about our practice.",
)}`;

/** A short, closable greeting from Mustafa that pops up from the bottom-right corner. */
export function WelcomeCard() {
  const pathname = usePathname();
  const hidden = HIDDEN_ON.some((p) => pathname?.startsWith(p));
  const [state, setState] = React.useState<"off" | "open" | "closed">("off");
  const [said, setSaid] = React.useState(false);
  const [said2, setSaid2] = React.useState(false);
  const closeRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (hidden) return;
    if (recentlyClosed()) {
      setState("closed");
      return;
    }
    const phone = window.matchMedia("(max-width: 639px)").matches;
    const start = Date.now();
    let done = false;
    const show = () => {
      if (done) return;
      if (!consentAnswered()) return; // wait for the cookie bar to be answered first
      if (phone && Date.now() - start < PHONE_DELAY_MS && window.scrollY < 300) return;
      done = true;
      setState("open");
      trackEvent("welcome_card_open", { page: pathname });
    };
    const timer = window.setInterval(show, 1000);
    const first = window.setTimeout(show, phone ? PHONE_DELAY_MS : DESKTOP_DELAY_MS);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(first);
    };
  }, [hidden, pathname]);

  React.useEffect(() => {
    const root = document.documentElement;
    if (state === "open") {
      root.setAttribute("data-welcome-open", "");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const t = window.setTimeout(() => setSaid(true), reduced ? 0 : 1600);
      const t2 = window.setTimeout(() => setSaid2(true), reduced ? 0 : 3800);
      return () => {
        window.clearTimeout(t);
        window.clearTimeout(t2);
        root.removeAttribute("data-welcome-open");
      };
    }
    root.removeAttribute("data-welcome-open");
  }, [state]);

  React.useEffect(() => {
    if (state !== "open") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function close() {
    setState("closed");
    try {
      window.localStorage.setItem(CLOSED_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    trackEvent("welcome_card_close", { page: pathname });
  }

  function reopen() {
    setSaid(true);
    setSaid2(true);
    setState("open");
    trackEvent("welcome_card_reopen", { page: pathname });
  }

  if (hidden || state === "off") return null;

  return (
    <div className="mw" data-state={state}>
      {state === "open" ? (
        <div className="mw-card" role="dialog" aria-label="Message from Mustafa Bag">
          <div className="mw-fig">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team/mustafa-cutout.webp" alt="Mustafa Bag" width={320} height={320} />
            <span className="mw-hand" aria-hidden="true">
              👋
            </span>
          </div>
          <button ref={closeRef} type="button" className="mw-x" onClick={close} aria-label="Close message">
            ×
          </button>
          <p className="mw-name">Mustafa Bag</p>
          <p className="mw-role">Co-founder &amp; Director, ZAH KPO</p>
          <div className="mw-msg" aria-live="polite">
            {said ? (
              <p>
                Hi, I&apos;m Mustafa. If you run a UK practice and the work is piling up, my team can take it off your desk:{" "}
                <b>prepared in your software, reviewed twice, signed off by you.</b> Your first 3 jobs are free.
              </p>
            ) : (
              <div className="mw-typing" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
          {said2 ? (
            <p className="mw-msg2">
              Curious how we run your jobs? Every job lives in <b>ZAH Nexus</b>, the workspace we built in-house: live
              status, checklists, review points and deadlines in one place.
            </p>
          ) : null}
          <div className="mw-acts">
            <a className="mw-p" href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">
              Book a 15-minute call with me
            </a>
            <div className="mw-row">
              <Link className="mw-s" href="/nexus" onClick={() => trackEvent("welcome_card_nexus", { page: pathname })}>
                Explore ZAH Nexus
              </Link>
              <a className="mw-s" href={waHref} target="_blank" rel="noreferrer">
                WhatsApp me
              </a>
            </div>
          </div>
          <p className="mw-note">I reply within one working day.</p>
        </div>
      ) : (
        <button type="button" className="mw-bubble" onClick={reopen} aria-label="Open message from Mustafa">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/team/mustafa-welcome.webp" alt="" width={60} height={60} />
        </button>
      )}
    </div>
  );
}
