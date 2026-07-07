import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "私隱政策",
  description: "BlueOcean.ai 私隱政策：我們如何收集、使用及保護你的個人資料。",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    heading: "1. 我們收集的資料",
    body: "當你透過本網站的表單聯絡我們或預約 Discovery Call 時，我們會收集你提供的姓名、職位、公司名稱、電郵地址、電話號碼及查詢內容。我們亦會透過分析工具收集匿名的網站使用數據（例如瀏覽頁面與停留時間），以改善網站體驗。",
  },
  {
    heading: "2. 資料的用途",
    body: "你的個人資料只會用於：回覆你的查詢、安排會議、提供你所要求的服務或資訊（例如公司簡介或電子報），以及在你同意下發送與服務相關的通訊。我們不會將你的資料出售或出租給任何第三方。",
  },
  {
    heading: "3. 資料保存與安全",
    body: "我們採取合理的技術及行政措施保護你的個人資料，防止未經授權的存取、披露或遺失。資料只會保存至達成收集目的所需的期間，其後會被安全刪除。",
  },
  {
    heading: "4. Cookies 與分析工具",
    body: "本網站使用 Cookies 及第三方分析工具（例如 Google Analytics 及 Microsoft Clarity）收集匿名使用數據。你可以透過瀏覽器設定停用 Cookies，惟部分功能可能因此受影響。",
  },
  {
    heading: "5. 你的權利",
    body: "根據香港《個人資料（私隱）條例》，你有權查閱及更正我們持有的你的個人資料，亦可隨時要求我們停止使用你的資料作直接促銷用途。如欲行使上述權利，請電郵至 info@b1ueoceanai.biz。",
  },
  {
    heading: "6. 政策更新",
    body: "我們可能不時修訂本政策。任何重大變更會在本頁面公佈，並更新頁底的生效日期。",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="私隱政策" lead="生效日期：2026 年 1 月 1 日" />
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
