import type { Metadata } from "next";
import { Mail, Download } from "lucide-react";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { FacebookIcon } from "@/components/social-icons";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "聯絡我們",
  description:
    "聯絡 BlueOcean.ai 團隊：查詢企業 AI 顧問、自動化、CRM 與培訓服務，或索取公司簡介。我們會於一個工作天內回覆。",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="聯絡我們"
        lead="無論是具體項目查詢，還是想先了解 AI 可以幫到什麼，都歡迎留言。我們會於一個工作天內回覆。"
      />
      <section className="py-20 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <h2 className="text-2xl font-bold text-ink">直接聯絡</h2>
            <ul className="mt-8 space-y-6">
              <li className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface text-ocean">
                  <Mail className="h-5 w-5" strokeWidth={2} aria-hidden />
                </span>
                <div>
                  <p className="text-[14px] font-bold text-ink">電郵</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-0.5 block text-[15px] text-ink-soft hover:text-ocean"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface text-ocean">
                  <FacebookIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[14px] font-bold text-ink">社交媒體</p>
                  <div className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-ink-soft">
                    <a
                      href={siteConfig.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-ocean"
                    >
                      Facebook
                    </a>
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-ocean"
                    >
                      Instagram
                    </a>
                    <a
                      href={siteConfig.social.threads}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-ocean"
                    >
                      Threads
                    </a>
                  </div>
                </div>
              </li>
            </ul>
            <div className="mt-10 rounded-3xl border border-line bg-surface p-7">
              <div className="flex items-center gap-3">
                <Download className="h-5 w-5 text-ocean" strokeWidth={2} aria-hidden />
                <h3 className="text-[16px] font-bold text-ink">下載公司簡介</h3>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
                在下方表單選擇「索取公司簡介」，我們會把 PDF 版本傳送到你的電郵。
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm
              intent="contact"
              submitLabel="送出查詢"
              successTitle="已收到你的查詢"
              successBody="多謝聯絡。我們的顧問會於一個工作天內以電郵或電話回覆你。"
              fields={[
                { id: "name", label: "姓名", type: "text", required: true },
                { id: "company", label: "公司或機構名稱", type: "text", required: true },
                { id: "email", label: "工作電郵", type: "email", required: true },
                { id: "phone", label: "聯絡電話", type: "tel" },
                {
                  id: "topic",
                  label: "查詢類別",
                  type: "select",
                  required: true,
                  options: [
                    "AI 顧問服務",
                    "業務自動化",
                    "CRM 策略",
                    "數碼營銷",
                    "企業培訓／工作坊",
                    "索取公司簡介",
                    "其他",
                  ],
                },
                {
                  id: "message",
                  label: "你的訊息",
                  type: "textarea",
                  required: true,
                  helper: "簡單描述你的業務情況或想解決的問題。",
                },
              ]}
            />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
