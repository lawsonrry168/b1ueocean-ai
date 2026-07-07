import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { Container, ButtonPrimary, SectionHeading } from "@/components/ui";
import { Reveal, RevealStagger, Counter } from "@/components/motion";
import { CtaSection } from "@/components/cta-section";
import { solutions, getSolution } from "@/lib/data/solutions";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return {
    title: `${solution.name}（${solution.nameEn}）`,
    description: solution.summary,
    alternates: { canonical: `/solutions/${solution.slug}` },
  };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.nameEn,
    alternateName: solution.name,
    description: solution.summary,
    provider: { "@type": "Organization", name: "b1ueocean.ai - bo.ai" },
    areaServed: "Hong Kong",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="hero-wash pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative py-16 md:py-24">
          <nav aria-label="breadcrumb" className="flex items-center gap-1.5 text-[13px] text-ink-soft">
            <Link href="/" className="hover:text-ocean">首頁</Link>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            <Link href="/solutions" className="hover:text-ocean">解決方案</Link>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            <span className="text-ink">{solution.name}</span>
          </nav>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <h1 className="text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
                {solution.name}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">{solution.summary}</p>
              <div className="mt-8 flex gap-10">
                {solution.outcomes.map((o) => (
                  <div key={o.label}>
                    <p className="text-3xl font-extrabold text-navy">
                      <Counter value={o.value} />
                    </p>
                    <p className="mt-1 text-[14px] text-ink-soft">{o.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-9">
                <ButtonPrimary href="/book">預約免費 AI Discovery Call</ButtonPrimary>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="overflow-hidden rounded-4xl">
                <Image
                  src={solution.image}
                  alt={solution.imageAlt}
                  width={1024}
                  height={683}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading title="你面對的問題" lead={solution.problem} />
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading title="我們的做法" />
          </Reveal>
          <RevealStagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {solution.approach.map((step) => (
              <div key={step} className="rounded-3xl border border-line bg-white p-7">
                <span className="block h-1 w-8 rounded-full bg-ocean" aria-hidden />
                <p className="mt-4 text-[15px] font-medium leading-relaxed text-ink">{step}</p>
              </div>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              title="你會得到什麼"
              lead="每個項目都有清晰的交付清單，成效以業務指標量度。"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-4">
              {solution.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-3.5 rounded-2xl border border-line bg-white px-6 py-4">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ocean/10 text-ocean">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-[15px] font-medium text-ink">{d}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <CtaSection
        title={`想知道${solution.name}如何應用在你的企業？`}
        lead="45 分鐘免費視像會議，我們會針對你的行業與流程給出具體建議。"
      />
    </>
  );
}
