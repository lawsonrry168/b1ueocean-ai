import type { Metadata } from "next";
import { CalendarCheck, ClipboardList, MessageSquareText } from "lucide-react";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "預約免費 AI Discovery Call",
  description:
    "預約 45 分鐘免費 AI Discovery Call。BlueOcean.ai 顧問會了解你的業務流程，評估最有回報潛力的 AI 應用場景，並給出清晰的下一步建議。",
  alternates: { canonical: "/book" },
};

const steps = [
  {
    icon: ClipboardList,
    title: "填寫表單",
    desc: "留下基本資料與你想解決的問題，需時約兩分鐘。",
  },
  {
    icon: CalendarCheck,
    title: "確認時間",
    desc: "我們會於一個工作天內電郵你，確認視像會議時間。",
  },
  {
    icon: MessageSquareText,
    title: "45 分鐘對話",
    desc: "顧問會針對你的流程給出具體建議與清晰的下一步。",
  },
];

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a Call"
        title="預約免費 AI Discovery Call"
        lead="45 分鐘視像會議，我們會了解你的業務流程與痛點，初步評估最有回報潛力的 AI 應用場景。完全免費，沒有購買義務。"
      />
      <section className="py-20 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <h2 className="text-2xl font-bold text-ink">流程很簡單</h2>
            <ol className="mt-8 space-y-7">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface text-ocean">
                    <s.icon className="h-6 w-6" strokeWidth={2} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-bold text-ink">
                      {i + 1}. {s.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 rounded-3xl bg-navy p-7 text-white">
              <p className="text-[15px] font-bold">會議結束時你會得到：</p>
              <ul className="mt-3 space-y-2 text-[14px] text-white/80">
                <li>・最值得先做的 1 至 2 個 AI 應用方向</li>
                <li>・粗略的投資與回報估算</li>
                <li>・清晰的下一步（即使不與我們合作也適用）</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm
              intent="booking"
              submitLabel="提交預約申請"
              successTitle="預約申請已送出"
              successBody="多謝你的申請。我們會於一個工作天內電郵你，確認 Discovery Call 的時間。"
              fields={[
                { id: "name", label: "姓名", type: "text", required: true },
                { id: "role", label: "職位", type: "text", required: true },
                { id: "company", label: "公司或機構名稱", type: "text", required: true },
                { id: "email", label: "工作電郵", type: "email", required: true },
                { id: "phone", label: "聯絡電話", type: "tel", required: true },
                {
                  id: "size",
                  label: "團隊規模",
                  type: "select",
                  required: true,
                  options: ["1 至 10 人", "11 至 50 人", "51 至 200 人", "200 人以上"],
                },
                {
                  id: "challenge",
                  label: "你最想解決的問題",
                  type: "textarea",
                  required: true,
                  helper: "例如：查詢跟進混亂、報價流程太慢、想為團隊安排 AI 培訓。",
                },
              ]}
            />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
