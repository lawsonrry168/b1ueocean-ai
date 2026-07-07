import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { solutions } from "@/lib/data/solutions";

export const metadata: Metadata = {
  title: "解決方案：AI 顧問、自動化、CRM、營銷與培訓",
  description:
    "BlueOcean.ai 五大企業 AI 解決方案：AI 顧問、業務自動化、CRM 策略、數碼營銷增長與企業 AI 培訓，由策略到落地一站式完成。",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="解決方案"
        lead="五大服務互相扣連，構成完整的企業增長系統。每項服務都可獨立展開，也可組合成分階段的轉型計劃。"
      />
      <section className="py-20 md:py-24">
        <Container className="space-y-8">
          {solutions.map((s, i) => (
            <Reveal key={s.slug}>
              <Link
                href={`/solutions/${s.slug}`}
                className={`group grid items-center gap-8 overflow-hidden rounded-4xl border border-line bg-white transition-shadow duration-300 hover:shadow-[0_24px_56px_-28px_rgba(7,27,58,0.25)] lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[320px]">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-8 md:p-12">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-ocean">
                    <s.icon className="h-6 w-6" strokeWidth={2} aria-hidden />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold text-ink group-hover:text-ocean md:text-3xl">
                    {s.name}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                    {s.problem}
                  </p>
                  <div className="mt-7 flex gap-10">
                    {s.outcomes.map((o) => (
                      <div key={o.label}>
                        <p className="text-xl font-extrabold text-navy">{o.value}</p>
                        <p className="mt-0.5 text-[13px] text-ink-soft">{o.label}</p>
                      </div>
                    ))}
                  </div>
                  <span className="mt-7 inline-flex items-center gap-1.5 text-[14px] font-semibold text-ocean">
                    了解詳情
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
