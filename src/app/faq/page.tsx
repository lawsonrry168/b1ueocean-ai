import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { FaqAccordion } from "@/components/faq-accordion";
import { faqs } from "@/lib/data/faq";

export const metadata: Metadata = {
  title: "常見問題",
  description:
    "關於 BlueOcean.ai 服務的常見問題：AI Discovery Call 內容、收費模式、數據安全、項目時長與培訓安排。",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHero
        eyebrow="FAQ"
        title="常見問題"
        lead="找不到你想問的？直接聯絡我們，或在 Discovery Call 上提出。"
      />
      <section className="py-20 md:py-24">
        <Container>
          <Reveal className="mx-auto max-w-3xl">
            <FaqAccordion items={faqs} />
          </Reveal>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
