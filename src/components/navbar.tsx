"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { navLinks, siteConfig } from "@/lib/site";
import { solutions } from "@/lib/data/solutions";

export function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleCloseMega = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        跳至主要內容
      </a>
      <div className="relative mx-auto max-w-[1200px]">
        <nav
          className="flex h-16 items-center justify-between rounded-full border border-white/60 bg-white/80 px-5 shadow-[0_12px_40px_-16px_rgba(7,27,58,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl lg:px-7"
          aria-label="主導覽"
        >
          <Link href="/" aria-label="b1ueocean.ai 首頁">
            <Logo className="h-7" />
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) =>
              link.mega ? (
                <div
                  key={link.href}
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                >
                  <button
                    type="button"
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors ${
                      pathname.startsWith("/solutions")
                        ? "text-ocean"
                        : "text-ink hover:text-ocean"
                    }`}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    onClick={() => setMegaOpen((v) => !v)}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                      strokeWidth={2}
                      aria-hidden
                    />
                  </button>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors ${
                    pathname.startsWith(link.href)
                      ? "text-ocean"
                      : "text-ink hover:text-ocean"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/contact"
              className="rounded-full px-3 py-2 text-[13.5px] font-medium text-ink transition-colors hover:text-ocean"
            >
              聯絡我們
            </Link>
            <Link
              href={siteConfig.cta.primary.href}
              className="rounded-full bg-navy px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all hover:bg-navy-700 active:scale-[0.98]"
            >
              預約免費 AI Discovery Call
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "關閉選單" : "開啟選單"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -6, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.99 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-[76px] hidden rounded-[2rem] border border-white/60 bg-white/95 p-4 shadow-[0_32px_64px_-24px_rgba(7,27,58,0.3)] backdrop-blur-xl lg:block"
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <div className="grid grid-cols-3 gap-2">
                {solutions.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/solutions/${s.slug}`}
                    className="group flex items-start gap-4 rounded-3xl p-4 transition-colors hover:bg-surface"
                  >
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-ocean transition-colors group-hover:bg-white">
                      <s.icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[15px] font-semibold text-ink group-hover:text-ocean">
                        {s.name}
                      </span>
                      <span className="mt-1 block text-[13px] leading-relaxed text-ink-soft">
                        {s.summary}
                      </span>
                    </span>
                  </Link>
                ))}
                <Link
                  href="/solutions"
                  className="group flex items-center justify-center rounded-3xl border border-dashed border-line p-4 text-[14px] font-semibold text-ink-soft transition-colors hover:border-ocean hover:text-ocean"
                >
                  查看全部解決方案
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-x-0 top-[76px] rounded-[2rem] border border-white/60 bg-white/95 p-4 shadow-[0_32px_64px_-24px_rgba(7,27,58,0.3)] backdrop-blur-xl lg:hidden"
            >
              <div className="space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-ink hover:bg-surface"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-ink hover:bg-surface"
                >
                  聯絡我們
                </Link>
                <Link
                  href={siteConfig.cta.primary.href}
                  className="mt-2 block rounded-full bg-navy px-5 py-3.5 text-center text-[15px] font-semibold text-white"
                >
                  預約免費 AI Discovery Call
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
