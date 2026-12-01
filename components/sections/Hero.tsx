"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { Daisy } from "@/components/ui/Daisy";
import { Deco } from "@/components/ui/Deco";
import { HeroPhotoFrame, HeroSceneDesktop, HeroSceneMobile } from "./HeroScene";

const STAT_ICONS = ["house-with-garden", "child", "red-apple", "speech-balloon"];
const STAT_TONES = ["bg-lilac", "bg-sun-soft", "bg-pink-soft", "bg-mint-soft"];

function Title({ text, className }: { text: string; className: string }) {
  const [first, ...rest] = text.split("—");
  const second = rest.join("—").trim();
  return (
    <h1 className={`title-display text-balance text-ink ${className}`}>
      {second ? (
        <>
          {first.trim()}
          {"\u00A0— "}
          <span className="wavy-underline [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
            <span className="bg-gradient-to-r from-violet to-[#c254a6] bg-clip-text text-transparent [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
              {second}
            </span>
          </span>
        </>
      ) : (
        text
      )}
    </h1>
  );
}

export function Hero() {
  const { t } = useI18n();
  const photo = site.hero.photo ? asset(site.hero.photo) : null;

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="section section--screen section--screen-mobile overflow-x-clip bg-[linear-gradient(180deg,#ece1ff_0%,#f6efff_45%,#fff0f6_100%)]"
      style={{ paddingTop: "var(--section-pad)", paddingBottom: "calc(var(--section-pad) + var(--wave-h) * 0.5)" }}
    >
      {/* Фоновые декорации */}
      <div className="deco-layer">
        <div className="dots-bg absolute inset-0 opacity-50 [mask-image:linear-gradient(180deg,#000,transparent_80%)]" />
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-sun/30 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-pink/25 blur-3xl" />
        <Deco name="cloud" eager size={120} className="anim-drift left-[1%] top-[2%] w-12 opacity-90 sm:w-16 lg:left-[30%] lg:top-[3%]" />
        <Deco name="cloud" eager size={120} className="anim-drift delay-2 right-[38%] top-[4%] hidden w-16 opacity-80 lg:block" />
        <Daisy size={34} className="absolute left-[44%] top-[10%] hidden anim-sway opacity-90 lg:block" />
        <Daisy size={26} className="absolute bottom-[12%] left-[2%] anim-sway delay-2 opacity-90" />
        <Daisy size={22} className="absolute right-[3%] top-[16%] anim-sway delay-1 lg:hidden" />
        <Deco name="glowing-star" eager size={64} className="anim-twinkle left-[46%] bottom-[8%] hidden w-7 lg:block" />
        <Deco name="leaf-fluttering-in-wind" eager size={64} className="anim-float right-[4%] bottom-[14%] hidden w-9 lg:block" />
      </div>

      <div className="container-x relative grid items-center gap-x-8 lg:grid-cols-[1.12fr_1fr] xl:gap-x-14">
        {/* Текстовая часть */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left [animation:fade-in_.8s_ease_both]">
          <p className="text-hand inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1 text-[1.15rem] leading-tight text-violet shadow-[0_6px_16px_-10px_rgba(95,59,181,.6)] sm:text-[1.35rem] lg:text-[1.5rem]">
            <Daisy size={20} className="anim-spin-slow" />
            {t.hero.badge}
          </p>
          <p className="mt-1.5 text-[0.74rem] font-extrabold uppercase tracking-[0.05em] text-ink-soft sm:text-[0.86rem] lg:mt-3 lg:text-[0.92rem]">
            {t.brand.fullName}
          </p>

          <Title
            text={t.hero.title}
            className="mt-1.5 text-[clamp(1.7rem,0.9rem+4.2vw,2.6rem)] lg:mt-2 lg:text-[clamp(2.5rem,1rem+2.3vw+1.8svh,4.9rem)]"
          />

          {/* Мобильная иллюстрация */}
          <div className="mt-2 w-full lg:hidden">
            {photo ? <HeroPhotoFrame src={photo} alt={t.hero.photoAlt} compact /> : <HeroSceneMobile alt={t.hero.sceneAlt} />}
          </div>

          <p className="mt-2 max-w-xl text-pretty text-[0.9rem] leading-normal text-ink-soft sm:text-base sm:leading-relaxed lg:mt-4 lg:text-[clamp(1rem,0.7rem+0.35vw+0.5svh,1.22rem)]">
            {t.hero.text}
          </p>

          <div className="mt-3 grid w-full max-w-md grid-cols-2 gap-2.5 sm:gap-3 lg:mt-6 lg:flex lg:max-w-none lg:flex-wrap lg:gap-4">
            <a href="#contacts" className="btn btn-primary px-3 text-[0.92rem] sm:text-base lg:px-6 lg:text-[1.05rem]">
              <MessageCircle size={19} aria-hidden="true" className="hidden min-[380px]:block" />
              {t.hero.ctaContact}
            </a>
            <a href="#groups" className="btn btn-white px-3 text-[0.92rem] sm:text-base lg:px-6 lg:text-[1.05rem]">
              {t.hero.ctaGroups}
              <ArrowRight size={19} aria-hidden="true" className="hidden min-[380px]:block" />
            </a>
          </div>

          <ul className="mt-3 grid w-full max-w-md grid-cols-2 gap-2 sm:gap-2.5 lg:mt-7 lg:w-fit lg:max-w-none lg:gap-2 2xl:flex 2xl:flex-wrap">
            {t.hero.stats.map((s, i) => (
              <li
                key={i}
                className="flex items-center gap-2 rounded-2xl border-2 border-white bg-white/75 py-1 pl-1 pr-2.5 text-left shadow-[0_8px_18px_-14px_rgba(57,38,83,.6)] backdrop-blur-sm lg:rounded-full lg:py-1 lg:pl-1 lg:pr-3.5"
              >
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${STAT_TONES[i]} lg:h-9 lg:w-9 2xl:h-10 2xl:w-10`}>
                  <Deco name={STAT_ICONS[i]} size={64} eager className="!static w-6 lg:w-7" />
                </span>
                <span className="text-[0.86rem] font-extrabold leading-tight text-ink sm:text-[0.92rem] 2xl:text-[1rem]">
                  {s}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Десктопная иллюстрация */}
        <div className="hidden lg:flex lg:justify-center">
          <div className="w-full" style={{ maxWidth: "min(800px, calc((100svh - var(--header-h) - 2 * var(--section-pad)) * 1.08))" }}>
            {photo ? <HeroPhotoFrame src={photo} alt={t.hero.photoAlt} /> : <HeroSceneDesktop alt={t.hero.sceneAlt} />}
          </div>
        </div>
      </div>
    </section>
  );
}
