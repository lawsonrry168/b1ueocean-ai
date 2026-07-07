import Link from "next/link";
import { Container, ButtonPrimary } from "@/components/ui";
import { Reveal } from "@/components/motion";

export function CtaSection({
  title = "準備好以 AI 推動業務增長？",
  lead = "45 分鐘免費視像會議，我們會為你評估最有回報潛力的 AI 應用場景。沒有任何收費或購買義務。",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy py-32 md:py-44">
      <div className="cta-wash absolute inset-0" aria-hidden />
      <Container className="relative">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.15] tracking-tight text-white">
            {title}
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/65">
            {lead}
          </p>
          <div className="mt-12">
            <ButtonPrimary
              href="/book"
              className="!bg-sky !px-10 !py-5 !text-[17px] !text-navy hover:!bg-white"
            >
              預約免費 AI Discovery Call
            </ButtonPrimary>
          </div>
          <p className="mt-6 text-[14px] text-white/50">
            未準備好對話？
            <Link
              href="/contact"
              className="ml-1 font-semibold text-white/80 underline-offset-4 transition-colors hover:text-sky hover:underline"
            >
              先以電郵聯絡我們
            </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
