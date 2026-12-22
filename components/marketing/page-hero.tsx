import * as React from "react";

import { BrandHighlight } from "@/components/ui/brand";
import { Container } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { Breadcrumb, type Crumb } from "./breadcrumb";

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  className?: string;
  /** Kept for compatibility. The "Working Paper" look (Dec 2026) no longer shows
   *  stock photos behind page heroes, so this is ignored. */
  image?: { src: string; mobileSrc?: string };
}

/** Page hero in the "Working Paper" look: paper background, ruled line, serif title. */
export function PageHero({ eyebrow, title, description, crumbs, children, className }: PageHeroProps) {
  return (
    <section
      className={cn("relative border-b-[1.5px] border-[#16253b] bg-[#f6f3ea] text-[#16253b]", className)}
    >
      <Container className="relative py-12 md:py-16 lg:py-20">
        {crumbs ? (
          <Breadcrumb
            items={crumbs}
            className="mb-6 border-b border-dashed border-[#c9c2ad] pb-3 font-mono text-xs"
          />
        ) : null}
        {eyebrow ? (
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#96690f]">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 max-w-3xl text-balance font-serif text-4xl font-medium tracking-[-0.01em] text-[#16253b] md:text-[3.25rem] md:leading-[1.08]">
          <BrandHighlight>{title}</BrandHighlight>
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-[#3a4a60]">{description}</p>
        ) : null}
        {children ? <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div> : null}
      </Container>
    </section>
  );
}
