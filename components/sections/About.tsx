"use client";

import { useI18n } from "@/components/LanguageProvider";
import { site } from "@/data/site";
import { Daisy } from "@/components/ui/Daisy";
import { Deco } from "@/components/ui/Deco";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";

const FEATURES = [
  { icon: "books", tone: "bg-lilac", ring: "ring-violet/20", card: "bg-white", shape: "petal-card" },
  { icon: "puzzle-piece", tone: "bg-sun", ring: "ring-sun/40", card: "bg-white", shape: "petal-card-alt" },
  { icon: "artist-palette", tone: "bg-pink/70", ring: "ring-pink/30", card: "bg-white", shape: "petal-card-alt" },
  { icon: "seedling", tone: "bg-mint", ring: "ring-leaf/30", card: "bg-white", shape: "petal-card" },
];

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

      <div className="container-x relative grid items-center gap-6 lg:grid-cols-[0.86fr_1.24fr] lg:gap-10 xl:gap-14">
        {/* Фото: десктоп */}
        <div data-reveal className="hidden lg:block">
          <div className="mx-auto" style={{ maxWidth: "min(620px, calc((100svh - var(--header-h) - 2 * var(--section-pad) - var(--wave-h) - 60px) * 4 / 3))" }}>
            <PhotoFrame src={site.about.photo} alt={t.about.photoAlt} />
          </div>
        </div>

        <div>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} className="lg:!mx-0 lg:!text-left" />

          {/* Мобильная композиция: фото и ключевой факт (на невысоких экранах — рядом) */}
          <div data-reveal className="mt-3 short:mt-2 flex flex-col items-center gap-3 short:flex-row lg:hidden">
            <PhotoFrame src={site.about.photo} alt={t.about.photoAlt} className="max-w-[calc(clamp(150px,27svh,360px)*4/3)] shrink-0 short:!mx-0 short:w-[46%]" />
            <p className="min-w-0 rounded-[1.4rem_1.4rem_1.4rem_0.4rem] bg-lilac/80 px-3 py-2 text-center short:flex-1 short:text-left text-[0.88rem] font-extrabold leading-snug text-violet sm:text-[0.95rem]">
              {t.about.text}
            </p>
          </div>

          <div data-reveal className="mt-3 text-center lg:mt-4 lg:text-left">
            <p className="text-pretty text-[0.92rem] leading-normal text-ink-soft short:leading-snug sm:text-base sm:leading-relaxed lg:text-[clamp(1rem,0.75rem+0.3vw+0.4svh,1.15rem)]">
              {t.about.lead}
            </p>
            <p className="mt-2 hidden items-center gap-2 rounded-full bg-lilac/70 px-3 py-1 text-[0.95rem] font-extrabold text-violet lg:inline-flex">
              <Daisy size={18} />
              {t.about.text}
            </p>
          </div>

          <ul className="mt-4 short:mt-2.5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:mt-[clamp(14px,2.6svh,28px)] lg:gap-3 xl:gap-4">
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
                    <span className="block text-[0.78rem] font-black leading-tight min-[400px]:text-[0.84rem] text-ink sm:text-[0.98rem] lg:text-[1.05rem]">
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
