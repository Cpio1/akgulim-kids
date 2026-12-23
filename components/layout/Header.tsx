"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import { NAV_IDS, type SectionId } from "@/data/translations";
import { site } from "@/data/site";
import { Daisy, LogoMark } from "@/components/ui/Daisy";
import { Deco } from "@/components/ui/Deco";
import { LangSwitch } from "./LangSwitch";

const NAV_ICONS: Record<SectionId, string> = {
  about: "house-with-garden",
  groups: "balloon",
  nutrition: "red-apple",
  clubs: "ballet-shoes",
  parents: "pink-heart",
  gallery: "camera-with-flash",
  documents: "open-file-folder",
  contacts: "telephone-receiver",
};

function useActiveSection() {
  const [active, setActive] = useState<SectionId | "home">("home");
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
      const probe = headerH + window.innerHeight * 0.35;
      let current: SectionId | "home" = "home";
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      // В самом низу страницы подсвечиваем последний раздел
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contacts";
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return active;
}

export function Header() {
  const { t } = useI18n();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  /** Переход из мобильного меню: сначала закрываем меню и снимаем блокировку прокрутки, затем прокручиваем */
  const navigate = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", `#${id}`);
      })
    );
  }, []);

  // Блокировка прокрутки фона и закрытие по Escape
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50" style={{ height: "var(--header-h)" }}>
      <div className="mx-auto flex h-full max-w-[1560px] items-start px-2 pt-1.5 sm:px-4 xl:px-6 xl:pt-2">
        <div className="relative flex h-[52px] w-full items-center gap-2 rounded-full border border-white/70 bg-white/88 pl-1.5 pr-1.5 shadow-[0_10px_30px_-14px_rgba(57,38,83,.45)] backdrop-blur-md xl:h-[60px] xl:gap-3 xl:pl-2 xl:pr-2">
          {/* Логотип → главная секция */}
          <a
            href="#home"
            onClick={close}
            aria-label={t.header.homeAria}
            className="group flex min-w-0 shrink-0 items-center gap-2 rounded-full pr-2"
          >
            <LogoMark size={44} className="transition-transform duration-500 group-hover:rotate-45" />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="title-display truncate text-[1.12rem] text-violet xl:text-[1.22rem]">
                {t.brand.name}
              </span>
              <span className="mt-0.5 truncate text-[0.7rem] font-bold text-ink-soft xl:text-[0.74rem]">
                {t.brand.tagline}
              </span>
            </span>
          </a>

          {/* Десктопная навигация */}
          <nav aria-label={t.header.navLabel} className="mx-auto hidden xl:block">
            <ul className="flex items-center gap-0.5 2xl:gap-1">
              {NAV_IDS.map((id) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative inline-flex h-10 items-center rounded-full px-3 text-[0.92rem] font-extrabold transition-colors 2xl:px-4 2xl:text-[0.98rem] ${
                        isActive
                          ? "bg-violet text-white shadow-[0_6px_14px_-8px_rgba(95,59,181,.9)]"
                          : "text-ink hover:bg-lilac hover:text-violet"
                      }`}
                    >
                      {isActive && (
                        <Daisy size={16} className="-ml-1 mr-1 shrink-0" stroke="#c9b2f7" />
                      )}
                      {t.nav[id]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 xl:ml-0 xl:gap-2">
            <LangSwitch />
            <a
              href={site.contacts.phoneHref}
              className="btn btn-sun hidden !min-h-10 !px-4 !py-2 text-[0.92rem] 2xl:inline-flex"
            >
              <Phone size={17} aria-hidden="true" />
              {t.header.contact}
            </a>
            <a
              href={site.contacts.phoneHref}
              aria-label={t.header.contact}
              className="hidden h-10 w-10 place-items-center rounded-full bg-sun text-ink shadow-[0_4px_0_#e9b81f] transition-transform hover:-translate-y-0.5 xl:grid 2xl:hidden"
            >
              <Phone size={18} aria-hidden="true" />
            </a>
            {/* Кнопка мобильного меню */}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.header.menuClose : t.header.menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full bg-violet text-white shadow-[0_4px_0_#5f3bb5] transition-transform active:scale-95 xl:hidden"
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Мобильное меню */}
      <div
        className={`fixed inset-0 top-0 -z-10 bg-ink/30 backdrop-blur-[2px] transition-opacity duration-300 xl:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={close}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-2 top-[calc(var(--header-h)-2px)] origin-top overflow-hidden rounded-[28px] border border-white bg-cream shadow-[0_24px_50px_-20px_rgba(57,38,83,.55)] transition-[opacity,transform,visibility] duration-300 sm:left-auto sm:right-4 sm:w-[380px] xl:hidden ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-3 scale-[0.98] opacity-0"
        }`}
        style={{ maxHeight: "calc(100svh - var(--header-h) - 12px)" }}
      >
        <div className="relative max-h-[inherit] overflow-y-auto overscroll-contain p-3 pb-4">
          <div className="pointer-events-none absolute -right-6 -top-6 opacity-90" aria-hidden="true">
            <Daisy size={96} className="anim-spin-slow" />
          </div>
          <Deco name="butterfly" size={40} className="anim-flutter right-16 top-3 w-9" />
          <p className="text-hand px-2 pb-1 pt-1 text-2xl text-violet">{t.header.menuTitle}</p>
          <nav aria-label={t.header.navLabel}>
            <ul className="grid grid-cols-1 gap-1.5 min-[400px]:grid-cols-2 sm:grid-cols-1">
              {NAV_IDS.map((id, i) => {
                const isActive = active === id;
                const tones = ["bg-lilac-soft", "bg-sun-soft", "bg-pink-soft"];
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => navigate(e, id)}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex min-h-12 items-center gap-2.5 rounded-2xl px-2.5 py-1.5 text-[0.98rem] font-extrabold transition-colors ${
                        isActive ? "bg-violet text-white" : `${tones[i % 3]} text-ink hover:bg-lilac`
                      }`}
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/90">
                        <Deco name={NAV_ICONS[id]} size={28} className="!static w-7" />
                      </span>
                      <span className="min-w-0 leading-tight">{t.nav[id]}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <a href={site.contacts.phoneHref} onClick={close} className="btn btn-primary mt-3 w-full">
            <Phone size={18} aria-hidden="true" />
            {t.header.contact}: {site.contacts.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
