import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <div className="hero-wash pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative py-20 md:py-28">
        <Reveal className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-5 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.18em] text-ocean">
              <span className="h-px w-8 bg-ocean" aria-hidden />
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-[clamp(2.4rem,5.5vw,3.75rem)] font-extrabold leading-[1.12] tracking-tight text-ink">
            {title}
          </h1>
          {lead ? (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">
              {lead}
            </p>
          ) : null}
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
