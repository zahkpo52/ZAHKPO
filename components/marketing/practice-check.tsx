"use client";

import * as React from "react";
import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { trackEvent } from "@/components/consent/consent-scripts";

/**
 * Practice Capacity Check - a 2-minute diagnostic for UK practice owners.
 * Answers stay in the visitor's browser. Nothing is sent anywhere unless the
 * visitor chooses to email or WhatsApp their answers to ZAH, or books a call.
 */

type Option = { id: string; label: string; hint?: string };
type Question = {
  id: string;
  title: string;
  help?: string;
  multi?: boolean;
  max?: number;
  options: Option[];
};

const QUESTIONS: Question[] = [
  {
    id: "role",
    title: "Which best describes you?",
    options: [
      { id: "owner", label: "Practice owner, partner or director" },
      { id: "manager", label: "Practice manager or team lead" },
      { id: "staff", label: "Accountant or bookkeeper in a practice" },
      { id: "business", label: "I run a business (not an accountancy practice)" },
    ],
  },
  {
    id: "size",
    title: "Roughly how many clients does your practice look after?",
    options: [
      { id: "s", label: "Under 50" },
      { id: "m", label: "50 to 150" },
      { id: "l", label: "150 to 400" },
      { id: "xl", label: "More than 400" },
    ],
  },
  {
    id: "team",
    title: "How big is the team doing the client work?",
    options: [
      { id: "solo", label: "Just me" },
      { id: "small", label: "2 to 5 people" },
      { id: "mid", label: "6 to 15 people" },
      { id: "big", label: "More than 15" },
    ],
  },
  {
    id: "software",
    title: "Which software do your clients mostly use?",
    help: "Pick all that apply.",
    multi: true,
    options: [
      { id: "xero", label: "Xero" },
      { id: "qbo", label: "QuickBooks" },
      { id: "sage", label: "Sage" },
      { id: "freeagent", label: "FreeAgent" },
      { id: "desktop", label: "IRIS, CCH, TaxCalc or other desktop software" },
      { id: "spreadsheets", label: "Spreadsheets and paper records" },
    ],
  },
  {
    id: "piling",
    title: "Where is work piling up right now?",
    help: "Pick up to three.",
    multi: true,
    max: 3,
    options: [
      { id: "bookkeeping", label: "Bookkeeping and bank reconciliations" },
      { id: "vat", label: "VAT returns" },
      { id: "yearend", label: "Year-end accounts and CT600s" },
      { id: "sa", label: "Self Assessment returns" },
      { id: "payroll", label: "Payroll and CIS" },
      { id: "mgmt", label: "Management accounts" },
      { id: "none", label: "Nothing is behind. We want room to grow." },
    ],
  },
  {
    id: "backlog",
    title: "How far behind are you at the moment?",
    options: [
      { id: "ok", label: "On top of it" },
      { id: "peaks", label: "Behind only at peak times" },
      { id: "building", label: "A backlog is building up" },
      { id: "risk", label: "Clients are chasing us and deadlines are at risk" },
    ],
  },
  {
    id: "review",
    title: "Who checks work before it goes to the client?",
    options: [
      { id: "owner", label: "Me. I review almost everything myself." },
      { id: "senior", label: "A senior person in the team" },
      { id: "sometimes", label: "It depends who is free" },
      { id: "rushed", label: "Reviews get rushed or skipped when we are busy" },
    ],
  },
  {
    id: "hiring",
    title: "Have you tried to hire in the last 12 months?",
    options: [
      { id: "fine", label: "Yes, and it went fine" },
      { id: "struggled", label: "Yes, but we struggled to find the right people" },
      { id: "cost", label: "Too expensive, so we held off" },
      { id: "no", label: "No, we haven't tried" },
    ],
  },
  {
    id: "worry",
    title: "What would worry you most about outsourcing?",
    help: "Pick up to two.",
    multi: true,
    max: 2,
    options: [
      { id: "data", label: "Client data and UK GDPR" },
      { id: "quality", label: "Quality and mistakes" },
      { id: "control", label: "Losing control or visibility of the work" },
      { id: "comms", label: "Communication and time difference" },
      { id: "cost", label: "Cost and hidden extras" },
      { id: "clients", label: "My clients finding out" },
    ],
  },
  {
    id: "when",
    title: "When would help make the biggest difference?",
    options: [
      { id: "now", label: "Right now" },
      { id: "deadline", label: "Before the next big deadline" },
      { id: "quarter", label: "In the next three months" },
      { id: "exploring", label: "I'm just exploring" },
    ],
  },
];

type Answers = Record<string, string[]>;

const SERVICE_FOR: Record<string, { title: string; href: string; why: string }> = {
  bookkeeping: {
    title: "Bookkeeping and bank reconciliations",
    href: "/services/bookkeeping",
    why: "The steady monthly work that frees the most hours when it leaves your desk.",
  },
  vat: {
    title: "VAT returns",
    href: "/services/vat-returns",
    why: "Quarterly, deadline-driven and checklist-based, so it hands over cleanly.",
  },
  yearend: {
    title: "Year-end accounts and CT600s",
    href: "/services/year-end-accounts",
    why: "We prepare the working papers and draft accounts; you review and sign off.",
  },
  sa: {
    title: "Self Assessment returns",
    href: "/services/personal-tax",
    why: "Records prepared well before 31 January, so the peak does not land on you.",
  },
  payroll: {
    title: "Payroll and CIS",
    href: "/services/payroll",
    why: "Repeatable every month, with clear cut-off dates we work to.",
  },
  mgmt: {
    title: "Management accounts",
    href: "/services/management-accounts",
    why: "Monthly packs prepared from clean data, ready for your advisory conversation.",
  },
};

const SOFTWARE_LABEL: Record<string, string> = {
  xero: "Xero",
  qbo: "QuickBooks",
  sage: "Sage",
  freeagent: "FreeAgent",
  desktop: "desktop software",
  spreadsheets: "spreadsheets",
};

const WORRY_ANSWER: Record<string, { title: string; text: string; href: string; link: string }> = {
  data: {
    title: "Client data and UK GDPR",
    text: "An Article 28 DPA and the ICO's transfer agreement (or UK Addendum) are signed before any file is shared. Work happens in your systems, on encrypted company laptops with USB storage blocked.",
    href: "/security",
    link: "How we protect client data",
  },
  quality: {
    title: "Quality and mistakes",
    text: "Every job is prepared against a written checklist, then checked by a senior reviewer. You still review and sign off before anything goes out.",
    href: "/how-we-work",
    link: "See the review trail",
  },
  control: {
    title: "Control and visibility",
    text: "Every job has a status, a reviewer and a deadline in ZAH Nexus, and questions come back to you in one clear list. Nothing is filed without your approval.",
    href: "/nexus",
    link: "See ZAH Nexus",
  },
  comms: {
    title: "Communication and time difference",
    text: "We work Monday to Friday, 11:00 to 20:00 India time, which covers your UK morning and early afternoon. We reply within one working day.",
    href: "/how-we-work",
    link: "How we work with you",
  },
  cost: {
    title: "Cost",
    text: "Pay per hour, per job or for a dedicated team, agreed up front. Your first 3 jobs are free, so you see the work before you pay anything.",
    href: "/pricing-calculator",
    link: "See indicative prices",
  },
  clients: {
    title: "Your clients finding out",
    text: "We work in your software, to your templates, under your name. Your client relationship stays with you.",
    href: "/how-we-work",
    link: "How the work stays yours",
  },
};

type Level = "Low" | "Medium" | "High";

function level(n: number): Level {
  if (n >= 4) return "High";
  if (n >= 2) return "Medium";
  return "Low";
}

function score(a: Answers) {
  const one = (id: string) => a[id]?.[0];
  const piling = (a.piling ?? []).filter((x) => x !== "none");

  let capacity = piling.length;
  if (one("backlog") === "building") capacity += 1;
  if (one("backlog") === "risk") capacity += 2;
  if (one("hiring") === "struggled" || one("hiring") === "cost") capacity += 1;
  if ((one("team") === "solo" || one("team") === "small") && (one("size") === "l" || one("size") === "xl")) capacity += 1;

  let deadline = 0;
  if (one("backlog") === "peaks") deadline += 1;
  if (one("backlog") === "building") deadline += 2;
  if (one("backlog") === "risk") deadline += 4;
  if (piling.includes("vat") || piling.includes("sa") || piling.includes("yearend")) deadline += 1;
  if (one("when") === "now" || one("when") === "deadline") deadline += 1;

  let review = 0;
  if (one("review") === "owner") review += 4;
  if (one("review") === "sometimes") review += 2;
  if (one("review") === "rushed") review += 4;
  if (one("team") === "solo") review += 1;

  return { capacity: level(capacity), deadline: level(deadline), review: level(review), piling };
}

function headline(s: ReturnType<typeof score>, a: Answers) {
  if (a.role?.[0] === "business") return "ZAH works with accountancy practices, not directly with businesses.";
  if (s.deadline === "High") return "Your deadlines are at risk. The first job is clearing the backlog safely.";
  if (s.review === "High" && s.capacity !== "Low") return "You are the bottleneck. Too much of the work waits for your review.";
  if (s.capacity === "High") return "Your practice is running at full stretch.";
  if (s.capacity === "Medium") return "You are coping, but the busy months are eating your time.";
  return "You are in control today. Outsourcing could give you room to grow.";
}

function summaryText(a: Answers, s: ReturnType<typeof score>, contact: { name: string; firm: string; email: string }) {
  const label = (q: Question, ids: string[] = []) =>
    ids.map((id) => q.options.find((o) => o.id === id)?.label ?? id).join("; ") || "-";
  const lines = QUESTIONS.map((q) => `${q.title}\n- ${label(q, a[q.id])}`);
  return [
    "Practice Capacity Check - my answers",
    "",
    contact.name ? `Name: ${contact.name}` : null,
    contact.firm ? `Practice: ${contact.firm}` : null,
    contact.email ? `Email: ${contact.email}` : null,
    "",
    `Capacity pressure: ${s.capacity} | Deadline risk: ${s.deadline} | Review load: ${s.review}`,
    "",
    ...lines,
    "",
    "Sent from the Practice Capacity Check on zahkpo.com",
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export function PracticeCheck({ onClose, source = "page" }: { onClose?: () => void; source?: string }) {
  const [step, setStep] = React.useState(0); // 0 = intro, 1..N = questions, N+1 = details, N+2 = result
  const [answers, setAnswers] = React.useState<Answers>({});
  const [contact, setContact] = React.useState({ name: "", firm: "", email: "" });
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const N = QUESTIONS.length;

  const mounted = React.useRef(false);
  React.useEffect(() => {
    // Move focus to the new question for keyboard and screen-reader users, but not on first load.
    if (mounted.current) headingRef.current?.focus({ preventScroll: false });
    mounted.current = true;
  }, [step]);

  const q = step >= 1 && step <= N ? QUESTIONS[step - 1] : null;
  const picked = q ? answers[q.id] ?? [] : [];

  function choose(opt: Option) {
    if (!q) return;
    if (q.multi) {
      let next = picked.includes(opt.id) ? picked.filter((x) => x !== opt.id) : [...picked, opt.id];
      if (opt.id === "none") next = picked.includes("none") ? [] : ["none"];
      else next = next.filter((x) => x !== "none");
      if (q.max && next.length > q.max) next = next.slice(next.length - q.max);
      setAnswers({ ...answers, [q.id]: next });
    } else {
      setAnswers({ ...answers, [q.id]: [opt.id] });
      trackEvent("practice_check_step", { step, question: q.id });
      window.setTimeout(() => setStep((s) => s + 1), 180);
    }
  }

  function start() {
    trackEvent("practice_check_start", { source });
    setStep(1);
  }

  function next() {
    if (q) trackEvent("practice_check_step", { step, question: q.id });
    setStep((s) => s + 1);
  }

  const s = score(answers);
  const isBusiness = answers.role?.[0] === "business";

  function finish() {
    trackEvent("practice_check_complete", {
      source,
      capacity: s.capacity,
      deadline: s.deadline,
      review: s.review,
    });
    setStep(N + 2);
  }

  const text = summaryText(answers, s, contact);
  const subject = `Practice Capacity Check${contact.firm ? ` - ${contact.firm}` : contact.name ? ` - ${contact.name}` : ""}`;
  const mailto = `mailto:${siteConfig.contact.khOffice.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  const wa = `https://wa.me/${siteConfig.contact.ukOffice.phoneHref.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(text)}`;

  const recs = (s.piling.length ? s.piling : ["bookkeeping", "vat", "yearend"])
    .filter((id) => SERVICE_FOR[id])
    .slice(0, 3)
    .map((id) => SERVICE_FOR[id]);
  const worries = (answers.worry ?? []).map((id) => WORRY_ANSWER[id]).filter(Boolean);
  const sw = (answers.software ?? []).map((id) => SOFTWARE_LABEL[id]).filter(Boolean);
  const seasonal = s.piling.includes("sa")
    ? "Self Assessment is due on 31 January. Records handed over in early January can still be prepared and reviewed in time."
    : null;

  const progress = step === 0 ? 0 : Math.min(100, Math.round((Math.min(step, N) / N) * 100));

  return (
    <div className="pc" aria-live="polite">
      {step > 0 && step <= N + 1 ? (
        <div className="pc-top">
          <div className="pc-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Progress">
            <span style={{ width: `${progress}%` }} />
          </div>
          <span className="mono pc-count">{step <= N ? `Question ${step} of ${N}` : "Almost done"}</span>
        </div>
      ) : null}

      {step === 0 ? (
        <div className="pc-intro">
          <div className="eb">Practice Capacity Check</div>
          <h2 ref={headingRef} tabIndex={-1} className="serif">
            Where is your practice losing time?
          </h2>
          <p>
            Ten quick questions about your clients, your team and your deadlines. You get an instant read-out: where
            the pressure is, which work to hand over first, and straight answers to your worries about outsourcing.
          </p>
          <ul className="ticks">
            <li>Takes about 2 minutes, mostly clicks</li>
            <li>Your answers stay on your screen unless you choose to send them</li>
            <li>No email needed to see your result</li>
          </ul>
          <button type="button" className="btn" onClick={start}>
            Start the check
          </button>
        </div>
      ) : null}

      {q ? (
        <div className="pc-q">
          <h2 ref={headingRef} tabIndex={-1} className="serif">
            {q.title}
          </h2>
          {q.help ? <p className="pc-help">{q.help}</p> : null}
          <div className="pc-opts" role={q.multi ? "group" : "radiogroup"} aria-label={q.title}>
            {q.options.map((o) => {
              const on = picked.includes(o.id);
              return (
                <button
                  key={o.id}
                  type="button"
                  role={q.multi ? "checkbox" : "radio"}
                  aria-checked={on}
                  className={on ? "pc-opt on" : "pc-opt"}
                  onClick={() => choose(o)}
                >
                  <span className="pc-mark" aria-hidden="true">
                    {on ? "✓" : ""}
                  </span>
                  {o.label}
                </button>
              );
            })}
          </div>
          <div className="pc-nav">
            <button type="button" className="lnk" onClick={() => setStep((x) => x - 1)}>
              ← Back
            </button>
            {q.multi ? (
              <button type="button" className="btn" onClick={next} disabled={picked.length === 0}>
                Next
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {step === N + 1 ? (
        <div className="pc-q">
          <h2 ref={headingRef} tabIndex={-1} className="serif">
            Your result is ready
          </h2>
          <p className="pc-help">
            Add your details if you would like your result to mention your practice. All optional, and nothing is
            sent unless you choose to send it on the next screen.
          </p>
          <div className="pc-fields">
            <label>
              Your name <span>(optional)</span>
              <input value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} autoComplete="name" />
            </label>
            <label>
              Practice name <span>(optional)</span>
              <input value={contact.firm} onChange={(e) => setContact({ ...contact, firm: e.target.value })} autoComplete="organization" />
            </label>
            <label>
              Email <span>(optional)</span>
              <input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} autoComplete="email" />
            </label>
          </div>
          <div className="pc-nav">
            <button type="button" className="lnk" onClick={() => setStep((x) => x - 1)}>
              ← Back
            </button>
            <button type="button" className="btn" onClick={finish}>
              Show my result
            </button>
          </div>
        </div>
      ) : null}

      {step === N + 2 ? (
        <div className="pc-result">
          <div className="eb">Your Practice Capacity Check{contact.firm ? ` · ${contact.firm}` : ""}</div>
          <h2 ref={headingRef} tabIndex={-1} className="serif">
            {headline(s, answers)}
          </h2>

          {isBusiness ? (
            <p>
              We prepare work for UK accountancy practices, who then serve their own clients. If you are looking for an
              accountant for your business, we are not the right fit, but your accountant may already work with a team
              like ours.
            </p>
          ) : (
            <>
              <div className="pc-meters">
                {(
                  [
                    ["Capacity pressure", s.capacity],
                    ["Deadline risk", s.deadline],
                    ["Review load on you", s.review],
                  ] as [string, Level][]
                ).map(([k, v]) => (
                  <div key={k} className={`pc-meter ${v.toLowerCase()}`}>
                    <span>{k}</span>
                    <b>{v}</b>
                    <i aria-hidden="true">
                      <em style={{ width: v === "High" ? "100%" : v === "Medium" ? "60%" : "25%" }} />
                    </i>
                  </div>
                ))}
              </div>

              <h3 className="serif">Hand these over first</h3>
              <ol className="pc-recs">
                {recs.map((r) => (
                  <li key={r.title}>
                    <b>
                      <Link href={r.href}>{r.title}</Link>
                    </b>
                    <span>{r.why}</span>
                  </li>
                ))}
              </ol>
              <p className="pc-note">
                {sw.length
                  ? `We work directly in ${sw.length > 1 ? `${sw.slice(0, -1).join(", ")} and ${sw[sw.length - 1]}` : sw[0]}, to your templates. `
                  : "We work in your software, to your templates. "}
                {s.review !== "Low"
                  ? "A senior reviewer checks every job before it reaches you, so your review becomes a final sign-off rather than a rework. "
                  : ""}
                {seasonal}
              </p>

              {worries.length ? (
                <>
                  <h3 className="serif">Your worries, answered</h3>
                  <div className="pc-worries">
                    {worries.map((w) => (
                      <div key={w.title}>
                        <b>{w.title}</b>
                        <p>{w.text}</p>
                        <Link href={w.href} className="lnk">
                          {w.link} →
                        </Link>
                      </div>
                    ))}
                  </div>
                </>
              ) : null}

              <div className="pc-cta">
                <b>Next step: test us on 3 free jobs</b>
                <p>Send us three jobs from the list above. We prepare them, review them twice and send them back for your sign-off. No obligation.</p>
                <div className="ctas">
                  <Link href="/contact?offer=free-trial" className="btn" onClick={() => trackEvent("practice_check_cta", { cta: "free_jobs" })}>
                    Test us on 3 free jobs
                  </Link>
                  <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="lnk" onClick={() => trackEvent("practice_check_cta", { cta: "book_call" })}>
                    Book a 15-minute call →
                  </a>
                </div>
                <p className="pc-send">
                  Want us to look at your answers before the call?{" "}
                  <a href={mailto} onClick={() => trackEvent("practice_check_send", { via: "email" })}>
                    Email them to ZAH
                  </a>{" "}
                  or{" "}
                  <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("practice_check_send", { via: "whatsapp" })}>
                    send them on WhatsApp
                  </a>
                  .
                </p>
              </div>
            </>
          )}

          <div className="pc-nav">
            <button
              type="button"
              className="lnk"
              onClick={() => {
                setAnswers({});
                setStep(0);
              }}
            >
              Start again
            </button>
            {onClose ? (
              <button type="button" className="lnk" onClick={onClose}>
                Close
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Button that opens the check in a dialog. Never opens by itself. */
export function PracticeCheckButton({
  label = "Take the 2-minute Practice Check",
  className = "lnk",
  source = "button",
}: {
  label?: string;
  className?: string;
  source?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const lastFocus = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      lastFocus.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={(e) => {
          lastFocus.current = e.currentTarget;
          setOpen(true);
        }}
      >
        {label}
      </button>
      {open ? (
        <div className="wp pc-overlay" role="dialog" aria-modal="true" aria-label="Practice Capacity Check" onClick={() => setOpen(false)}>
          <div className="pc-dialog" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="pc-x" aria-label="Close the Practice Capacity Check" onClick={() => setOpen(false)}>
              ×
            </button>
            <PracticeCheck onClose={() => setOpen(false)} source={source} />
          </div>
        </div>
      ) : null}
    </>
  );
}
