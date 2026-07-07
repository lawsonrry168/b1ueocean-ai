"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarCheck } from "lucide-react";

export function FloatingCta() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const sentinel = document.createElement("div");
    sentinel.style.cssText =
      "position:absolute;top:900px;height:1px;width:1px;pointer-events:none;";
    document.body.appendChild(sentinel);
    const observer = new IntersectionObserver(
      ([entry]) =>
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, []);

  if (pathname === "/book" || pathname === "/contact") return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-40"
        >
          <Link
            href="/book"
            className="flex items-center gap-2.5 rounded-full bg-ocean px-5 py-3.5 text-[14px] font-semibold text-white shadow-[0_12px_32px_-8px_rgba(19,139,255,0.5)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <CalendarCheck className="h-4.5 w-4.5" strokeWidth={2} aria-hidden />
            預約免費 AI Discovery Call
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
