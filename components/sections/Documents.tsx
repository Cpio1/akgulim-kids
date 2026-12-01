"use client";

import { ExternalLink, FolderOpen, Phone } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import { site } from "@/data/site";
import { Daisy } from "@/components/ui/Daisy";
import { Deco, Illustration } from "@/components/ui/Deco";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";

export function Documents() {
  const { t } = useI18n();
  const url = site.documents.url.trim();

  return (
    <section id="documents" aria-labelledby="documents-title" className="section bg-cream">
      <Wave color="#6a3fc4" variant={3} />
      <div className="deco-layer">
        <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-lilac blur-3xl" />
        <Daisy size={26} className="absolute left-[5%] top-[30%] anim-sway" />
        <Daisy size={20} className="absolute right-[8%] bottom-[12%] anim-sway delay-2" />
        <Deco name="leaf-fluttering-in-wind" size={64} className="anim-float right-[4%] top-[24%] w-8 lg:w-10" />
        <Deco name="honeybee" size={64} className="anim-flutter left-[8%] bottom-[10%] hidden w-10 lg:block" />
      </div>

      <div className="container-x relative py-2 lg:py-[clamp(8px,3svh,40px)]">
        {/* Карточка в форме папки */}
        <div data-reveal className="relative mx-auto max-w-4xl pt-7">
          <div className="absolute left-6 top-0 h-9 w-44 rounded-t-[1.4rem] bg-sun sm:left-10 sm:w-56" aria-hidden="true">
            <span className="absolute left-4 top-1.5 flex gap-1">
              <Daisy size={20} stroke="#e9b81f" />
              <Daisy size={20} stroke="#e9b81f" />
            </span>
          </div>
          <div className="relative grid items-center gap-4 rounded-[0.8rem_2.4rem_2.4rem_2.4rem] bg-white p-5 shadow-[0_26px_50px_-30px_rgba(57,38,83,.65)] ring-4 ring-sun sm:grid-cols-[auto_1fr] sm:gap-7 sm:p-7 lg:p-9">
            <div className="relative mx-auto h-28 w-32 sm:h-36 sm:w-40" aria-hidden="true">
              <div className="blob-2 absolute inset-1 bg-lilac" />
              <Illustration name="open-file-folder" alt="" size={256} className="absolute left-1/2 top-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2 anim-float" />
              <Deco name="page-facing-up" size={128} className="-right-2 -top-1 w-[34%] rotate-12" />
              <Deco name="bookmark-tabs" size={128} className="-left-3 bottom-0 w-[32%] -rotate-12" />
            </div>
            <div className="text-center sm:text-left">
              <SectionHeading id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} align="left" className="!text-center sm:!text-left" />
              {url ? (
                <>
                  <p className="mt-2 text-ink-soft">{t.documents.text}</p>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-4 px-7 py-3.5 text-[1.05rem] sm:text-lg"
                  >
                    <FolderOpen size={22} aria-hidden="true" />
                    {t.documents.button}
                    <ExternalLink size={18} aria-hidden="true" />
                    <span className="sr-only">({t.documents.newTab})</span>
                  </a>
                </>
              ) : (
                <>
                  <p className="mt-2 text-ink-soft">{t.documents.emptyText}</p>
                  <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 text-[0.92rem] font-semibold text-ink-soft sm:justify-start">
                    {t.documents.emptyCta}:
                    <a href={site.contacts.phoneHref} className="inline-flex items-center gap-1 font-black text-violet underline decoration-sun decoration-[3px] underline-offset-4">
                      <Phone size={15} aria-hidden="true" />
                      {site.contacts.phoneDisplay}
                    </a>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
