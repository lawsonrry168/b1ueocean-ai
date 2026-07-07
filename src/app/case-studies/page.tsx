import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import { Reveal, Counter } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { caseStudies } from "@/lib/data/case-studies";

export const metadata: Metadata = {
  title: "成功案例：可量度的業務成果",
  description:
    "查看 BlueOcean.ai 客戶的實際成果：商機增長 42%、效率提升 68%、重複人手工作減少 80%。每個案例都以業務指標作結。",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="成功案例"
        lead="我們以業務成果衡量自己。以下每個案例都來自真實項目，指標由客戶系統直接量度。"
      />
      <section className="py-20 md:py-24">
        <Container className="space-y-8">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.slug}>
              <Link
                href={`/case-studies/${cs.slug}`}
                className={`group grid items-stretch gap-0 overflow-hidden rounded-4xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_24px_56px_-28px_rgba(7,27,58,0.25)] lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[340px]">
                  <Image
                    src={cs.image}
                    alt={cs.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12">
                  <p className="text-[13px] font-semibold text-ocean">
                    {cs.industry}・{cs.client}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold leading-snug text-ink group-hover:text-ocean">
                    {cs.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{cs.summary}</p>
                  <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-7">
                    {cs.results.map((r) => (
                      <div key={r.label}>
                        <p className="text-2xl font-extrabold text-navy">
                          <Counter value={r.value} />
                        </p>
                        <p className="mt-1 max-w-[160px] text-[13px] text-ink-soft">{r.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </Container>
      </section>
      <CtaSection title="想成為下一個案例？" />
    </>
  );
}
