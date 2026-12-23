"use client";

import { Info } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import { site, type Theme } from "@/data/site";
import { Daisy } from "@/components/ui/Daisy";
import { Deco, Illustration } from "@/components/ui/Deco";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";

const CARD: Record<Theme, { bg: string; badge: string; rim: string }> = {
  sun: { bg: "bg-[linear-gradient(170deg,#fff3b8,#ffd84d)]", badge: "bg-ink text-sun", rim: "border-[#f3c623]" },
  pink: { bg: "bg-[linear-gradient(170deg,#ffe4ef,#f7a8c7)]", badge: "bg-white text-[#a3325f]", rim: "border-[#f58db5]" },
  lilac: { bg: "bg-[linear-gradient(170deg,#efe5ff,#cdb2fb)]", badge: "bg-violet text-white", rim: "border-[#b293f3]" },
  mint: { bg: "bg-[linear-gradient(170deg,#eefbf0,#aee5bd)]", badge: "bg-white text-[#2f7a44]", rim: "border-[#86d29c]" },
};
const SHAPES = [
  "rounded-[2.2rem_2.2rem_2.2rem_0.8rem]",
  "rounded-[2.2rem_0.8rem_2.2rem_2.2rem]",
  "rounded-[0.8rem_2.2rem_2.2rem_2.2rem]",
  "rounded-[2.2rem_2.2rem_0.8rem_2.2rem]",
];

export function Nutrition() {
  const { t } = useI18n();
  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="section section--screen bg-[#fff7dc]">
      <Wave color="#f3ebff" variant={3} />
      <div className="deco-layer">
        <div className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-pink/20 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sun/40 blur-3xl" />
        <Deco name="strawberry" size={96} className="anim-float left-[4%] top-[16%] hidden w-11 lg:block" />
        <Deco name="tangerine" size={96} className="anim-float delay-2 right-[5%] top-[14%] hidden w-12 lg:block" />
        <Deco name="honeybee" size={96} className="anim-flutter left-[3%] top-[2.5%] w-8 lg:hidden" />
        <Deco name="cookie" size={96} className="anim-sway right-[4%] bottom-[8%] hidden w-10 lg:block" />
        <Daisy size={26} className="absolute bottom-[5%] left-[6%] anim-sway" />
        <Daisy size={20} className="absolute right-[28%] top-[12%] hidden anim-sway delay-1 lg:block" />
      </div>

      <div className="container-x relative">
        <SectionHeading id="nutrition-title" eyebrow={t.nutrition.eyebrow} title={t.nutrition.title} text={t.nutrition.text} />

        <ol className="mx-auto mt-4 grid max-w-[1200px] grid-cols-2 gap-x-3 gap-y-4 sm:gap-4 lg:mt-[clamp(24px,5svh,52px)] lg:grid-cols-4 lg:gap-[clamp(16px,2vw,28px)]">
          {t.nutrition.items.map((m, i) => {
            const cfg = site.meals[i];
            const c = CARD[cfg.theme];
            const [main, side, extra] = cfg.images;
            return (
              <li
                key={i}
                data-reveal
                style={{ transitionDelay: `${i * 90}ms` }}
                className={`lift relative flex flex-col items-center px-2 pb-3 pt-2.5 text-center shadow-[0_20px_36px_-24px_rgba(57,38,83,.7)] ring-[3px] ring-white sm:px-4 lg:pb-5 lg:pt-4 ${c.bg} ${SHAPES[i]}`}
              >
                <span
                  className={`absolute -top-2.5 left-3 grid h-8 w-8 place-items-center rounded-full text-[0.95rem] font-black shadow-[0_4px_10px_-4px_rgba(57,38,83,.6)] lg:-top-3 lg:h-10 lg:w-10 lg:text-lg ${c.badge}`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                {/* «Тарелка» с мультяшной едой */}
                <div
                  className={`relative grid aspect-square w-[min(66%,clamp(70px,12.5svh,140px))] short:w-[62px] lg:w-[min(74%,clamp(110px,22svh,190px))] place-items-center rounded-full border-[3px] border-dashed bg-white shadow-[inset_0_-8px_16px_rgba(57,38,83,.08),0_10px_20px_-12px_rgba(57,38,83,.5)] ${c.rim}`}
                >
                  <Illustration name={main} alt={`${t.nutrition.imageAlt}: ${m.name}`} size={256} className="w-[58%] drop-shadow-[0_8px_10px_rgba(57,38,83,.2)]" />
                  <Deco name={side} size={128} className="-right-[6%] bottom-[2%] w-[34%] anim-float" />
                  <Deco name={extra} size={128} className="-left-[8%] top-[4%] w-[30%] anim-float delay-2" />
                </div>
                <h3 className="title-display mt-2 text-[0.98rem] leading-tight text-ink sm:text-[1.15rem] lg:mt-[clamp(10px,2svh,18px)] lg:text-[clamp(1.15rem,0.9rem+0.6svh,1.4rem)]">
                  {m.name}
                </h3>
                <p className="mt-1 text-[0.78rem] leading-snug text-ink-soft sm:text-[0.88rem] lg:text-[0.95rem] max-lg:[@media(max-height:700px)]:hidden">{m.text}</p>
              </li>
            );
          })}
        </ol>

        <p data-reveal className="mx-auto mt-4 short:mt-2.5 flex max-w-xl items-center justify-center gap-2 rounded-full bg-white/80 px-4 py-2 text-center text-[0.84rem] font-semibold text-ink-soft shadow-[0_8px_20px_-16px_rgba(57,38,83,.6)] sm:text-[0.9rem] lg:mt-[clamp(18px,3.5svh,36px)]">
          <Info size={17} className="shrink-0 text-violet" aria-hidden="true" />
          {t.nutrition.note}
        </p>
      </div>
    </section>
  );
}
