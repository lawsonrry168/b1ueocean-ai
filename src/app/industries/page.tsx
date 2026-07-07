import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, RevealStagger } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { industries } from "@/lib/data/industries";

export const metadata: Metadata = {
  title: "行業方案：八大行業的 AI 應用場景",
  description:
    "BlueOcean.ai 為教育、中小企、專業服務、零售、醫療、非牟利機構、製造業與初創企業提供貼地的 AI 與自動化方案。",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="行業方案"
        lead="不同行業有不同的流程、客戶旅程與合規要求。我們以行業實戰經驗設計方案，而非把同一套倒模套用到所有客戶身上。"
      />
      <section className="py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="八大深耕行業"
              lead="每個行業卡片列出我們最常見的切入點。你的情況獨特？Discovery Call 上直接告訴我們。"
            />
          </Reveal>
          <RevealStagger className="mt-14 grid gap-5 md:grid-cols-2">
            {industries.map((ind) => (
              <div
                key={ind.slug}
                id={ind.slug}
                className="group scroll-mt-28 rounded-4xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-24px_rgba(7,27,58,0.2)]"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-ocean">
                    <ind.icon className="h-6 w-6" strokeWidth={2} aria-hidden />
                  </span>
                  <h2 className="text-xl font-bold text-ink">{ind.name}</h2>
                </div>
                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-surface p-5">
                    <p className="text-[13px] font-bold text-ink-soft">常見痛點</p>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink">{ind.pain}</p>
                  </div>
                  <div className="rounded-2xl border border-ocean/20 bg-ocean/5 p-5">
                    <p className="text-[13px] font-bold text-ocean">我們的切入點</p>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink">{ind.play}</p>
                  </div>
                </div>
              </div>
            ))}
          </RevealStagger>
        </Container>
      </section>
      <CtaSection
        title="找不到你的行業？"
        lead="以上只是我們最常服務的領域。約一節免費 Discovery Call，讓我們了解你的業務場景。"
      />
    </>
  );
}
