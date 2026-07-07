import type { Metadata } from "next";
import Image from "next/image";
import { Clock, MapPin, Users, Laptop } from "lucide-react";
import { Container, ButtonPrimary, SectionHeading } from "@/components/ui";
import { Reveal, RevealStagger } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "企業 AI 工作坊：實戰培訓課程",
  description:
    "BlueOcean.ai 企業 AI 工作坊：以貴公司的真實工作場景設計練習，涵蓋管理層策略、部門應用與實務操作，實體或網上進行。",
  alternates: { canonical: "/workshop" },
};

const formats = [
  {
    name: "行政人員 AI 策略班",
    duration: "半日（3 小時）",
    audience: "董事會、管理層、部門主管",
    outcome: "掌握 AI 為業務帶來的機會與風險，帶走一頁紙的初步導入方向。",
  },
  {
    name: "部門實戰工作坊",
    duration: "一日（6 小時）",
    audience: "營銷、銷售、客服、行政、財務等部門",
    outcome: "以部門自身的真實工作做練習，課後即可應用，並帶走部門專屬 Prompt 手冊。",
  },
  {
    name: "全員 AI 轉型計劃",
    duration: "四至八星期",
    audience: "全公司，按職能分組",
    outcome: "分階段培訓加陪跑支援，建立 AI 大使制度，以使用率與時數節省量度成效。",
  },
];

const highlights = [
  { icon: Laptop, text: "全程實機操作，不是聽講座" },
  { icon: Users, text: "以貴公司的真實場景設計練習" },
  { icon: MapPin, text: "可到貴公司實體進行或網上進行" },
  { icon: Clock, text: "課後 30 日內免費線上答疑支援" },
];

export default function WorkshopPage() {
  return (
    <>
      <PageHero
        eyebrow="Workshop"
        title="企業 AI 工作坊"
        lead="讓團隊由「聽過 AI」變成「每日用 AI」。所有練習以貴公司的真實工作場景設計，同事課後第二天就能應用。"
      >
        <div className="mt-8">
          <ButtonPrimary href="/book">預約免費 AI Discovery Call</ButtonPrimary>
        </div>
      </PageHero>

      <section className="py-20 md:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-4xl">
              <Image
                src="/images/training-workshop.png"
                alt="BlueOcean.ai 導師於企業研討室主持 AI 實戰工作坊"
                width={1024}
                height={683}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading
              title="不一樣的培訓體驗"
              lead="市面上大部分 AI 課程教的是工具功能。我們教的是：你明天的哪件工作，可以用 AI 做得更快更好。"
            />
            <ul className="mt-9 space-y-5">
              {highlights.map((h) => (
                <li key={h.text} className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface text-ocean">
                    <h.icon className="h-5.5 w-5.5" strokeWidth={2} aria-hidden />
                  </span>
                  <span className="text-[15px] font-medium text-ink">{h.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="三種形式，配合不同階段"
              lead="由半日策略班到全員轉型計劃，按你的目標與時間表選擇。"
            />
          </Reveal>
          <RevealStagger className="mt-14 grid gap-6 lg:grid-cols-3">
            {formats.map((f) => (
              <div key={f.name} className="flex h-full flex-col rounded-4xl border border-line bg-white p-8">
                <h3 className="text-xl font-bold text-ink">{f.name}</h3>
                <dl className="mt-6 space-y-4 text-[14px]">
                  <div>
                    <dt className="font-bold text-ink-soft">時長</dt>
                    <dd className="mt-0.5 text-ink">{f.duration}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink-soft">適合對象</dt>
                    <dd className="mt-0.5 text-ink">{f.audience}</dd>
                  </div>
                </dl>
                <p className="mt-6 flex-1 rounded-2xl bg-surface p-5 text-[14px] leading-relaxed text-ink">
                  {f.outcome}
                </p>
              </div>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <CtaSection
        title="想為團隊安排一場工作坊？"
        lead="告訴我們你的團隊規模與目標，我們會建議最合適的形式與內容。"
      />
    </>
  );
}
