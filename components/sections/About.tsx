"use client";

import { useI18n } from "@/components/LanguageProvider";
import { Daisy } from "@/components/ui/Daisy";
import { Deco, Illustration } from "@/components/ui/Deco";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";

const FEATURES = [
  { icon: "books", tone: "bg-lilac", ring: "ring-violet/20", card: "bg-white", shape: "petal-card" },
  { icon: "puzzle-piece", tone: "bg-sun", ring: "ring-sun/40", card: "bg-white", shape: "petal-card-alt" },
  { icon: "artist-palette", tone: "bg-pink/70", ring: "ring-pink/30", card: "bg-white", shape: "petal-card-alt" },
  { icon: "seedling", tone: "bg-mint", ring: "ring-leaf/30", card: "bg-white", shape: "petal-card" },
];

/** Иллюстрация «Домик в цветке» */
function AboutScene({ alt, compact = false }: { alt: string; compact?: boolean }) {
  return (
    <div role="img" aria-label={alt} className={`relative aspect-square shrink-0 select-none ${compact ? "w-[clamp(104px,30vw,170px)]" : "mx-auto w-full"}`}>
      <Daisy size="100%" petals={16} hollow petalColor="#ffffff" stroke="#e2d3fd" className="absolute inset-0 anim-spin-slow drop-shadow-[0_18px_30px_rgba(128,84,216,.25)]" />
      <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff8d6,#ffe27a_60%,#ffd84d)] shadow-[inset_0_-10px_24px_rgba(233,184,31,.45)]" />
      <Illustration name="house-with-garden" alt="" size={256} className="absolute left-1/2 top-1/2 w-[46%] -translate-x-1/2 -translate-y-[54%]" />
      <Deco name="teddy-bear" size={256} className="bottom-[6%] left-[4%] w-[24%] anim-float" />
      <Deco name="artist-palette" size={256} className="right-[2%] top-[10%] w-[20%] anim-float delay-2" />
      <Deco name="books" size={256} className="bottom-[4%] right-[8%] w-[22%] anim-float delay-1" />
      {!compact && <Deco name="kite" size={256} className="left-[4%] top-[4%] w-[20%] anim-sway" />}
      {!compact && <Deco name="crayon" size={256} className="left-[40%] bottom-[-2%] w-[14%] anim-sway delay-2" />}
    </div>
  );
}

export function About() {
  const { t } = useI18n();
  return (
    <section id="about" aria-labelledby="about-title" className="section section--screen bg-cream">
      <Wave color="#fff0f6" variant={1} />
      <div className="deco-layer">
        <div className="absolute -right-32 top-24 h-96 w-96 rounded-full bg-sun/25 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-lilac/70 blur-3xl" />
        <Deco name="butterfly" size={96} className="anim-flutter right-[4%] top-[3%] w-9 lg:right-[3%] lg:top-[14%] lg:w-14" />
        <Deco name="honeybee" size={96} className="anim-flutter delay-2 left-[46%] bottom-[5%] hidden w-10 lg:block" />
        <Daisy size={30} className="absolute left-[3%] top-[18%] anim-sway" />
        <Daisy size={22} className="absolute right-[10%] bottom-[8%] anim-sway delay-1" />
        <Deco name="four-leaf-clover" size={64} className="anim-sway left-[6%] bottom-[10%] hidden w-8 lg:block" />
      </div>

      <div className="container-x relative grid items-center gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10 xl:gap-14">
        {/* Иллюстрация: десктоп */}
        <div data-reveal className="hidden lg:block">
          <div className="mx-auto" style={{ maxWidth: "min(480px, calc(100svh - var(--header-h) - 2 * var(--section-pad) - var(--wave-h) - 60px))" }}>
            <AboutScene alt={t.about.sceneAlt} />
          </div>
        </div>

        <div>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} className="lg:!mx-0 lg:!text-left" />

          {/* Мобильная композиция: иллюстрация рядом с ключевым фактом */}
          <div data-reveal className="mt-3 flex items-center gap-3 lg:hidden">
            <AboutScene alt={t.about.sceneAlt} compact />
            <p className="min-w-0 flex-1 rounded-[1.4rem_1.4rem_1.4rem_0.4rem] bg-lilac/80 px-3 py-2.5 text-left text-[0.88rem] font-extrabold leading-snug text-violet sm:text-[0.95rem]">
              {t.about.text}
            </p>
          </div>

          <div data-reveal className="mt-3 text-center lg:mt-4 lg:text-left">
            <p className="text-pretty text-[0.92rem] leading-normal text-ink-soft sm:text-base sm:leading-relaxed lg:text-[clamp(1rem,0.75rem+0.3vw+0.4svh,1.15rem)]">
              {t.about.lead}
            </p>
            <p className="mt-2 hidden items-center gap-2 rounded-full bg-lilac/70 px-3 py-1 text-[0.95rem] font-extrabold text-violet lg:inline-flex">
              <Daisy size={18} />
              {t.about.text}
            </p>
          </div>

          <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 lg:mt-[clamp(14px,2.6svh,28px)] lg:gap-3 xl:gap-4">
            {t.about.features.map((f, i) => {
              const s = FEATURES[i];
              return (
                <li
                  key={i}
                  data-reveal
                  style={{ transitionDelay: `${i * 80}ms` }}
                  className={`lift ${s.shape} ${s.card} relative flex gap-2 p-2 sm:p-3 shadow-[0_14px_30px_-20px_rgba(57,38,83,.55)] ring-2 ${s.ring} flex-row items-center sm:items-start sm:gap-3 lg:p-3 xl:p-4`}
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-[40%_60%_55%_45%] ${s.tone} sm:h-11 sm:w-11 lg:h-14 lg:w-14`}>
                    <Deco name={s.icon} size={96} className="!static w-6 sm:w-7 lg:w-9" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.84rem] font-black leading-tight text-ink sm:text-[0.98rem] lg:text-[1.05rem]">
                      {f.title}
                    </span>
                    <span className="mt-1 hidden text-[0.86rem] leading-snug text-ink-soft sm:block lg:text-[0.92rem]">
                      {f.text}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
