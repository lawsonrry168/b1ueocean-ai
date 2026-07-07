"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("done");
  }

  if (status === "done") {
    return (
      <p className="mt-3 flex items-center gap-2 text-[14px] font-medium text-ocean">
        <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />
        已訂閱，多謝支持。
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        電郵地址
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="你的電郵地址"
          className="w-full rounded-full border border-line bg-white px-4 py-2.5 text-[14px] text-ink placeholder:text-ink-soft/70 focus:border-ocean focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-navy px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-navy-700"
        >
          訂閱
        </button>
      </div>
      {status === "error" && (
        <p className="mt-2 text-[13px] text-red-600" role="alert">
          請輸入有效的電郵地址。
        </p>
      )}
    </form>
  );
}
