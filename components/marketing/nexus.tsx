import { CalendarClock, CircleDot, ListChecks, MessageSquareText } from "lucide-react";

export { NexusMock } from "@/components/marketing/nexus-live";
import { NexusSunrise } from "@/components/marketing/nexus-sunrise";

export const nexusPoints = [
  {
    icon: CircleDot,
    title: "Live status on every job",
    text: "Assigned, preparing, internal review, your review, completed - your UK team always knows where work stands.",
  },
  {
    icon: ListChecks,
    title: "A checklist for every service",
    text: "VAT, bookkeeping, year-end and Self Assessment each have a short checklist that must be complete before review.",
  },
  {
    icon: MessageSquareText,
    title: "Review points in one place",
    text: "Your queries are logged against the job, answered and closed - and lessons carry forward to the next period.",
  },
  {
    icon: CalendarClock,
    title: "Deadlines tracked for you",
    text: "VAT quarters, year-ends and 31 January worked back from the due date, so nothing is left to memory.",
  },
];

/** UK <-> ZAH Nexus <-> India, drawn as a suspension bridge with work flowing both ways. */
export function NexusBridge() {
  return (
    <div className="theme-navy relative overflow-hidden rounded-3xl border border-[#e5b84a]/25 bg-[#061c3a] px-4 pb-8 pt-8 text-white shadow-[0_40px_100px_-40px_rgba(6,28,58,0.8)] sm:px-10 sm:pb-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_30%,rgba(229,184,74,0.16),transparent)]" />
      <figure className="bridge-quote relative mx-auto mb-6 max-w-2xl text-center">
        <blockquote className="font-serif text-2xl font-medium italic leading-snug text-white sm:text-3xl">
          &ldquo;The sun rises on your work before it rises on you.&rdquo;
        </blockquote>
        <figcaption className="mt-3 text-sm text-white/70">
          Our day in India starts while the UK is still asleep - so your jobs have moved on before you open your inbox.
        </figcaption>
      </figure>
      <NexusSunrise className="relative mx-auto hidden h-auto w-full max-w-5xl overflow-hidden rounded-2xl sm:block" />
      <NexusSunrise compact className="relative mx-auto block h-auto w-full max-w-md overflow-hidden rounded-2xl sm:hidden" />

      <div className="relative mt-6 grid gap-4 text-center sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e5b84a]">United Kingdom</p>
          <p className="mt-2 text-lg font-semibold text-white">Your practice</p>
          <p className="mt-1 text-sm text-white/70">Send work · review · approve · file</p>
        </div>
        <div className="rounded-2xl border border-[#e5b84a]/40 bg-[#e5b84a]/10 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f3d27a]">ZAH Nexus</p>
          <p className="mt-2 text-lg font-semibold text-white">One shared workspace</p>
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {["Status", "Checklists", "Review points", "Deadlines"].map((t) => (
              <span key={t} className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] text-white/85">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9fd3f5]">India</p>
          <p className="mt-2 text-lg font-semibold text-white">ZAH delivery team</p>
          <p className="mt-1 text-sm text-white/70">Prepare · second review · deliver</p>
        </div>
      </div>
    </div>
  );
}
