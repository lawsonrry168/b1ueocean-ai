import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "服務條款",
  description: "BlueOcean.ai 網站服務條款：使用本網站及我們服務的條款及細則。",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    heading: "1. 條款的接受",
    body: "歡迎瀏覽 BlueOcean.ai 網站。使用本網站即表示你同意受本服務條款約束。如你不同意任何條款，請停止使用本網站。",
  },
  {
    heading: "2. 網站內容",
    body: "本網站所有內容（包括文章、案例數據與圖像）僅供一般參考，不構成專業意見。實際服務範圍、交付內容及承諾以雙方簽署的服務協議為準。",
  },
  {
    heading: "3. 知識產權",
    body: "本網站的所有內容，包括文字、圖像、標誌及設計，均屬 BlueOcean.ai Limited 或其授權方所有。未經書面同意，不得複製、轉載或用於商業用途。",
  },
  {
    heading: "4. 免責聲明",
    body: "我們致力確保網站內容準確，但不保證內容毫無錯漏或不受中斷。在法律容許的最大範圍內，我們不就使用本網站引致的任何損失承擔責任。",
  },
  {
    heading: "5. 第三方連結",
    body: "本網站可能包含第三方網站連結。該等網站的內容與私隱做法由其營運者負責，我們概不承擔相關責任。",
  },
  {
    heading: "6. 適用法律",
    body: "本條款受香港特別行政區法律管轄。任何爭議均以香港法院為專屬管轄法院。",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="服務條款" lead="最後更新：2026 年 1 月 1 日" />
      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-[720px] space-y-10">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="text-xl font-bold text-ink">{s.heading}</h2>
                <p className="mt-3 text-[15.5px] leading-[1.9] text-ink-soft">{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
