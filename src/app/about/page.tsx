import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Handshake, LineChart, ShieldCheck } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal, RevealStagger, Counter } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "關於我們：企業 AI 業務增長夥伴",
  description:
    "BlueOcean.ai 是立足香港的企業 AI 顧問公司。我們相信科技應服務業務目標，以策略、自動化與培訓協助企業實現可量度的增長。",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Compass,
    title: "業務優先",
    desc: "先問業務目標，再談技術方案。每個建議都連結收入、成本或時數。",
  },
  {
    icon: Handshake,
    title: "誠實中立",
    desc: "不賣自家軟件，不收工具回佣。建議只基於一個標準：對你的企業最好。",
  },
  {
    icon: LineChart,
    title: "成果可量度",
    desc: "拒絕空泛承諾。每個項目開始前先定義成功指標，結束時如實匯報。",
  },
  {
    icon: ShieldCheck,
    title: "以人為本",
    desc: "AI 的角色是增強團隊而非取代人。我們重視每位前線同事的採用體驗。",
  },
];

const stats = [
  { value: "60+", label: "已完成企業項目" },
  { value: "8", label: "深耕行業領域" },
  { value: "1200+", label: "已培訓在職人員" },
  { value: "94%", label: "客戶續約或轉介" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="我們相信，AI 應該讓生意更好做"
        lead="BlueOcean.ai 立足香港，是企業的 AI 業務增長夥伴。我們把前沿科技翻譯成務實的業務方案，陪企業由第一步走到規模化。"
      />

      <section className="py-20 md:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              title="為何叫 BlueOcean"
              lead="「藍海」代表跳出割喉競爭、開創新增長空間的策略思維。這正是我們協助客戶做的事：不是在原有流程上修修補補，而是以 AI 重新想像業務可以怎樣運作。"
            />
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              我們的團隊來自管理顧問、軟件工程與企業營銷背景，共通點是都曾在企業內部推動過真實的轉型項目。我們深知方案落地比方案漂亮重要得多，所以陪跑到成果出現，是我們與一般顧問最大的分別。
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="overflow-hidden rounded-4xl">
              <Image
                src="/images/consulting-meeting.png"
                alt="BlueOcean.ai 顧問團隊與客戶開會討論轉型策略"
                width={1024}
                height={683}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-navy py-16 text-white">
        <Container>
          <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-4xl font-extrabold">
                  <Counter value={s.value} />
                </p>
                <p className="mt-2 text-[14px] text-white/70">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="我們的原則"
              lead="四個簡單的原則，貫穿每一個項目。"
              align="center"
            />
          </Reveal>
          <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl border border-line bg-white p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-ocean">
                  <v.icon className="h-6 w-6" strokeWidth={2} aria-hidden />
                </span>
                <h3 className="mt-5 text-[17px] font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{v.desc}</p>
              </div>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <section className="bg-surface py-20 md:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-4xl">
              <Image
                src="/images/office-workspace.png"
                alt="BlueOcean.ai 香港辦公室的開放式工作空間"
                width={1024}
                height={683}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <SectionHeading
              title="植根香港，服務亞太"
              lead="我們理解香港企業的營運現實：WhatsApp 主導的客戶溝通、中英雙語的營運環境、精實的團隊規模。方案設計由第一日就貼地。"
            />
          </Reveal>
        </Container>
      </section>

      <CtaSection title="想認識我們多一點？" lead="約一節 45 分鐘的免費視像會議，聊聊你的業務與我們可以幫上忙的地方。" />
    </>
  );
}
