import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, RevealStagger, Counter } from "@/components/motion";
import { CtaSection } from "@/components/cta-section";
import { caseStudies, getCaseStudy } from "@/lib/data/case-studies";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: `案例：${cs.title}`,
    description: cs.summary,
    alternates: { canonical: `/case-studies/${cs.slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const related = caseStudies.filter((c) => c.slug !== cs.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="hero-wash pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative py-16 md:py-24">
          <nav aria-label="breadcrumb" className="flex items-center gap-1.5 text-[13px] text-ink-soft">
            <Link href="/" className="hover:text-ocean">首頁</Link>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            <Link href="/case-studies" className="hover:text-ocean">成功案例</Link>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            <span className="text-ink">{cs.client}</span>
          </nav>
          <Reveal className="mt-8 max-w-3xl">
            <p className="text-[14px] font-semibold text-ocean">
              {cs.industry}・{cs.client}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-4xl lg:text-[44px]">
              {cs.title}
            </h1>
          </Reveal>
          <RevealStagger className="mt-10 grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-3">
            {cs.results.map((r) => (
              <div key={r.label} className="rounded-3xl border border-line bg-white p-6">
                <p className="text-3xl font-extrabold text-navy">
                  <Counter value={r.value} />
                </p>
                <p className="mt-1.5 text-[13.5px] text-ink-soft">{r.label}</p>
              </div>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal>
              <SectionHeading title="背景與挑戰" lead={cs.challenge} />
            </Reveal>
            <Reveal className="mt-14">
              <h2 className="text-2xl font-bold text-ink">我們做了什麼</h2>
              <ol className="mt-7 space-y-4">
                {cs.solution.map((step, i) => (
                  <li key={step} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                    <span className="text-[14px] font-bold text-ocean">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[15px] leading-relaxed text-ink">{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
          <div className="space-y-8">
            <Reveal>
              <div className="overflow-hidden rounded-4xl">
                <Image
                  src={cs.image}
                  alt={cs.imageAlt}
                  width={1024}
                  height={683}
                  className="h-auto w-full object-cover"
                />
              </div>
            </Reveal>
            {cs.quote && (
              <Reveal delay={0.1}>
                <figure className="rounded-4xl bg-navy p-8 text-white">
                  <blockquote className="text-[16px] leading-relaxed">
                    「{cs.quote.text}」
                  </blockquote>
                  <figcaption className="mt-5 text-[14px] text-white/70">
                    {cs.quote.author}・{cs.quote.role}
                  </figcaption>
                </figure>
              </Reveal>
            )}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-surface py-16 md:py-20">
        <Container>
          <h2 className="text-2xl font-bold text-ink">更多案例</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((c) => (
              <Link
                key={c.slug}
                href={`/case-studies/${c.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ocean"
              >
                <span className="text-[13px] font-semibold text-ocean">
                  {c.industry}・{c.client}
                </span>
                <h3 className="mt-2.5 flex-1 text-[16px] font-bold leading-snug text-ink group-hover:text-ocean">
                  {c.title}
                </h3>
                <p className="mt-4 text-[13px] text-ink-soft">{c.results[0]?.value}・{c.results[0]?.label}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection title="你的行業也有類似挑戰？" />
    </>
  );
}
