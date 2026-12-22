import Link from "next/link";

import { cn } from "@/lib/utils";
import { worries } from "@/content/worries";

function Level({ level }: { level: "HIGH" | "MED" | "LOW" }) {
  return (
    <span
      className={cn(
        "inline-block rounded px-2 py-0.5 font-sans text-[11px] font-extrabold tracking-wide",
        level === "LOW" ? "bg-[#dff3e6] text-[#1e7a45]" : "bg-[#fbe3e0] text-[#b03a2e]",
      )}
    >
      {level}
    </span>
  );
}

/** An accountant-style working paper: the outsourcing risks practices raise and ZAH's controls. */
export function RiskRegister() {
  return (
    <div className="relative overflow-hidden rounded-md bg-[#fbfaf5] font-mono text-[#1c2b3f] shadow-[0_24px_60px_rgba(3,24,51,0.18)] ring-1 ring-black/5">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-[#e5b84a]" />

      <div className="flex flex-col gap-2 border-b-2 border-[#1c2b3f] py-4 pr-5 pl-7 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-sans text-base font-bold">Outsourcing risk register – ZAH KPO</p>
          <p className="mt-1 text-xs text-[#55657a]">Prepared for: UK accountancy practices considering outsourcing</p>
        </div>
        <p className="text-xs leading-relaxed text-[#1c2b3f] sm:text-right">
          Ref: ZAH/RR/01
          <br />
          Prepared: ZAH team · Reviewed: senior reviewer
        </p>
      </div>

      <div
        className="hidden grid-cols-[44px_1.2fr_70px_2fr_1.1fr_64px] gap-3 border-b border-[#c9cfd8] bg-[#f1efe6] py-2.5 pr-4 pl-7 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#55657a] md:grid"
      >
        <span>#</span>
        <span>Risk raised by practice owners</span>
        <span>Before</span>
        <span>How ZAH works (control)</span>
        <span>Evidence you can test</span>
        <span>After</span>
      </div>

      <ol>
        {worries.map((w) => (
          <li
            key={w.id}
            className="grid grid-cols-[44px_1fr] gap-x-3 gap-y-2 border-b border-dashed border-[#d6dae0] py-3.5 pr-4 pl-7 text-[13.5px] leading-relaxed md:grid-cols-[44px_1.2fr_70px_2fr_1.1fr_64px] md:gap-y-0"
          >
            <span className="text-[#8a97a8]">{w.id}</span>
            <span className="font-sans font-semibold">{w.risk}</span>
            <span className="col-start-2 md:col-start-auto">
              <span className="mr-2 font-sans text-[11px] text-[#55657a] md:hidden">Before</span>
              <Level level={w.before} />
            </span>
            <span className="col-start-2 font-sans text-[#2a3a50] md:col-start-auto">
              {w.fix} {w.detail} <span className="font-bold text-[#c0392b]" aria-label="ticked">✓</span>
            </span>
            <Link
              href={w.href}
              className="col-start-2 text-[12.5px] text-[#55657a] underline decoration-[#c9cfd8] underline-offset-4 hover:text-[#1c2b3f] md:col-start-auto"
            >
              {w.proof}
            </Link>
            <span className="col-start-2 md:col-start-auto">
              <span className="mr-2 font-sans text-[11px] text-[#55657a] md:hidden">After</span>
              <Level level="LOW" />
            </span>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-4 bg-[#f1efe6] py-4 pr-5 pl-7 text-[13px] sm:flex-row sm:items-center sm:justify-between">
        <p>
          Conclusion: residual risk acceptable. Recommend a{" "}
          <Link href="/contact?offer=free-trial" className="font-bold underline underline-offset-4">
            3-job pilot
          </Link>
          .{" "}
          <span className="italic">
            &ldquo;Once a review point is raised, we do not see it again.&rdquo; – Director, UK accountancy practice, London
          </span>
        </p>
        <span
          aria-hidden="true"
          className="shrink-0 -rotate-3 self-start rounded-md border-[2.5px] border-[#1e7a45] px-3.5 py-1.5 font-sans text-sm font-extrabold tracking-[0.08em] text-[#1e7a45] sm:self-auto"
        >
          REVIEWED ✓
        </span>
      </div>
    </div>
  );
}
