import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { worries } from "@/content/worries";

const results = [
  { value: "100%", label: "VAT returns on time" },
  { value: "0", label: "penalties on our returns" },
  { value: "5,000+", label: "hours for UK firms" },
];

export function HomeHero() {
  return (
    <section className="theme-navy bg-[#031833]">
      <Container className="grid items-center gap-10 pt-14 pb-10 md:pt-16 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12 lg:pt-20">
        <div>
          <p className="text-sm font-medium text-[#e5b84a]">ZAH KPO – Your Extended Practice Operations Team</p>

          <h1 className="mt-5 text-balance font-serif text-[2.5rem] font-medium leading-[1.07] tracking-[-0.015em] text-foreground sm:text-5xl lg:text-[3.3rem]">
            Worried about outsourcing? <em className="font-normal text-[#e5b84a]">This is how ZAH works.</em>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">
            UK practice owners tell us the same six worries before they work with anyone. They are fair. So we
            built the way ZAH works around them, and you can check the proof before you send us a single file.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild size="lg" variant="accent">
              <Link href="/contact?offer=free-trial">Test us on 3 free jobs</Link>
            </Button>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-[#e5b84a]"
            >
              Book a 30-minute call
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          <Link
            href="/why-zah-kpo#risk-register"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#e5b84a] underline decoration-[#e5b84a]/40 underline-offset-[6px] hover:decoration-[#e5b84a]"
          >
            See our full outsourcing risk register
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          <div className="mt-8 flex items-center gap-4 border-t border-white/15 pt-6">
            <div className="flex shrink-0">
              {[
                { src: "/team/husain-sangam-headshot.webp", alt: "Husain Sangam" },
                { src: "/team/mustafa-bag-2026-headshot.webp", alt: "Mustafa Bag" },
              ].map((p, i) => (
                <Image
                  key={p.src}
                  src={p.src}
                  alt={p.alt}
                  width={48}
                  height={48}
                  className={`size-12 rounded-full border-2 border-[#031833] object-cover object-top${i ? " -ml-3" : ""}`}
                />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-foreground/75">
              Got a worry that isn&apos;t here? Ask <strong className="text-white">Husain</strong> (Chartered
              Accountant) or <strong className="text-white">Mustafa</strong> directly on a call.
            </p>
          </div>
        </div>

        <div>
          <p className="mb-3 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.08em] text-foreground/60">
            Your worry
            <ArrowRight className="size-3.5" aria-hidden="true" />
            <span className="text-[#e5b84a]">How ZAH works</span>
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {worries.map((w) => (
              <li key={w.id} className="flex flex-col rounded-2xl bg-white p-4 text-[#0b1f3a] shadow-[0_18px_40px_rgba(0,0,0,0.25)] sm:p-5">
                <p className="flex items-start gap-2 text-sm text-[#8a3a33]">
                  <X className="mt-0.5 size-4 shrink-0 text-[#c0392b]" strokeWidth={3} aria-hidden="true" />
                  <span className="line-through decoration-[#c0392b]/55 decoration-2">&ldquo;{w.fear}&rdquo;</span>
                </p>
                <p className="mt-2 flex items-start gap-2 text-[15.5px] font-bold leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#1e8449]" strokeWidth={3} aria-hidden="true" />
                  {w.fix}
                </p>
                <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-[#55657a]">{w.detail}</p>
                <Link
                  href={w.href}
                  className="mt-3 self-start rounded-full bg-[#fbf3df] px-2.5 py-1 text-[11.5px] font-bold text-[#7a560c] transition-colors hover:bg-[#f5e4b8]"
                >
                  Proof: {w.proof}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="pb-14 md:pb-16">
        <div className="grid overflow-hidden rounded-2xl border border-white/15 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <figure className="p-5 sm:col-span-2 lg:col-span-1">
            <blockquote className="font-serif text-lg text-white">
              &ldquo;Once a review point is raised, we do not see it again.&rdquo;
            </blockquote>
            <figcaption className="mt-1.5 text-[13px] text-white/60">
              Juzer Kimti, Director, Kimti and Co Accountants ·{" "}
              <Link href="/case-study" className="text-[#e5b84a] underline underline-offset-4">
                Read the case study
              </Link>
            </figcaption>
          </figure>
          {results.map((r) => (
            <div key={r.label} className="border-t border-white/15 p-5 lg:border-t-0 lg:border-l">
              <p className="font-serif text-3xl text-[#e5b84a]">{r.value}</p>
              <p className="mt-1 text-[13px] text-white/70">{r.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-white/40">Results from live engagements with UK practices.</p>
      </Container>
    </section>
  );
}
