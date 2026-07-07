import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, RevealStagger } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { FaqAccordion } from "@/components/faq-accordion";
import { faqs } from "@/lib/data/faq";

export const metadata: Metadata = {
  title: "服務方案與收費模式",
  description:
    "BlueOcean.ai 服務方案：AI 啟動評估、項目制交付與顧問夥伴月費三種合作模式，收費透明，Discovery Call 後提供清晰報價。",
  alternates: { canonical: "/pricing" },
};

const plans = [
  {
    name: "AI 啟動評估",
    price: "HK$18,000 起",
    unit: "一次性",
    desc: "適合想釐清方向、還未準備大規模投入的企業。",
    features: [
      "兩節深入業務診斷會議",
      "流程盤點與痛點分析",
      "AI 應用場景優先級矩陣",
      "90 日行動路線圖",
      "工具選型與預算建議",
    ],
    highlighted: false,
  },
  {
    name: "項目制交付",
    price: "HK$60,000 起",
    unit: "按項目範圍報價",
    desc: "適合有明確目標的企業：自動化、CRM 建置、營銷系統或培訓計劃。",
    features: [
      "清晰的範圍、時間表與成功指標",
      "方案設計、建置與測試",
      "團隊培訓與知識轉移",
      "上線後 60 日支援",
      "成效檢討報告",
    ],
    highlighted: true,
  },
  {
    name: "顧問夥伴月費",
    price: "HK$25,000 起",
    unit: "每月",
    desc: "適合需要長期夥伴持續推進轉型的企業。",
    features: [
      "每月固定顧問時數",
      "轉型路線圖持續執行與調整",
      "新工具評估與導入",
      "季度管理層匯報",
      "團隊持續培訓與答疑",
    ],
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="服務方案"
        lead="三種合作模式，配合不同階段的需要。所有報價在 Discovery Call 後提供，範圍與成功指標清清楚楚。"
      />
      <section className="py-20 md:py-24">
        <Container>
          <RevealStagger className="grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative flex h-full flex-col rounded-4xl p-8 transition-all duration-300 ${
                  p.highlighted
                    ? "bg-navy text-white shadow-[0_32px_64px_-32px_rgba(7,27,58,0.5)]"
                    : "border border-line bg-white hover:-translate-y-1 hover:shadow-[0_20px_48px_-24px_rgba(7,27,58,0.18)]"
                }`}
              >
                {p.highlighted && (
                  <span className="absolute -top-3.5 left-8 rounded-full bg-gold px-4 py-1 text-[12px] font-bold text-navy">
                    最多企業選擇
                  </span>
                )}
                <h2 className={`text-xl font-bold ${p.highlighted ? "text-white" : "text-ink"}`}>
                  {p.name}
                </h2>
                <p className={`mt-2 text-[14px] leading-relaxed ${p.highlighted ? "text-white/70" : "text-ink-soft"}`}>
                  {p.desc}
                </p>
                <p className="mt-6">
                  <span className={`text-3xl font-extrabold ${p.highlighted ? "text-white" : "text-navy"}`}>
                    {p.price}
                  </span>
                  <span className={`ml-2 text-[13px] ${p.highlighted ? "text-white/60" : "text-ink-soft"}`}>
                    {p.unit}
                  </span>
                </p>
                <ul className="mt-7 flex-1 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          p.highlighted ? "bg-sky/20 text-sky" : "bg-ocean/10 text-ocean"
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                      </span>
                      <span className={`text-[14px] ${p.highlighted ? "text-white/85" : "text-ink"}`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/book"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-[14px] font-semibold transition-colors ${
                    p.highlighted
                      ? "bg-ocean text-white hover:bg-ocean-600"
                      : "border border-line text-ink hover:border-ocean hover:text-ocean"
                  }`}
                >
                  預約免費 AI Discovery Call
                </Link>
              </div>
            ))}
          </RevealStagger>
          <Reveal className="mt-10">
            <p className="text-center text-[14px] text-ink-soft">
              以上為參考起價，實際報價視乎項目範圍。非牟利機構與教育機構可享特別折扣。
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="收費常見問題"
              align="center"
            />
          </Reveal>
          <Reveal className="mx-auto mt-12 max-w-3xl">
            <FaqAccordion items={faqs.slice(4, 8)} />
          </Reveal>
        </Container>
      </section>

      <CtaSection title="不確定哪個方案適合？" lead="Discovery Call 上我們會按你的目標與預算，坦白建議最合適的起步方式。" />
    </>
  );
}
