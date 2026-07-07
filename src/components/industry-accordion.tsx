"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industries } from "@/lib/data/industries";

export function IndustryAccordion() {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Desktop: horizontal expanding slices */}
      <div className="hidden h-[480px] gap-2.5 lg:flex">
        {industries.map((ind, i) => {
          const isActive = active === i;
          return (
            <div
              key={ind.slug}
              onMouseEnter={() => setActive(i)}
              className={`relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-6 transition-[flex-grow,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive
                  ? "grow-[3.4] bg-navy text-white"
                  : "grow bg-surface text-ink hover:bg-line/60"
              }`}
              style={{ flexBasis: 0 }}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-expanded={isActive}
                className="flex min-h-0 flex-1 flex-col items-start justify-between text-left"
              >
                <ind.icon
                  className={`h-7 w-7 shrink-0 transition-colors ${
                    isActive ? "text-sky" : "text-navy"
                  }`}
                  strokeWidth={1.8}
                  aria-hidden
                />
                <span className="min-w-0">
                  {isActive ? (
                    <span className="block w-[clamp(190px,19vw,300px)]">
                      <span className="block text-2xl font-bold text-white">
                        {ind.name}
                      </span>
                      <span className="mt-3 block text-[13.5px] leading-relaxed text-white/60">
                        {ind.pain}
                      </span>
                      <span className="mt-3 block text-[13.5px] leading-relaxed text-sky">
                        {ind.play}
                      </span>
                    </span>
                  ) : (
                    <span
                      className="whitespace-nowrap text-[15px] font-bold tracking-wide"
                      style={{ writingMode: "vertical-rl" }}
                    >
                      {ind.name}
                    </span>
                  )}
                </span>
              </button>
              {isActive && (
                <Link
                  href={`/industries#${ind.slug}`}
                  className="mt-5 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13.5px] font-semibold text-white transition-colors hover:text-sky"
                >
                  了解{ind.name}方案
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile: tappable stacked list */}
      <div className="space-y-2.5 lg:hidden">
        {industries.map((ind, i) => {
          const isActive = active === i;
          return (
            <div
              key={ind.slug}
              className={`rounded-3xl p-6 transition-colors duration-300 ${
                isActive ? "bg-navy text-white" : "bg-surface text-ink"
              }`}
            >
              <button
                type="button"
                onClick={() => setActive(isActive ? -1 : i)}
                aria-expanded={isActive}
                className="flex w-full items-center gap-3.5 text-left"
              >
                <ind.icon
                  className={`h-6 w-6 ${isActive ? "text-sky" : "text-navy"}`}
                  strokeWidth={1.8}
                  aria-hidden
                />
                <span className="text-[16px] font-bold">{ind.name}</span>
              </button>
              {isActive && (
                <div className="mt-4 space-y-2.5">
                  <p className="text-[13.5px] leading-relaxed text-white/60">
                    {ind.pain}
                  </p>
                  <p className="text-[13.5px] leading-relaxed text-sky">
                    {ind.play}
                  </p>
                  <Link
                    href={`/industries#${ind.slug}`}
                    className="inline-flex items-center gap-1.5 pt-1 text-[13.5px] font-semibold text-white"
                  >
                    了解{ind.name}方案
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8">
        <Link
          href="/industries"
          className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink transition-colors hover:text-ocean"
        >
          查看完整行業方案
          <ArrowUpRight
            className="h-4.5 w-4.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={2}
            aria-hidden
          />
        </Link>
      </div>
    </>
  );
}
