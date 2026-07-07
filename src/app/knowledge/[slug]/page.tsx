import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { CtaSection } from "@/components/cta-section";
import { articles, getArticle } from "@/lib/data/knowledge";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/knowledge/${article.slug}` },
    openGraph: { type: "article", publishedTime: article.date },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": "Organization", name: "b1ueocean.ai - bo.ai" },
    publisher: { "@type": "Organization", name: "b1ueocean.ai - bo.ai" },
  };

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="hero-wash pointer-events-none absolute inset-0" aria-hidden />
        <Container className="relative py-16 md:py-24">
          <nav aria-label="breadcrumb" className="flex items-center gap-1.5 text-[13px] text-ink-soft">
            <Link href="/" className="hover:text-ocean">首頁</Link>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            <Link href="/knowledge" className="hover:text-ocean">知識中心</Link>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
            <span className="text-ink">{article.category}</span>
          </nav>
          <Reveal className="mt-8 max-w-3xl">
            <p className="text-[14px] font-semibold text-ocean">{article.category}</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-4xl">
              {article.title}
            </h1>
            <p className="mt-5 text-[14px] text-ink-soft">
              {article.date}・閱讀約 {article.readMinutes} 分鐘
            </p>
          </Reveal>
        </Container>
      </section>

      <article className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-[720px] space-y-7">
            {article.body.map((para, i) => (
              <p key={i} className="text-[17px] leading-[1.9] text-ink">
                {para}
              </p>
            ))}
          </div>
        </Container>
      </article>

      <section className="border-t border-line bg-surface py-16 md:py-20">
        <Container>
          <h2 className="text-2xl font-bold text-ink">延伸閱讀</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((a) => (
              <Link
                key={a.slug}
                href={`/knowledge/${a.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ocean"
              >
                <span className="text-[13px] font-semibold text-ocean">{a.category}</span>
                <h3 className="mt-2.5 flex-1 text-[16px] font-bold leading-snug text-ink group-hover:text-ocean">
                  {a.title}
                </h3>
                <p className="mt-4 text-[13px] text-ink-soft">閱讀約 {a.readMinutes} 分鐘</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
