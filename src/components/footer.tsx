import Link from "next/link";
import { Mail } from "lucide-react";
import { FacebookIcon, InstagramIcon, ThreadsIcon } from "@/components/social-icons";
import { Logo } from "@/components/logo";
import { Container } from "@/components/ui";
import { siteConfig } from "@/lib/site";
import { solutions } from "@/lib/data/solutions";
import { NewsletterForm } from "@/components/newsletter-form";

const quickLinks = [
  { label: "關於我們", href: "/about" },
  { label: "行業方案", href: "/industries" },
  { label: "成功案例", href: "/case-studies" },
  { label: "工作坊", href: "/workshop" },
  { label: "服務方案", href: "/pricing" },
  { label: "常見問題", href: "/faq" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-ink-soft">
              b1ueocean.ai - bo.ai 是企業 AI
              業務增長夥伴。我們相信科技應該服務業務目標，讓每一間企業都能以
              AI 驅動可持續增長。
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:border-ocean hover:text-ocean"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:border-ocean hover:text-ocean"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.threads}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Threads"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:border-ocean hover:text-ocean"
              >
                <ThreadsIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label="快速連結">
            <h3 className="text-[13px] font-bold uppercase tracking-wide text-ink">
              快速連結
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[14px] text-ink-soft transition-colors hover:text-ocean"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="解決方案">
            <h3 className="text-[13px] font-bold uppercase tracking-wide text-ink">
              解決方案
            </h3>
            <ul className="mt-4 space-y-2.5">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="text-[14px] text-ink-soft transition-colors hover:text-ocean"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/knowledge"
                  className="text-[14px] text-ink-soft transition-colors hover:text-ocean"
                >
                  知識中心
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-wide text-ink">
              聯絡我們
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] text-ink-soft">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-ocean">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <h3 className="text-[13px] font-bold uppercase tracking-wide text-ink">
                訂閱電子報
              </h3>
              <p className="mt-2 text-[13px] text-ink-soft">
                每月一封，實用的企業 AI 應用心得。
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-[13px] text-ink-soft md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} b1ueocean.ai - bo.ai. 版權所有。</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-ocean">
              私隱政策
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ocean">
              服務條款
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
