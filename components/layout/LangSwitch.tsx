"use client";

import { useI18n } from "@/components/LanguageProvider";
import { LANGS, type Lang } from "@/data/translations";

const LABELS: Record<Lang, { short: string; full: string }> = {
  kk: { short: "KZ", full: "Қазақша" },
  ru: { short: "RU", full: "Русский" },
};

export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.header.langLabel}
      className={`relative flex h-10 items-center rounded-full bg-lilac p-1 ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-1 h-8 w-[2.6rem] rounded-full bg-white shadow-[0_3px_8px_-3px_rgba(57,38,83,.5)] transition-transform duration-300 ${
          lang === "ru" ? "translate-x-[2.6rem]" : "translate-x-0"
        }`}
      />
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={LABELS[l].full}
          className={`relative z-10 h-8 w-[2.6rem] rounded-full text-[0.85rem] font-black tracking-wide transition-colors ${
            lang === l ? "text-violet" : "text-ink-soft hover:text-violet"
          }`}
        >
          {LABELS[l].short}
        </button>
      ))}
    </div>
  );
}
