import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero } from "@/components/marketing/page-hero";
import { StatStrip } from "@/components/marketing/stat-strip";
import { CTASection } from "@/components/marketing/cta-section";
import { RiskRegister } from "@/components/marketing/risk-register";
import { IconTile } from "@/components/marketing/icon-tile";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import {
  csrInitiatives,
  whyChallenges,
  whyCompare,
  whyDifferentiators,
  whyModel,
  whyResults,
} from "@/content/why";

export const metadata: Metadata = buildMetadata({
  title: "Why ZAH: Your Practice Operations Team",
  description:
    "Why UK practices choose ZAH KPO: every job reviewed twice, live status in ZAH Nexus, UK GDPR contracts in writing and capacity to grow without hiring.",
  path: "/why-zah-kpo",
  keywords: [
    "why outsource accounting",
    "practice operations team",
    "accounting outsourcing partner",
    "ZAH Nexus",
    "outsourcing for UK accountancy practices",
  ],
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Why ZAH" }];

export default function WhyZAHKPOPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Why ZAH"
        title="Not outsourcing. Your practice's operations team."
        description="Most providers take tasks off your desk and send them back. ZAH runs the operations behind your practice - the preparation, a second review, the deadlines and live visibility in ZAH Nexus - so your UK team can focus on clients and growth."
        crumbs={crumbs}
        image={{ src: "/images/city-skyline.jpg", mobileSrc: "/images/mobile/city-skyline-mobile.jpg" }}
      >
        <Button asChild size="lg" variant="accent">
          <Link href="/contact">
            Test us on 3 free jobs
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Why we are different"
              title="Typical outsourcing, or practice operations"
              description="Both take work off your desk. Only one lets you see it, trust it and grow with it."
            />
          </Reveal>
          <Reveal delay={0.05} className="mt-12 grid overflow-hidden rounded-2xl border border-border md:grid-cols-2">
            <div className="bg-surface p-7 md:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground">Typical outsourcing</h3>
              <ul className="mt-4">
                {whyCompare.map(([old]) => (
                  <li key={old} className="flex gap-3 border-t border-border py-3.5 text-muted-foreground">
                    <span aria-hidden="true" className="text-muted-foreground/60">✕</span>
                    {old}
                  </li>
                ))}
              </ul>
            </div>
            <div className="theme-navy bg-[#031833] p-7 md:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#e5b84a]">ZAH practice operations</h3>
              <ul className="mt-4">
                {whyCompare.map(([, zah]) => (
                  <li key={zah} className="flex gap-3 border-t border-white/15 py-3.5 text-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-[#e5b84a]" aria-hidden="true" />
                    {zah}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="border-y border-border bg-surface">
        <Container>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="What you get"
              title="Six things a ZAH practice can count on"
              description="Each one is something you can check on a call or test on your 3 free jobs."
            />
          </Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2">
            {whyDifferentiators.map((d, i) => (
              <StaggerItem key={d.title} className="h-full">
                <Card interactive className="relative flex h-full flex-col overflow-hidden p-8">
                  <span
                    aria-hidden="true"
                    className="absolute right-6 top-5 text-6xl font-bold leading-none text-primary/8 dark:text-primary/15"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <IconTile icon={d.icon} />
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--primary-ink)]">
                    {d.tagline}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                    {d.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {d.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                    {d.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm leading-relaxed text-foreground/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={d.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--primary-ink)] hover:underline"
                  >
                    {d.linkLabel}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section id="risk-register" className="scroll-mt-24 border-b border-border">
        <Container>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Worried about outsourcing?"
              title="We did the risk assessment for you"
              description="You would never sign off a file without a working paper. So here is ours: every risk UK practices raise with us, the control we put in place, and the evidence you can test."
            />
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <RiskRegister />
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-surface">
        <Container>
          <Reveal>
            <SectionHeading align="left" eyebrow="How we work for you" title="Run. See. Grow." />
          </Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {whyModel.map((p, i) => (
              <StaggerItem key={p.title} className="h-full">
                <div
                  className={
                    i === 1
                      ? "theme-navy h-full rounded-2xl border border-[#031833] bg-[#031833] p-8"
                      : "h-full rounded-2xl border border-border bg-background p-8 shadow-[0_10px_30px_rgba(3,24,51,0.06)]"
                  }
                >
                  <p className="font-serif text-5xl leading-none text-[#e5b84a]">{p.n}</p>
                  <h3 className="mt-4 text-2xl font-semibold text-foreground">{p.title}</h3>
                  <p className={i === 1 ? "mt-1 font-semibold text-[#e5b84a]" : "mt-1 font-semibold text-[color:var(--primary-ink)]"}>{p.line}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.1} className="mt-12">
            <StatStrip stats={whyResults} />
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Results from live engagements with UK practices.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Challenges we solve"
              title="The problems that bring practices to us"
              description="If any of these sound familiar, a 30-minute call is the fastest way to see what changes."
            />
          </Reveal>
          <Stagger className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {whyChallenges.map((c) => (
              <StaggerItem key={c.challenge}>
                <Card className="h-full p-5">
                  <p className="text-sm font-medium text-muted-foreground line-through decoration-border">
                    {c.challenge}
                  </p>
                  <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-foreground">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {c.solution}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section className="border-t border-border bg-surface">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Corporate social responsibility"
              title="Growth that gives back"
              description="Our mission goes beyond accurate delivery - we're committed to creating a positive impact on businesses, people and the environment."
            />
          </Reveal>
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {csrInitiatives.map((c) => (
              <StaggerItem key={c.title}>
                <Card className="h-full p-6">
                  <IconTile icon={c.icon} />
                  <h3 className="mt-4 font-semibold text-foreground">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {c.description}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
