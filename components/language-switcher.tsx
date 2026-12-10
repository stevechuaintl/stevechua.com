"use client";

import { useState } from "react";

type Locale = { code: string; label: string };

export function LanguageSwitcher({
  enabled,
  locales,
  note,
}: {
  enabled: boolean;
  locales: Locale[];
  note: string;
}) {
  const [value, setValue] = useState("en");
  if (!enabled || locales.length === 0) return null;

  function onChange(code: string) {
    setValue(code);
    if (code === "en" || typeof window === "undefined") return;
    const page = window.location.href.split("#")[0];
    const url = `https://translate.google.com/translate?sl=en&tl=${encodeURIComponent(code)}&u=${encodeURIComponent(page)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="mt-8 max-w-sm">
      <label className="grid gap-2">
        <span className="font-sans text-xs tracking-[0.18em] text-gold uppercase">Language</span>
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="border border-white/20 bg-transparent px-3 py-2 text-sm text-cream"
        >
          {locales.map((locale) => (
            <option key={locale.code} value={locale.code} className="text-ink">
              {locale.label}
            </option>
          ))}
        </select>
      </label>
      <p className="mt-3 text-sm leading-relaxed text-cream/65">{note}</p>
    </div>
  );
}
