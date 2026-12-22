"use client";

import * as React from "react";
import Link from "next/link";
import Script from "next/script";

import { Button } from "@/components/ui/button";

/**
 * Cookie consent (UK GDPR / PECR). Google Analytics and the Botpress chat
 * widget set cookies/storage, so neither loads until the visitor accepts.
 * The choice is kept in localStorage; "Cookie settings" in the footer reopens it.
 */
const GA_ID = "G-2E5MF17EDZ";
const STORAGE_KEY = "zah-cookie-consent";
const OPEN_EVENT = "zah:open-cookie-settings";

type Choice = "accepted" | "rejected" | null;

function readChoice(): Choice {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "accepted" || v === "rejected" ? v : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Exclude<Choice, null>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    /* storage blocked - choice applies to this page view only */
  }
}

type Gtag = (...args: unknown[]) => void;

/** Send a GA4 event if Analytics has loaded (only after the visitor accepts cookies). */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function ConsentScripts() {
  const [choice, setChoice] = React.useState<Choice>(null);
  const [ready, setReady] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    // Read the stored choice after hydration (server HTML has no banner).
    const timer = window.setTimeout(() => {
      const stored = readChoice();
      setChoice(stored);
      setOpen(stored === null);
      setReady(true);
    }, 0);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(OPEN_EVENT, reopen);
    };
  }, []);

  // Enquiry tracking: WhatsApp, booking and email clicks anywhere on the site.
  React.useEffect(() => {
    if (choice !== "accepted") return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      const where = window.location.pathname;
      if (href.includes("wa.me/")) trackEvent("whatsapp_click", { page: where });
      else if (href.includes("bookings.cloud.microsoft")) trackEvent("book_call_click", { page: where });
      else if (href.startsWith("mailto:")) trackEvent("email_click", { page: where });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [choice]);

  function decide(next: Exclude<Choice, null>) {
    const wasAccepted = choice === "accepted";
    saveChoice(next);
    setChoice(next);
    setOpen(false);
    // Withdrawing consent: reload so already-loaded scripts are dropped.
    if (wasAccepted && next === "rejected") window.location.reload();
  }

  const accepted = choice === "accepted";

  return (
    <>
      {accepted ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
          </Script>
          <Script src="https://cdn.botpress.cloud/webchat/v3.7/inject.js" strategy="lazyOnload" />
          <Script
            src="https://files.bpcontent.cloud/2026/09/09/09/20260909094715-V501IO0Q.js"
            strategy="lazyOnload"
          />
        </>
      ) : null}

      {ready && open ? (
        <section
          aria-label="Cookie preferences"
          className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-surface/95 px-4 py-3 text-[13px] text-muted-foreground shadow-[0_-10px_30px_-20px_rgba(0,0,0,0.5)] backdrop-blur sm:py-2.5"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="leading-snug">
              <span className="font-semibold text-foreground">Cookies:</span> optional analytics and chat cookies load
              only if you accept.{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-primary">
                Privacy policy
              </Link>
            </p>
            <div className="flex shrink-0 gap-2">
              <Button type="button" size="sm" onClick={() => decide("accepted")} className="min-h-10 flex-1 sm:flex-none">
                Accept
              </Button>
              <Button type="button" size="sm" variant="outline" onClick={() => decide("rejected")} className="min-h-10 flex-1 sm:flex-none">
                Reject
              </Button>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}
