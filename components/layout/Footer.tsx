"use client";

import { ArrowUp, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import { NAV_IDS } from "@/data/translations";
import { site } from "@/data/site";
import { Daisy, LogoMark } from "@/components/ui/Daisy";
import { Deco } from "@/components/ui/Deco";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Wave } from "@/components/ui/Wave";

export function Footer() {
  const { t, lang } = useI18n();
  const year = new Date().getFullYear();
  const c = site.contacts;

  return (
    <footer className="on-violet relative isolate overflow-hidden bg-[linear-gradient(170deg,#6a3fc4_0%,#4b2b93_100%)] pb-5 pt-[calc(var(--wave-h)+28px)] text-white">
      <Wave color="#fbeefd" variant={2} />
      <div className="deco-layer">
        <div className="dots-bg-light absolute inset-0 opacity-60" />
        <Deco name="cloud" size={96} className="anim-drift right-[3%] top-[16%] w-12 opacity-80" />
        <Daisy size={18} className="absolute right-[3%] bottom-[18%] anim-sway delay-2" />
        <Daisy size={20} className="absolute left-[2%] bottom-[30%] anim-sway delay-1" />
      </div>

      <div className="container-x relative">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1fr] lg:gap-10">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5" aria-label={t.header.homeAria}>
              <LogoMark size={48} className="ring-4 ring-white/25" />
              <span className="leading-none">
                <span className="title-display block text-[1.45rem]">{t.brand.name}</span>
                <span className="mt-1 block text-[0.78rem] font-bold text-white/80">{t.brand.tagline}</span>
              </span>
            </a>
            <p className="mt-3 max-w-sm text-[0.9rem] font-semibold text-white/85">{t.brand.fullName}</p>
            <p className="mt-2 flex max-w-sm items-start gap-2 text-[0.88rem] text-white/80">
              <MapPin size={16} className="mt-0.5 shrink-0 text-sun" aria-hidden="true" />
              <a href={c.mapHref[lang]} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-sun">
                {t.contacts.addressValue}
                <span className="sr-only"> ({t.contacts.newTab})</span>
              </a>
            </p>
          </div>

          <nav aria-label={t.footer.sections} className="hidden sm:block">
            <p className="text-hand text-[1.4rem] leading-none text-sun">{t.footer.sections}</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[0.92rem] font-bold">
              {NAV_IDS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-white/90 transition-colors hover:text-sun">
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-hand text-[1.4rem] leading-none text-sun">{t.footer.contacts}</p>
            <ul className="mt-3 space-y-2 text-[0.95rem] font-bold">
              <li>
                <a href={c.phoneHref} className="inline-flex items-center gap-2 hover:text-sun">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15">
                    <Phone size={16} aria-hidden="true" />
                  </span>
                  {c.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={c.instagramHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 break-all hover:text-sun">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15">
                    <InstagramIcon size={16} />
                  </span>
                  {c.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3 border-t-2 border-dashed border-white/20 pt-4 text-center text-[0.8rem] text-white/75 sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p suppressHydrationWarning>
              © {year} {t.brand.fullName}. {t.footer.rights}
            </p>
            <p className="mt-0.5 text-white/60">{t.footer.credits}</p>
          </div>
          <a href="#home" className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 font-extrabold text-white transition hover:bg-white/25">
            <ArrowUp size={15} aria-hidden="true" />
            {t.footer.toTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
