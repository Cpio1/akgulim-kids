"use client";

import { Phone } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import { site, type Theme } from "@/data/site";
import { Daisy } from "@/components/ui/Daisy";
import { Deco } from "@/components/ui/Deco";
import { Dots } from "@/components/ui/Dots";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";
import { useSnapCarousel } from "@/components/ui/useSnapCarousel";

const THEMES: Record<Theme, { card: string; num: string; petal: string; stroke: string; shape: string }> = {
  lilac: {
    card: "bg-[linear-gradient(160deg,#f1e8ff_0%,#dcc8ff_100%)]",
    num: "text-violet/15",
    petal: "#ffffff",
    stroke: "#cdb5fa",
    shape: "rounded-[2.6rem_2.6rem_2.6rem_4.5rem]",
  },
  sun: {
    card: "bg-[linear-gradient(160deg,#fff6cc_0%,#ffdd5c_100%)]",
    num: "text-[#c99400]/20",
    petal: "#ffffff",
    stroke: "#f3cf55",
    shape: "rounded-[4.5rem_2.6rem_2.6rem_2.6rem]",
  },
  pink: {
    card: "bg-[linear-gradient(160deg,#ffeaf2_0%,#f9b6cf_100%)]",
    num: "text-[#c2457a]/15",
    petal: "#ffffff",
    stroke: "#f5a6c5",
    shape: "rounded-[2.6rem_4.5rem_2.6rem_2.6rem]",
  },
  mint: {
    card: "bg-[linear-gradient(160deg,#effbf1_0%,#bfeccb_100%)]",
    num: "text-[#2f8a4a]/15",
    petal: "#ffffff",
    stroke: "#9edbb0",
    shape: "rounded-[2.6rem]",
  },
};

function GroupCard({ index, type, name, text }: { index: number; type: string; name: string; text: string }) {
  const g = site.groups[index];
  const th = THEMES[g.theme];
  const [hero, flower, bug] = g.images;
  return (
    <article
      className={`lift relative flex h-full flex-col items-center px-4 pb-5 short:pb-3 pt-[clamp(76px,11svh,118px)] text-center shadow-[0_22px_40px_-26px_rgba(57,38,83,.7)] ring-4 ring-white ${th.card} ${th.shape}`}
    >
      {/* Цветок с персонажем, «вырастающий» из карточки */}
      <div className="absolute left-1/2 top-0 w-[clamp(128px,19svh,190px)] -translate-x-1/2 -translate-y-[42%]" aria-hidden="true">
        <div className="relative aspect-square">
          <Daisy size="100%" petals={12} hollow petalColor={th.petal} stroke={th.stroke} className="absolute inset-0 drop-shadow-[0_10px_16px_rgba(57,38,83,.18)]" />
          <span className="absolute inset-[24%] rounded-full bg-sun shadow-[inset_0_-6px_12px_rgba(233,184,31,.5)]" />
          <Deco name={hero} size={256} className="left-1/2 top-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2 anim-float" />
        </div>
      </div>
      <Deco name={flower} size={128} className="anim-sway bottom-3 left-3 w-[clamp(34px,5.5svh,52px)]" />
      <Deco name={bug} size={128} className="anim-flutter right-4 top-4 w-[clamp(28px,4.5svh,44px)]" />

      <span
        className={`title-display pointer-events-none absolute right-5 bottom-1 select-none text-[clamp(4rem,10svh,6.5rem)] leading-none ${th.num}`}
        aria-hidden="true"
      >
        {index + 1}
      </span>

      <h3 className="title-display relative text-[clamp(1.35rem,1rem+1.2svh,1.9rem)] text-ink">
        <span className="block font-sans text-[0.92rem] font-extrabold leading-snug text-ink-soft">
          {type}
          <span className="sr-only"> — </span>
        </span>
        {name}
      </h3>
      <p className="relative mt-1.5 max-w-[16rem] text-[0.92rem] leading-snug text-ink-soft lg:text-[clamp(0.92rem,0.8rem+0.3svh,1.02rem)]">
        {text}
      </p>
      <span className="relative mt-3 flex items-center gap-1.5" aria-hidden="true">
        <Daisy size={18} stroke={th.stroke} />
        <Daisy size={24} stroke={th.stroke} className="anim-sway" />
        <Daisy size={18} stroke={th.stroke} />
      </span>
    </article>
  );
}

export function Groups() {
  const { t } = useI18n();
  const { trackRef, index, scrollTo } = useSnapCarousel<HTMLUListElement>();
  const items = t.groups.items;

  return (
    <section id="groups" aria-labelledby="groups-title" className="section section--screen bg-[#f3ebff]">
      <Wave color="#fffbef" variant={2} />
      <div className="deco-layer">
        <div className="dots-bg absolute inset-0 opacity-70" />
        <div className="absolute left-1/2 top-1/2 h-[60%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60 blur-3xl" />
        <Deco name="cloud" size={128} className="anim-drift left-[2%] top-[12%] w-14 lg:w-20" />
        <Deco name="cloud" size={128} className="anim-drift delay-3 right-[4%] top-[20%] hidden w-16 lg:block" />
        <Deco name="kite" size={96} className="anim-sway right-[3%] top-[3%] w-9 lg:hidden" />
        <Deco name="balloon" size={96} className="anim-float right-[6%] bottom-[10%] hidden w-12 lg:block" />
        <Daisy size={28} className="absolute bottom-[6%] left-[4%] anim-sway" />
        <Daisy size={20} className="absolute left-[30%] top-[14%] hidden anim-sway delay-2 lg:block" />
      </div>

      <div className="container-x relative">
        <SectionHeading id="groups-title" eyebrow={t.groups.eyebrow} title={t.groups.title} />
        <div data-reveal className="mt-2.5 short:mt-1 flex flex-wrap items-center justify-center gap-2 short:gap-1">
          <span className="text-[0.95rem] font-bold text-ink-soft">{t.groups.text}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sun px-3.5 py-1.5 short:py-1 text-[0.92rem] font-black text-ink shadow-[0_4px_0_#e9b81f]">
            <Deco name="child" size={48} className="!static w-5" />
            {t.groups.ageBadge}
          </span>
        </div>

        {/* Карточки: мобильная свайп-карусель / десктоп — три в ряд */}
        <ul
          ref={trackRef}
          aria-label={t.groups.title}
          className="snap-track -mx-[clamp(16px,4vw,48px)] mt-2 gap-4 px-[11%] pb-4 pt-2 lg:mx-auto lg:mt-[clamp(84px,12svh,120px)] lg:grid lg:max-w-[1120px] lg:grid-cols-3 lg:gap-[clamp(20px,3vw,44px)] lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {items.map((g, i) => (
            <li
              key={i}
              data-reveal
              style={{ transitionDelay: `${i * 100}ms` }}
              className="w-[78%] max-w-[320px] pt-[clamp(40px,7svh,70px)] lg:w-auto lg:max-w-none lg:pt-0"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${items.length}`}
            >
              <GroupCard index={i} type={g.type} name={g.name} text={g.text} />
            </li>
          ))}
        </ul>
        <div className="lg:hidden">
          <Dots count={items.length} active={index} onSelect={scrollTo} label={(i) => `${t.groups.showGroup}: ${items[i].type} — ${items[i].name}`} />
          <p className="sr-only">{t.groups.swipeHint}</p>
        </div>

        <p data-reveal className="mt-3 short:mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[0.9rem] font-semibold text-ink-soft lg:mt-[clamp(16px,3svh,32px)]">
          {t.groups.note}
          <a href={site.contacts.phoneHref} className="inline-flex items-center gap-1.5 font-black text-violet underline decoration-sun decoration-[3px] underline-offset-4 hover:text-violet-deep">
            <Phone size={16} aria-hidden="true" />
            {site.contacts.phoneDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}
