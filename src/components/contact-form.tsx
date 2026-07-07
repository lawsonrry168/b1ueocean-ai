"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

type Field = {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  helper?: string;
};

const inputClass =
  "w-full rounded-2xl border border-line bg-white px-5 py-3.5 text-[15px] text-ink placeholder:text-ink-soft/60 focus:border-ocean focus:outline-none focus:ring-2 focus:ring-ocean/20";

export function ContactForm({
  intent,
  fields,
  submitLabel,
  successTitle,
  successBody,
}: {
  intent: "contact" | "booking";
  fields: Field[];
  submitLabel: string;
  successTitle: string;
  successBody: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.id] ?? "").trim();
      if (f.required && !v) next[f.id] = "此欄位必須填寫";
      else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        next[f.id] = "請輸入有效的電郵地址";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-4xl border border-line bg-white p-10 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-ocean" strokeWidth={1.5} aria-hidden />
        <h2 className="mt-5 text-2xl font-bold text-ink">{successTitle}</h2>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft">
          {successBody}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-4xl border border-line bg-white p-8 md:p-10"
      aria-label={intent === "booking" ? "預約表單" : "聯絡表單"}
    >
      {fields.map((f) => (
        <div key={f.id} className="flex flex-col gap-2">
          <label htmlFor={`${intent}-${f.id}`} className="text-[14px] font-bold text-ink">
            {f.label}
            {f.required && <span className="ml-1 text-ocean">*</span>}
          </label>
          {f.helper && <p className="text-[13px] text-ink-soft">{f.helper}</p>}
          {f.type === "select" ? (
            <select
              id={`${intent}-${f.id}`}
              value={values[f.id] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
              className={inputClass}
              aria-invalid={!!errors[f.id]}
            >
              <option value="">請選擇</option>
              {f.options?.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : f.type === "textarea" ? (
            <textarea
              id={`${intent}-${f.id}`}
              rows={5}
              value={values[f.id] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
              className={inputClass}
              aria-invalid={!!errors[f.id]}
            />
          ) : (
            <input
              id={`${intent}-${f.id}`}
              type={f.type}
              value={values[f.id] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
              className={inputClass}
              aria-invalid={!!errors[f.id]}
            />
          )}
          {errors[f.id] && (
            <p className="text-[13px] font-medium text-red-600" role="alert">
              {errors[f.id]}
            </p>
          )}
        </div>
      ))}
      <button
        type="submit"
        className="w-full rounded-full bg-navy px-8 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-navy-700 active:scale-[0.99]"
      >
        {submitLabel}
      </button>
      <p className="text-center text-[13px] text-ink-soft">
        提交即表示你同意我們的私隱政策。我們絕不會將你的資料轉售或濫發訊息。
      </p>
    </form>
  );
}
