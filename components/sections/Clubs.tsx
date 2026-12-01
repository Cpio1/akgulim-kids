"use client";

import { Feather, Heart, Music, Palette, Sparkles } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import { site } from "@/data/site";
import { Daisy } from "@/components/ui/Daisy";
import { Deco } from "@/components/ui/Deco";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { FlowerKid } from "./HeroScene";

const BENEFIT_ICONS = [Music, Sparkles, Feather, Palette, Heart];
const BENEFIT_TONES = [
  "bg-violet text-white",
  "bg-sun text-ink",
  "bg-pink text-ink",
  "bg-[#7ad48a] text-ink",
  "bg-violet text-white",
];

/** Сцена «Танцующие дети» */
function DanceScene({ alt, compact = false }: { alt: string; compact?: boolean }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative mx-auto w-full select-none ${compact ? "aspect-[16/9]" : "aspect-[1/0.86]"}`}
      style={compact ? { maxWidth: "calc(clamp(100px, 18svh, 280px) * 16 / 9)" } : undefined}
    >
      <div
        className={`${compact ? "blob-2" : "blob-3"} absolute inset-[5%_2%_3%_2%] overflow-hidden bg-[radial-gradient(circle_at_50%_25%,#ffffff_0%,#ffd6e7_35%,#c9a8ff_80%,#a585ee_100%)] shadow-[inset_0_0_0_6px_rgba(255,255,255,.7),0_30px_60px_-30px_rgba(128,84,216,.7)]`}
      >
        <div className="dots-bg-light absolute inset-0" />
        {/* Лучи прожекторов */}
        <div className="absolute left-[8%] top-[-10%] h-[90%] w-[28%] rotate-[18deg] bg-[linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,0))] [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)]" />
        <div className="absolute right-[8%] top-[-10%] h-[90%] w-[28%] -rotate-[18deg] bg-[linear-gradient(180deg,rgba(255,216,77,.7),rgba(255,216,77,0))] [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)]" />
        {/* Сцена */}
        <div className="absolute inset-x-[-5%] bottom-[-14%] h-[34%] rounded-[50%] bg-[linear-gradient(180deg,#8054d8,#5f3bb5)] shadow-[inset_0_8px_0_rgba(255,255,255,.25)]" />
      </div>

      <FlowerKid face="girl" className={`${compact ? "left-[22%] top-[10%] w-[22%]" : "left-[12%] top-[16%] w-[34%]"} anim-dance`} leaf="left" />
      <FlowerKid face="boy" className={`${compact ? "right-[22%] top-[14%] w-[21%]" : "right-[12%] top-[22%] w-[31%]"} anim-dance delay-1`} leaf="right" stemColor="#4fae60" />

      <Deco name="musical-notes" size={256} className={`${compact ? "left-[5%] top-[10%] w-[13%]" : "left-[3%] top-[6%] w-[16%]"} anim-float`} />
      <Deco name="musical-note" size={256} className={`${compact ? "right-[6%] top-[6%] w-[10%]" : "right-[6%] top-[4%] w-[12%]"} anim-float delay-2`} />
      <Deco name="musical-note" size={256} className="left-[46%] top-[6%] w-[8%] anim-float delay-1" />
      <Deco name="ballet-shoes" size={256} className={`${compact ? "bottom-[0%] left-[42%] w-[16%]" : "bottom-[2%] left-[39%] w-[22%]"} anim-sway`} />
      <Deco name="sparkles" size={256} className={`${compact ? "bottom-[24%] left-[6%] w-[9%]" : "bottom-[22%] left-[4%] w-[11%]"} anim-twinkle`} />
      <Deco name="glowing-star" size={256} className={`${compact ? "bottom-[26%] right-[6%] w-[9%]" : "bottom-[26%] right-[3%] w-[11%]"} anim-twinkle delay-2`} />
      {!compact && <Deco name="star" size={128} className="left-[44%] top-[38%] w-[6%] anim-twinkle delay-1" />}
      {!compact && <Deco name="clapping-hands" size={256} className="bottom-[4%] right-[16%] w-[12%] anim-dance delay-2" />}
      {!compact && <Daisy size="8%" className="absolute bottom-[6%] left-[16%] anim-sway" />}
    </div>
  );
}

export function Clubs() {
  const { t } = useI18n();
  return (
    <section id="clubs" aria-labelledby="clubs-title" className="section section--screen bg-pink-soft">
      <Wave color="#fff7dc" variant={1} />
      <div className="deco-layer">
        <div className="absolute -right-28 top-10 h-96 w-96 rounded-full bg-lilac blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sun/30 blur-3xl" />
        <Deco name="butterfly" size={96} className="anim-flutter right-[4%] bottom-[10%] w-10 lg:w-14" />
        <Deco name="musical-note" size={96} className="anim-float left-[3%] top-[3%] w-8 lg:hidden" />
        <Deco name="sparkles" size={96} className="anim-twinkle right-[42%] top-[10%] hidden w-9 lg:block" />
        <Daisy size={28} className="absolute bottom-[6%] left-[4%] anim-sway" />
        <Daisy size={22} className="absolute right-[6%] top-[14%] anim-sway delay-2" />
      </div>

      <div className="container-x relative grid items-center gap-5 lg:grid-cols-[1fr_1.05fr] lg:gap-12 xl:gap-16">
        <div data-reveal className="hidden lg:block">
          <div className="mx-auto" style={{ maxWidth: "min(600px, calc((100svh - var(--header-h) - 2 * var(--section-pad) - var(--wave-h)) * 1.1))" }}>
            <DanceScene alt={t.clubs.sceneAlt} />
          </div>
        </div>

        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <SectionHeading id="clubs-title" eyebrow={t.clubs.eyebrow} title={t.clubs.title} className="lg:!mx-0 lg:!text-left" />
          <p data-reveal className="mt-2 inline-block rounded-[1.2rem_1.2rem_1.2rem_0.3rem] bg-violet px-3.5 py-1.5 text-[0.88rem] font-extrabold leading-snug text-white shadow-[0_10px_22px_-12px_rgba(95,59,181,.9)] sm:text-base lg:text-[1.08rem]">
            {t.clubs.subtitle}
          </p>

          <div data-reveal className="mt-2 w-full lg:hidden">
            <DanceScene alt={t.clubs.sceneAlt} compact />
          </div>

          <p data-reveal className="mt-2 max-w-xl text-pretty text-[0.9rem] leading-normal text-ink-soft sm:text-base sm:leading-relaxed lg:mt-4 lg:text-[clamp(1rem,0.75rem+0.3vw+0.4svh,1.15rem)]">
            {t.clubs.text}
          </p>

          <p className="hide-short text-hand mt-2 text-[1.25rem] leading-none text-violet lg:mt-4 lg:text-[1.6rem]">{t.clubs.benefitsTitle}</p>
          <ul className="mt-2 flex flex-wrap justify-center gap-1.5 sm:gap-2 lg:justify-start lg:gap-2.5">
            {t.clubs.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i];
              return (
                <li
                  key={i}
                  data-reveal
                  style={{ transitionDelay: `${i * 70}ms` }}
                  className="lift flex items-center gap-1.5 rounded-full border-2 border-white bg-white/85 py-0.5 pl-0.5 pr-2.5 text-[0.8rem] font-extrabold sm:gap-2 sm:py-1 sm:pl-1 sm:pr-3.5 text-ink shadow-[0_8px_18px_-14px_rgba(57,38,83,.7)] sm:text-[0.94rem] lg:py-1.5 lg:pl-1.5 lg:text-[1rem]"
                >
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${BENEFIT_TONES[i]} sm:h-8 sm:w-8 lg:h-9 lg:w-9`}>
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  {b}
                </li>
              );
            })}
          </ul>

          <a
            href={site.contacts.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-2.5 lg:mt-6"
          >
            <WhatsAppIcon size={20} />
            {t.clubs.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
