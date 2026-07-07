import Link from "next/link";
import { Container, ButtonPrimary, ButtonSecondary } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden py-24">
      <div className="hero-wash pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative text-center">
        <p className="flex items-center justify-center gap-3 text-[13px] font-bold uppercase tracking-[0.18em] text-ocean">
          <span className="h-px w-8 bg-ocean" aria-hidden />
          404
          <span className="h-px w-8 bg-ocean" aria-hidden />
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
          找不到這個頁面
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
          頁面可能已移動或不存在。試試從首頁重新出發，或直接看看我們的解決方案。
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <ButtonPrimary href="/">返回首頁</ButtonPrimary>
          <ButtonSecondary href="/solutions">瀏覽解決方案</ButtonSecondary>
        </div>
        <p className="mt-10 text-[14px] text-ink-soft">
          需要協助？
          <Link href="/contact" className="ml-1 font-semibold text-ocean hover:underline">
            聯絡我們
          </Link>
        </p>
      </Container>
    </section>
  );
}
