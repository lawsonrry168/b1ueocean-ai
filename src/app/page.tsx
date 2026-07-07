import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container, ButtonPrimary, ButtonSecondary } from "@/components/ui";
import { Reveal, Counter } from "@/components/motion";
import { ScrubText, ScaleReveal, HeroIntro } from "@/components/gsap-scroll";
import { Marquee } from "@/components/marquee";
import { IndustryAccordion } from "@/components/industry-accordion";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { CtaSection } from "@/components/cta-section";
import { solutions } from "@/lib/data/solutions";
import { caseStudies } from "@/lib/data/case-studies";
import { articles } from "@/lib/data/knowledge";

export const metadata: Metadata = {
  title: "b1ueocean.ai - bo.ai | 企業 AI 顧問與數碼轉型夥伴",
  description:
    "用 AI 驅動企業成長。b1ueocean.ai - bo.ai（BlueOcean）提供 AI 顧問、業務自動化、CRM 策略、數碼營銷與企業培訓，協助香港企業落實可量度的數碼轉型。",
  alternates: { canonical: "/" },
};

const clientLogos = [
  { initials: "HL", name: "恒隆物流集團" },
  { initials: "MT", name: "明德教育機構" },
  { initials: "WK", name: "永基工程顧問" },
  { initials: "CS", name: "誠信會計師行" },
  { initials: "RH", name: "潤和醫療集團" },
  { initials: "GF", name: "冠峰零售" },
];

const whyPoints = [
  {
    title: "業務優先，而非技術優先",
    desc: "每個方案由業務指標出發：收入、成本、時數。技術只是達成手段。",
  },
  {
    title: "供應商中立",
    desc: "我們不賣自家軟件，只按你的需求與預算挑選最合適的工具。",
  },
  {
    title: "陪跑到落地",
    desc: "不止交付報告。我們與你的團隊共同執行，直至方案真正被使用。",
  },
  {
    title: "能力留在企業",
    desc: "培訓、文件、知識轉移，確保你的團隊有能力長期自主營運。",
  },
];

const workflow = [
  "商機",
  "CRM",
  "AI 助手",
  "建議書",
  "自動化",
  "跟進",
  "儀表板",
  "業務增長",
];

const coreServices = [
  { name: "業務轉型策略", desc: "以 AI 重新設計營運模式與增長路徑", href: "/solutions/ai-consulting" },
  { name: "AI 能力導入", desc: "把合適的 AI 工具融入日常工作流程", href: "/solutions/ai-consulting" },
  { name: "營銷增長", desc: "以數據與內容驅動可持續獲客", href: "/solutions/digital-marketing" },
  { name: "自動化策略", desc: "消除重複人手流程，釋放團隊產能", href: "/solutions/automation" },
  { name: "企業培訓", desc: "讓團隊由聽過 AI 變成每日用 AI", href: "/solutions/training" },
];

export default function HomePage() {
  return (
    <>
      {/* ATTENTION: asymmetric hero, text offset left, imagery overlapping from bottom right */}
      <section className="hero-wash relative overflow-hidden">
        <Container className="relative pb-28 pt-16 md:pt-24 lg:min-h-[640px] lg:pb-40">
          <HeroIntro className="relative z-10 max-w-4xl">
            <h1 className="text-[clamp(2.75rem,5vw,4.5rem)] font-bold leading-[1.1] tracking-tight text-ink">
              用 AI 驅動企業成長，
              <br className="hidden md:block" />
              讓<span className="text-ocean">數碼轉型</span>更簡單
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">
              b1ueocean.ai - bo.ai 是企業的 AI 業務增長夥伴。由策略、自動化到團隊培訓，我們把
              AI 變成可量度的業務成果。
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonPrimary href="/book">預約免費 AI Discovery Call</ButtonPrimary>
              <ButtonSecondary href="/solutions">了解解決方案</ButtonSecondary>
            </div>
          </HeroIntro>

          <div className="relative mt-16 lg:absolute lg:-right-4 lg:top-1/2 lg:mt-0 lg:w-[470px] lg:-translate-y-1/2 xl:w-[500px]">
            <div className="overflow-hidden rounded-[2.5rem] shadow-[0_48px_96px_-40px_rgba(7,27,58,0.45)] lg:rotate-2">
              <Image
                src="/images/hero-executive.png"
                alt="兩位企業管理人員於香港辦公室檢視業務分析儀表板"
                width={1024}
                height={683}
                priority
                className="h-auto w-full object-cover contrast-[1.04]"
              />
            </div>
            <div className="absolute -bottom-10 -left-6 hidden w-[230px] overflow-hidden rounded-[2rem] border-4 border-white shadow-[0_32px_64px_-28px_rgba(7,27,58,0.4)] md:block lg:-left-16 lg:-rotate-3">
              <Image
                src="/images/dashboard-closeup.png"
                alt="業務分析儀表板特寫"
                width={520}
                height={347}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Infinite marquee: trusted organizations */}
      <section className="border-y border-line py-14">
        <p className="text-center text-[13px] font-semibold tracking-wide text-ink-soft">
          服務香港各行各業的企業與機構
        </p>
        <div className="mt-8">
          <Marquee>
            {clientLogos.map((c) => (
              <span
                key={c.name}
                className="mx-10 flex shrink-0 items-center gap-3"
              >
                <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden focusable="false">
                  <circle cx="18" cy="18" r="17" fill="none" stroke="#64748B" strokeWidth="1.5" />
                  <text
                    x="18"
                    y="23"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#64748B"
                    fontFamily="inherit"
                  >
                    {c.initials}
                  </text>
                </svg>
                <span className="whitespace-nowrap text-[15px] font-semibold text-ink-soft">
                  {c.name}
                </span>
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* INTEREST: scroll-scrubbed manifesto on business pain */}
      <section className="py-32 md:py-44">
        <Container>
          <div className="mx-auto max-w-4xl">
            <ScrubText
              className="text-3xl font-semibold leading-[1.6] tracking-tight text-ink md:text-[44px] md:leading-[1.55]"
              text="人手短缺、流程靠人手、查詢無人跟進、系統各自為政。問題不在你的團隊，而在營運方式。AI 與自動化，可以直接對症下藥。"
            />
            <Reveal delay={0.1} className="mt-12">
              <Link
                href="/solutions"
                className="group inline-flex items-center gap-1.5 text-[16px] font-semibold text-ocean"
              >
                看看我們怎樣解決
                <ArrowRight
                  className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden
                />
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Gapless bento: five solutions, five interlocking cells */}
      <section className="pb-32 md:pb-44">
        <Container>
          <Reveal>
            <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-ink md:text-5xl">
              一站式企業 AI 解決方案
            </h2>
          </Reveal>
          <div className="mt-16 grid auto-rows-[220px] grid-flow-dense grid-cols-1 gap-4 lg:grid-cols-6">
            {/* A: consulting, 4 cols x 2 rows */}
            <Reveal className="lg:col-span-4 lg:row-span-2">
              <Link
                href={`/solutions/${solutions[0].slug}`}
                className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-[2rem]"
              >
                <Image
                  src="/images/consulting-meeting.png"
                  alt={solutions[0].imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/35 to-transparent" />
                <div className="relative p-8 md:p-10">
                  <h3 className="text-3xl font-bold text-white">{solutions[0].name}</h3>
                  <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-white/75">
                    {solutions[0].summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-sky">
                    了解詳情
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>

            {/* B: automation, 2 cols, solid navy */}
            <Reveal delay={0.06} className="lg:col-span-2">
              <Link
                href={`/solutions/${solutions[1].slug}`}
                className="group flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[2rem] bg-navy p-8 transition-transform duration-500 ease-out hover:-translate-y-1"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-sky">
                  {(() => {
                    const Icon = solutions[1].icon;
                    return <Icon className="h-5.5 w-5.5" strokeWidth={2} aria-hidden />;
                  })()}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white">{solutions[1].name}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/60">
                    {solutions[1].summary}
                  </p>
                </div>
              </Link>
            </Reveal>

            {/* C: CRM, 2 cols, ocean gradient */}
            <Reveal delay={0.1} className="lg:col-span-2">
              <Link
                href={`/solutions/${solutions[2].slug}`}
                className="group flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-ocean to-navy-700 p-8 transition-transform duration-500 ease-out hover:-translate-y-1"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white">
                  {(() => {
                    const Icon = solutions[2].icon;
                    return <Icon className="h-5.5 w-5.5" strokeWidth={2} aria-hidden />;
                  })()}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white">{solutions[2].name}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/70">
                    {solutions[2].summary}
                  </p>
                </div>
              </Link>
            </Reveal>

            {/* D: marketing, 3 cols, image cell */}
            <Reveal delay={0.14} className="lg:col-span-3">
              <Link
                href={`/solutions/${solutions[3].slug}`}
                className="group relative flex h-full min-h-[240px] flex-col justify-end overflow-hidden rounded-[2rem]"
              >
                <Image
                  src="/images/sme-retail.png"
                  alt={solutions[3].imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
                <div className="relative p-8">
                  <h3 className="text-xl font-bold text-white">{solutions[3].name}</h3>
                  <p className="mt-1.5 max-w-sm text-[13.5px] leading-relaxed text-white/75">
                    {solutions[3].summary}
                  </p>
                </div>
              </Link>
            </Reveal>

            {/* E: training, 3 cols, image cell */}
            <Reveal delay={0.18} className="lg:col-span-3">
              <Link
                href={`/solutions/${solutions[4].slug}`}
                className="group relative flex h-full min-h-[240px] flex-col justify-end overflow-hidden rounded-[2rem]"
              >
                <Image
                  src="/images/training-workshop.png"
                  alt={solutions[4].imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
                <div className="relative p-8">
                  <h3 className="text-xl font-bold text-white">{solutions[4].name}</h3>
                  <p className="mt-1.5 max-w-sm text-[13.5px] leading-relaxed text-white/75">
                    {solutions[4].summary}
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Horizontal accordion: industries */}
      <section className="pb-32 md:pb-44">
        <Container>
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-ink md:text-5xl">
              深耕八大行業場景
            </h2>
            <p className="max-w-sm text-[15px] leading-relaxed text-ink-soft">
              不同行業有不同的流程與合規要求。我們以行業實戰經驗設計方案，不套用倒模。
            </p>
          </Reveal>
          <div className="mt-14">
            <IndustryAccordion />
          </div>
        </Container>
      </section>

      {/* DESIRE: sticky split, pinned narrative left, evidence scrolls right */}
      <section className="border-y border-line bg-surface py-32 md:py-44">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <h2 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">
                  為何選擇
                  <br />
                  b1ueocean.ai
                </h2>
                <p className="mt-6 max-w-sm text-lg leading-relaxed text-ink-soft">
                  我們不是軟件公司，也不是廣告代理。我們是與你並肩的業務增長夥伴。
                </p>
                <div className="mt-10">
                  <ButtonSecondary href="/about">認識我們的團隊</ButtonSecondary>
                </div>
              </div>
            </div>
            <div className="space-y-5 lg:col-span-7">
              {whyPoints.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.05}>
                  <div className="rounded-[2rem] border border-line bg-white p-9 transition-shadow duration-300 hover:shadow-[0_24px_56px_-32px_rgba(7,27,58,0.25)]">
                    <h3 className="text-2xl font-bold text-ink">{p.title}</h3>
                    <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-soft">
                      {p.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.1}>
                <div className="grid grid-cols-3 gap-5 rounded-[2rem] bg-navy p-9 text-white">
                  <div>
                    <p className="text-3xl font-bold md:text-4xl">
                      <Counter value="+42%" />
                    </p>
                    <p className="mt-1.5 text-[13px] text-white/60">客戶平均商機增長</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold md:text-4xl">
                      <Counter value="-80%" />
                    </p>
                    <p className="mt-1.5 text-[13px] text-white/60">重複人手工作</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold md:text-4xl">
                      <Counter value="94%" />
                    </p>
                    <p className="mt-1.5 text-[13px] text-white/60">客戶續約或轉介</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Core services: editorial index list */}
      <section className="py-32 md:py-44">
        <Container>
          <Reveal>
            <h2 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">
              五大核心服務
            </h2>
          </Reveal>
          <div className="mt-14 border-t border-line">
            {coreServices.map((svc, i) => (
              <Reveal key={svc.name} delay={i * 0.04}>
                <Link
                  href={svc.href}
                  className="group flex items-center justify-between gap-8 border-b border-line py-9 transition-all duration-500 ease-out hover:pl-5"
                >
                  <div className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:gap-8">
                    <h3 className="text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-ocean md:text-4xl">
                      {svc.name}
                    </h3>
                    <p className="text-[14.5px] text-ink-soft">{svc.desc}</p>
                  </div>
                  <ArrowUpRight
                    className="h-7 w-7 shrink-0 text-line transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ocean"
                    strokeWidth={1.8}
                    aria-hidden
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Workflow: dark band, one continuous flow */}
      <section className="relative overflow-hidden bg-navy py-32 md:py-40">
        <Image
          src="/images/ocean-wave.png"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-[0.12] mix-blend-screen"
          aria-hidden
        />
        <Container className="relative">
          <Reveal>
            <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-5xl">
              由查詢到成交，
              <br />
              一條環環相扣的增長流水線
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-14 flex flex-wrap items-center gap-y-5">
              {workflow.map((step, i) => (
                <span key={step} className="flex items-center">
                  <span
                    className={`rounded-full px-6 py-3.5 text-[15px] font-semibold ${
                      i === workflow.length - 1
                        ? "bg-sky text-navy"
                        : "border border-white/20 text-white"
                    }`}
                  >
                    {step}
                  </span>
                  {i < workflow.length - 1 && (
                    <ArrowRight className="mx-2.5 h-4 w-4 text-white/35" strokeWidth={2} aria-hidden />
                  )}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Case studies: editorial rows with scroll-scrubbed image scale */}
      <section className="py-32 md:py-44">
        <Container>
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-ink md:text-5xl">
              實際業務成果，
              <br />
              而非概念驗證
            </h2>
            <ButtonSecondary href="/case-studies">查看全部案例</ButtonSecondary>
          </Reveal>
          <div className="mt-20 space-y-24 md:space-y-32">
            {caseStudies.slice(0, 2).map((cs, i) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className={`group grid items-center gap-10 lg:grid-cols-12 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <ScaleReveal className="lg:col-span-7">
                  <div className="overflow-hidden rounded-[2.5rem]">
                    <Image
                      src={cs.image}
                      alt={cs.imageAlt}
                      width={1024}
                      height={640}
                      className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </ScaleReveal>
                <div className="lg:col-span-5">
                  <p className="text-[13.5px] font-semibold text-ocean">
                    {cs.industry}・{cs.client}
                  </p>
                  <h3 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-ocean md:text-3xl">
                    {cs.title}
                  </h3>
                  <div className="mt-9 flex gap-12 border-t border-line pt-8">
                    {cs.results.slice(0, 2).map((r) => (
                      <div key={r.label}>
                        <p className="text-3xl font-bold text-navy md:text-4xl">
                          <Counter value={r.value} />
                        </p>
                        <p className="mt-1.5 max-w-[150px] text-[13px] text-ink-soft">
                          {r.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonial carousel */}
      <section className="border-y border-line bg-surface py-32 md:py-44">
        <Container>
          <Reveal>
            <h2 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">
              客戶的話
            </h2>
          </Reveal>
          <div className="mt-16">
            <TestimonialCarousel />
          </div>
        </Container>
      </section>

      {/* Knowledge: editorial index */}
      <section className="py-32 md:py-44">
        <Container>
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">
              知識中心
            </h2>
            <ButtonSecondary href="/knowledge">瀏覽全部文章</ButtonSecondary>
          </Reveal>
          <div className="mt-14 border-t border-line">
            {articles.slice(0, 4).map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.04}>
                <Link
                  href={`/knowledge/${a.slug}`}
                  className="group grid items-center gap-2 border-b border-line py-8 transition-all duration-500 ease-out hover:pl-5 md:grid-cols-[130px_120px_1fr_44px] md:gap-8"
                >
                  <span className="text-[13.5px] text-ink-soft">{a.date}</span>
                  <span className="text-[13.5px] font-semibold text-ocean">
                    {a.category}
                  </span>
                  <h3 className="text-lg font-bold leading-snug text-ink transition-colors group-hover:text-ocean md:text-xl">
                    {a.title}
                  </h3>
                  <ArrowUpRight
                    className="hidden h-6 w-6 text-line transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ocean md:block"
                    strokeWidth={1.8}
                    aria-hidden
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ACTION */}
      <CtaSection />
    </>
  );
}
