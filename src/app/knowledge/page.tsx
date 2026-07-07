import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import { RevealStagger } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { articles, categories } from "@/lib/data/knowledge";

export const metadata: Metadata = {
  title: "知識中心：企業 AI、自動化與增長心得",
  description:
    "BlueOcean.ai 知識中心：關於人工智能、商業策略、CRM、自動化、數碼營銷與數碼轉型的實用文章，專為企業決策者而寫。",
  alternates: { canonical: "/knowledge" },
};

export default function KnowledgePage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge"
        title="知識中心"
        lead="專為企業決策者而寫的實用內容。沒有技術術語轟炸，只有可以直接應用的思路與方法。"
      >
        <div className="mt-7 flex flex-wrap gap-2.5">
          {categories.map((c) => (
            <span
              key={c}
              className="rounded-full border border-line bg-white px-4 py-1.5 text-[13px] font-medium text-ink-soft"
            >
              {c}
            </span>
          ))}
        </div>
      </PageHero>
      <section className="py-20 md:py-24">
        <Container>
          <RevealStagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <Link
                key={a.slug}
                href={`/knowledge/${a.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ocean hover:shadow-[0_16px_40px_-20px_rgba(7,27,58,0.18)]"
              >
                <span className="text-[13px] font-semibold text-ocean">{a.category}</span>
                <h2 className="mt-3 text-[18px] font-bold leading-snug text-ink group-hover:text-ocean">
                  {a.title}
                </h2>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-ink-soft">
                  {a.excerpt}
                </p>
                <p className="mt-5 text-[13px] text-ink-soft">
                  {a.date}・閱讀約 {a.readMinutes} 分鐘
                </p>
              </Link>
            ))}
          </RevealStagger>
        </Container>
      </section>
      <CtaSection
        title="想把這些方法應用到你的企業？"
        lead="閱讀是起點，落地才是目的。約一節免費 Discovery Call，我們幫你把想法變成計劃。"
      />
    </>
  );
}
