"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/lib/data/testimonials";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.4fr]">
      <div className="relative mx-auto h-[320px] w-[260px] md:h-[380px] md:w-[300px]">
        {testimonials.map((item, i) => {
          const offset = (i - index + testimonials.length) % testimonials.length;
          return (
            <div
              key={item.author}
              className="absolute inset-0 overflow-hidden rounded-[2.5rem] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translateX(${offset * 22}px) rotate(${offset * 3.5}deg) scale(${1 - offset * 0.06})`,
                zIndex: testimonials.length - offset,
                opacity: offset > 1 ? 0.35 : 1,
              }}
              aria-hidden={i !== index}
            >
              <Image
                src={item.image}
                alt={i === index ? (item.imageAlt ?? `${item.author}的照片`) : ""}
                fill
                sizes="300px"
                className="object-cover"
              />
            </div>
          );
        })}
      </div>

      <div>
        <blockquote
          key={t.author}
          className="text-2xl font-medium leading-relaxed text-ink md:text-[32px] md:leading-[1.5]"
        >
          「{t.text}」
        </blockquote>
        <p className="mt-8 text-[15px] font-bold text-ink">{t.author}</p>
        <p className="mt-1 text-[14px] text-ink-soft">
          {t.role}・{t.company}
        </p>
        <div className="mt-10 flex gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="上一則客戶評價"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ocean hover:text-ocean active:scale-95"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} aria-hidden />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="下一則客戶評價"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-navy-700 active:scale-95"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
