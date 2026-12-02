"use client";

import * as React from "react";
import { Bell, BellRing, CalendarClock, CheckCircle2, CircleDot, Moon, Search, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

const menu = [
  { group: "", items: ["Home"] },
  { group: "My Work", items: ["My Work Today", "Review queue", "My Tasks", "My Calendar"] },
  { group: "Operations", items: ["Dashboard", "VAT Hub", "Clients", "Year-End Hub", "Monthly Bookkeeping-MA", "Self Assessment"] },
];

const team = [
  { name: "Preparer 1", open: 4 },
  { name: "Preparer 2", open: 1 },
  { name: "Preparer 3", open: 7 },
];

/** Workflow stages a sample return moves through. `tab` is the queue tab that counts it. */
const stages = [
  { label: "Not started", ball: "Us (preparer)", tab: 0 },
  { label: "In preparation", ball: "Us (preparer)", tab: 1 },
  { label: "Internal review", ball: "Us (reviewer)", tab: 2 },
  { label: "With UK", ball: "UK team · 1 day", tab: 3 },
  { label: "Ready to file", ball: "Us (filing)", tab: 4 },
  { label: "Filed", ball: "Filed with HMRC", tab: 5 },
];

const tabs = ["To Assign", "In Preparation", "Internal Review", "With UK", "Ready to File", "Archive"];
const baseTabCounts = [1, 3, 2, 3, 1, 12];

const rows = [
  { client: "SAMPLE CLIENT A LTD", initials: "SA", vat: "GB 100 0001 01", prep: "P1", start: 1 },
  { client: "SAMPLE CLIENT B LTD", initials: "SB", vat: "GB 100 0002 02", prep: "P3", start: 2 },
  { client: "SAMPLE CLIENT C LTD", initials: "SC", vat: "GB 100 0003 03", prep: "P3", start: 3 },
  { client: "SAMPLE CLIENT D LTD", initials: "SD", vat: "GB 100 0004 04", prep: "P2", start: 0 },
];

const initial = rows.map((r) => r.start);

/** Advances one sample return a stage at a time while the screen is on view. */
function useNexusSimulation(ref: React.RefObject<HTMLDivElement | null>) {
  const [state, setState] = React.useState({ at: initial, moved: -1, step: 0 });

  React.useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let visible = false;
    const tick = () => {
      setState((s) => {
        const order = [2, 0, 1, 3];
        for (let k = 0; k < order.length; k++) {
          const i = order[(s.step + k) % order.length];
          if (s.at[i] < stages.length - 1) {
            const at = s.at.slice();
            at[i] += 1;
            return { at, moved: i, step: s.step + k + 1 };
          }
        }
        return { at: initial, moved: -1, step: 0 };
      });
    };
    const start = () => {
      if (!timer) timer = window.setInterval(tick, 2600);
    };
    const stop = () => {
      window.clearInterval(timer);
      timer = 0;
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !document.hidden) start();
        else stop();
      },
      { threshold: 0.25 },
    );
    const onVis = () => (document.hidden ? stop() : visible && start());
    io.observe(el);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [ref]);

  return state;
}

function FloatCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "nexus-float absolute z-10 hidden items-center gap-3 rounded-2xl border border-white/15 bg-[#0a2548]/95 px-4 py-3 text-left shadow-[0_18px_50px_-12px_rgba(0,0,0,0.7)] backdrop-blur lg:flex",
        className,
      )}
    >
      {children}
    </div>
  );
}

function StatusPill({ stage }: { stage: number }) {
  const s = stages[stage];
  const filed = stage === stages.length - 1;
  return (
    <span
      className={cn(
        "nexus-swap inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[8.5px] font-semibold",
        filed ? "bg-[#e3f1e7] text-[#22603a]" : "bg-[#edf2f5] text-[#3f5f6e]",
      )}
    >
      <span className={cn("size-1 rounded-full", filed ? "bg-[#22603a]" : "bg-[#3f5f6e]")} />
      {s.label}
    </span>
  );
}

/**
 * ZAH Nexus screen for marketing use. Mirrors the real VAT Hub layout
 * (Dec 2026 interface), with sample client names, sample staff labels and
 * figures - never real client data.
 */
export function NexusMock({ className }: { className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { at, moved } = useNexusSimulation(ref);

  const tabCounts = baseTabCounts.slice();
  at.forEach((s, i) => {
    tabCounts[stages[rows[i].start].tab] -= 1;
    tabCounts[stages[s].tab] += 1;
  });
  const filedNow = 3 + at.filter((s) => s === stages.length - 1).length;
  const withUk = tabCounts[3];
  const event =
    moved >= 0
      ? { title: rows[moved].client.replace(" LTD", " Ltd").replace("SAMPLE CLIENT", "Sample Client"), text: `Moved to ${stages[at[moved]].label}` }
      : { title: "Review point closed", text: "Clarified with workings" };

  return (
    <div ref={ref} className={cn("relative isolate", className)}>
      <div
        aria-hidden="true"
        className="nexus-glow absolute -inset-x-6 -inset-y-8 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(229,184,74,0.22),rgba(56,189,248,0.08)_55%,transparent)] blur-3xl"
      />

      <FloatCard className="nexus-float-delay -right-40 top-28">
        <span className="grid size-9 place-items-center rounded-full bg-[#e5b84a]/15 text-[#e5b84a]">
          <BellRing className="size-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-xs font-semibold text-foreground">{withUk} returns with UK team</span>
          <span className="block text-[11px] text-foreground/55">Ready for your review</span>
        </span>
      </FloatCard>
      <FloatCard className="nexus-float-slow -left-36 bottom-24">
        <span className="grid size-9 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
          <CheckCircle2 className="size-5" aria-hidden="true" />
        </span>
        <span key={event.title + event.text} className="nexus-swap block">
          <span className="block text-xs font-semibold text-foreground">{event.title}</span>
          <span className="block text-[11px] text-foreground/55">{event.text}</span>
        </span>
      </FloatCard>

      <div className="nexus-frame rounded-[1.15rem] p-[1.5px] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.85)]">
        <div aria-hidden="true" className="flex overflow-hidden rounded-2xl bg-[#f5f6f8] text-left text-[#0f1c2e]">
          {/* sidebar */}
          <div className="hidden w-44 shrink-0 flex-col bg-[#0f1c2e] p-3 text-white md:flex">
            <div className="flex items-center gap-2 px-1">
              <span className="grid size-7 place-items-center rounded-md border border-[#c9a227]/50 bg-[#162d4a] text-[9px] font-bold text-[#e5b84a]">ZH</span>
              <span className="leading-none">
                <span className="block text-[11px] font-bold">
                  ZAH <span className="text-[#e5b84a]">KPO</span>
                </span>
                <span className="mt-0.5 block text-[7px] text-white/55">Growth beyond limits</span>
              </span>
            </div>
            <div className="mt-3 flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[8px] text-white/50">
              <Search className="size-2.5" />
              Quick Jump...
            </div>
            <div className="mt-2 grid grid-cols-2 gap-0.5 rounded-md bg-white/5 p-0.5 text-center text-[8px] font-bold">
              <span className="rounded bg-[#c9a227] py-1 text-[#172846]">Nexus</span>
              <span className="py-1 text-white/70">ZAH People</span>
            </div>
            {menu.map((g) => (
              <div key={g.group || "top"} className="mt-2.5">
                {g.group ? <p className="px-2 text-[7px] font-semibold text-white/45">{g.group}</p> : null}
                <ul className="mt-1 space-y-0.5">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className={cn(
                        "flex items-center gap-2 rounded-md px-2 py-1.5 text-[9.5px]",
                        it === "VAT Hub" ? "bg-[#1c2e47] font-semibold text-white ring-1 ring-[#c9a227]/40" : "text-white/75",
                      )}
                    >
                      <span className="size-2.5 rounded-[3px] border border-current opacity-60" />
                      <span className="truncate">{it}</span>
                      {it === "Review queue" ? (
                        <span className="ml-auto rounded-full bg-[#e5b84a] px-1 text-[7px] font-bold text-[#172846]">1</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="mt-auto flex items-center gap-2 rounded-md bg-white/5 p-2">
              <span className="grid size-5 place-items-center rounded bg-[#e5b84a] text-[7px] font-bold text-[#172846]">YP</span>
              <span className="leading-tight">
                <span className="block text-[8.5px] font-semibold">Your Practice</span>
                <span className="block text-[7px] text-white/50">20 Clients · Active</span>
              </span>
            </div>
          </div>

          {/* main */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 border-b border-[#e3e6eb] bg-white px-4 py-2 text-[9.5px]">
              <span className="text-[#5c6879]">Your Practice</span>
              <span className="text-[#a9b1bc]">&gt;</span>
              <span className="font-semibold">VAT Hub</span>
              <span className="ml-3 hidden w-36 items-center gap-1 rounded-md border border-[#e3e6eb] bg-[#f5f6f8] px-2 py-1 text-[#8a94a3] lg:flex">
                <Search className="size-2.5" />
                Search anything in Zah Nexus...
              </span>
              <span className="ml-auto hidden items-center gap-1 rounded-md border border-[#e3e6eb] px-2 py-1 font-semibold tabular-nums sm:flex">
                <span className="rounded-sm bg-[#162d4a] px-0.5 text-[7px] font-bold text-white">UK</span> 09:15:42
              </span>
              <span className="ml-auto flex items-center gap-1.5 rounded-md border border-[#e3e6eb] px-2 py-1 font-medium sm:ml-0">
                <span className="relative flex size-1.5">
                  <span className="nexus-ping absolute inline-flex size-full rounded-full bg-emerald-500" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                </span>
                Clocked in
              </span>
              <span className="rounded-md bg-[#162d4a] px-2.5 py-1 font-semibold text-white">+ Create</span>
              <Moon className="hidden size-3 text-[#5c6879] sm:block" />
              <Bell className="hidden size-3 text-[#5c6879] sm:block" />
            </div>

            <div className="p-4 sm:p-5">
              <p className="text-[8px] text-[#5c6879]">
                Value added tax <span className="mx-1">•</span> Practice: Your Practice
              </p>
              <p className="mt-1 text-2xl font-bold tracking-tight">VAT Hub</p>
              <p className="mt-0.5 max-w-md text-[9.5px] leading-snug text-[#5c6879]">
                Quarterly VAT returns are auto-generated for every VAT-enabled client and tracked against HMRC file-by and
                pay-by deadlines, with the same review pipeline as every other service.
              </p>

              {/* team workload */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {team.map((t) => (
                  <div key={t.name} className="rounded-[10px] border border-[#e3e6eb] bg-white p-2">
                    <p className="truncate text-[8.5px] font-semibold">{t.name}</p>
                    <p className="mt-0.5 text-sm font-extrabold leading-none">
                      {t.open} <span className="text-[7.5px] font-medium text-[#5c6879]">open</span>
                    </p>
                    <p className="mt-0.5 text-[7px] text-[#8a94a3]">0 waiting on client · 0 overdue</p>
                  </div>
                ))}
                <div className="rounded-[10px] border border-[#ecdcb4] bg-white p-2">
                  <p className="text-[8.5px] font-semibold text-[#7a5210]">To assign</p>
                  <p className="mt-0.5 text-sm font-extrabold leading-none">
                    {tabCounts[0]} <span className="text-[7.5px] font-medium text-[#5c6879]">open</span>
                  </p>
                  <p className="mt-0.5 text-[7px] text-[#8a94a3]">0 waiting on client · 0 overdue</p>
                </div>
              </div>

              {/* KPIs */}
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { icon: ShieldCheck, label: "Active Workload", value: "13", note: "28 total returns" },
                  { icon: CircleDot, label: "Overdue Filings", value: "0", note: "Zero overdue filings" },
                  { icon: CalendarClock, label: "Due in 14 Days", value: "7", note: "Statutory alert window", red: true },
                  { icon: CheckCircle2, label: "Filed with HMRC", value: `${filedNow} of 10`, note: "Deadline 7 Dec 2026" },
                ].map((k) => (
                  <div key={k.label} className="rounded-[10px] border border-[#e3e6eb] bg-white p-2.5">
                    <p className="flex items-center gap-1 text-[8px] font-medium text-[#5c6879]">
                      <k.icon className="size-2.5" />
                      {k.label}
                    </p>
                    <p key={k.value} className={cn("nexus-swap mt-1 text-lg font-extrabold leading-none", k.red && "text-[#9b2c2c]")}>
                      {k.value}
                    </p>
                    <p className="mt-1 text-[7.5px] text-[#8a94a3]">{k.note}</p>
                  </div>
                ))}
              </div>

              {/* queue tabs */}
              <div className="mt-3 flex gap-3 overflow-hidden border-b border-[#e3e6eb] text-[8.5px] whitespace-nowrap">
                <span className="border-b-2 border-[#0f1c2e] pb-1.5 font-bold">
                  Active Queue <span className="text-[#5c6879]">({tabCounts.slice(0, 5).reduce((a, b) => a + b, 0) + 3})</span>
                </span>
                {tabs.map((t, i) => (
                  <span key={t} className={cn("pb-1.5 text-[#5c6879]", i > 3 && "hidden sm:inline")}>
                    {t} <span key={tabCounts[i]} className="nexus-swap inline-block">({tabCounts[i]})</span>
                  </span>
                ))}
              </div>

              {/* table */}
              <div className="mt-2.5 overflow-hidden rounded-[10px] border border-[#e3e6eb] bg-white">
                <div className="grid grid-cols-[1.5fr_auto] gap-3 bg-[#f2f4f7] px-3 py-1.5 text-[7.5px] font-semibold text-[#5c6879] sm:grid-cols-[1.5fr_1fr_0.9fr_0.9fr_1fr]">
                  <span>Client Entity</span>
                  <span className="hidden sm:block">Return Period</span>
                  <span>Workflow Status</span>
                  <span className="hidden sm:block">Ball with</span>
                  <span className="hidden sm:block">Assigned Specialist</span>
                </div>
                {rows.map((r, i) => (
                  <div
                    key={r.client}
                    className={cn(
                      "grid grid-cols-[1.5fr_auto] items-center gap-3 border-t border-[#eef0f3] px-3 py-2 text-[9px] transition-colors duration-700 sm:grid-cols-[1.5fr_1fr_0.9fr_0.9fr_1fr]",
                      i === moved && "bg-[#fdf6e3]",
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="grid size-5 shrink-0 place-items-center rounded-md bg-[#e8eef6] text-[7px] font-bold text-[#1e3a5f]">
                        {r.initials}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-bold">{r.client}</span>
                        <span className="block truncate font-mono text-[7px] text-[#8a94a3]">VAT: {r.vat}</span>
                      </span>
                    </span>
                    <span className="hidden leading-tight sm:block">
                      <span className="block font-semibold">Aug–Oct 2026 Return</span>
                      <span className="text-[7px] text-[#8a94a3]">1 Aug – 31 Oct 2026</span>
                    </span>
                    <span key={at[i]}>
                      <StatusPill stage={at[i]} />
                    </span>
                    <span key={`b${at[i]}`} className="nexus-swap hidden text-[8.5px] text-[#2f3d52] sm:block">
                      {stages[at[i]].ball}
                    </span>
                    <span className="hidden items-center gap-1.5 sm:flex">
                      <span className="grid size-4 place-items-center rounded-full bg-[#c9a227] text-[6px] font-bold text-[#172846]">{r.prep}</span>
                      <span className="leading-tight">
                        <span className="block text-[8px] font-semibold">Preparer</span>
                        <span className="block text-[7px] text-[#8a94a3]">+ Reviewer</span>
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only">
        Screenshot-style illustration of the ZAH Nexus VAT Hub, showing team workload, deadlines, the review queue
        and a list of VAT returns with sample client names.
      </p>
    </div>
  );
}
