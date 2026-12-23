"use client";

import { useState, type KeyboardEvent } from "react";
import {
  Backpack,
  ChevronDown,
  CloudRain,
  Clock,
  Cookie,
  Gem,
  Hand,
  Heart,
  HeartPulse,
  House,
  Info,
  MessageCircle,
  Moon,
  Pill,
  Puzzle,
  Scissors,
  Shirt,
  Smartphone,
  Sun,
  Sunrise,
} from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import { Daisy } from "@/components/ui/Daisy";
import { Deco } from "@/components/ui/Deco";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";

const TAB_ICONS = ["seedling", "house-with-garden", "sun-behind-small-cloud"];

/** Темп привыкания: у каждого варианта свой житель поляны, форма и цвет */
const PACES = [
  { icon: "butterfly", shape: "blob-1", tone: "bg-sun", bubble: "bg-sun-soft", dot: "text-[#c99400]" },
  { icon: "lady-beetle", shape: "blob-2", tone: "bg-pink", bubble: "bg-pink-soft", dot: "text-pink" },
  { icon: "snail", shape: "blob-3", tone: "bg-[#c9a8ff]", bubble: "bg-lilac-soft", dot: "text-violet" },
];

const TIP_ICONS = [Backpack, Sunrise, Hand, Heart, CloudRain, Clock];
const HOME_ICONS = [Gem, Puzzle, Scissors, Pill, Smartphone, Cookie];
const HOME_TONES = [
  "blob-1 bg-violet text-white",
  "blob-3 bg-sun text-ink",
  "blob-2 bg-pink text-ink",
  "blob-3 bg-pink text-ink",
  "blob-2 bg-violet text-white",
  "blob-1 bg-sun text-ink",
];
const RULE_ICONS = [Sun, Moon, Shirt, HeartPulse, MessageCircle, House];

/** Стрелки, Home и End внутри группы вкладок (WAI-ARIA Tabs) */
function onTabKey(e: KeyboardEvent<HTMLButtonElement>, index: number, count: number, select: (i: number) => void) {
  const next = {
    ArrowRight: (index + 1) % count,
    ArrowLeft: (index - 1 + count) % count,
    Home: 0,
    End: count - 1,
  }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  select(next);
  e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
}

/**
 * Неактивная панель: на телефоне убрана из потока, на десктопе невидима, но держит высоту,
 * чтобы секция не «прыгала» при переключении. В обоих случаях недоступна с клавиатуры.
 */
const panelClass = (active: boolean) =>
  `[grid-area:1/1] min-w-0 ${active ? "anim-panel" : "hidden lg:block lg:invisible"}`;

/** 1. Адаптация: выбор темпа и раскрывающиеся советы */
function Adaptation() {
  const { t } = useI18n();
  const a = t.parents.adaptation;
  const [pace, setPace] = useState(0);
  const [openTip, setOpenTip] = useState(0);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.12fr] lg:items-start lg:gap-10">
      <div>
        <p className="text-hand text-center text-[1.4rem] leading-none text-violet lg:text-[1.6rem]">{a.paceTitle}</p>
        <div role="tablist" aria-label={a.paceTitle} className="mt-2.5 grid grid-cols-3 gap-1.5">
          {a.paces.map((p, i) => {
            const on = i === pace;
            return (
              <button
                key={i}
                type="button"
                role="tab"
                id={`pace-tab-${i}`}
                aria-selected={on}
                aria-controls={`pace-panel-${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setPace(i)}
                onKeyDown={(e) => onTabKey(e, i, a.paces.length, setPace)}
                className="group flex flex-col items-center gap-1.5 rounded-[1.6rem] pb-1 text-center"
              >
                <span
                  className={`${PACES[i].shape} grid h-[68px] w-[76px] place-items-center transition duration-200 lg:h-[clamp(64px,10svh,88px)] lg:w-[clamp(72px,11svh,98px)] ${
                    on
                      ? `${PACES[i].tone} scale-105 shadow-[0_12px_20px_-12px_rgba(57,38,83,.7)] ring-4 ring-white`
                      : "bg-white/75 group-hover:bg-white"
                  }`}
                >
                  <Deco name={PACES[i].icon} size={96} className="!static w-10 lg:w-12" />
                </span>
                <span className={`text-[0.88rem] font-black leading-tight transition-colors duration-200 sm:text-[0.95rem] ${on ? "text-ink" : "text-ink-soft"}`}>
                  {p.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* «Облачко» с описанием: хвостик двигается к выбранному варианту */}
        <div className="relative mt-3 grid">
          <span
            aria-hidden="true"
            className={`absolute -top-1.5 h-5 w-5 -translate-x-1/2 rotate-45 rounded-[0.35rem] transition-[left,background-color] duration-300 ${PACES[pace].bubble}`}
            style={{ left: `${(pace * 2 + 1) * (100 / 6)}%` }}
          />
          {a.paces.map((p, i) => (
            <div
              key={i}
              role="tabpanel"
              id={`pace-panel-${i}`}
              aria-labelledby={`pace-tab-${i}`}
              className={`${panelClass(i === pace)} rounded-[2.2rem_1.4rem_2.8rem_1.2rem] px-4 py-3.5 lg:px-6 lg:py-4 ${PACES[i].bubble}`}
            >
              <p className="text-[0.94rem] leading-snug text-ink lg:text-[1rem]">{p.text}</p>
              <ul className="mt-2 space-y-1.5">
                {p.tips.map((tip, k) => (
                  <li key={k} className="flex gap-2 text-[0.92rem] font-bold leading-snug text-ink lg:text-[0.95rem]">
                    <Heart size={15} fill="currentColor" className={`mt-[0.2em] shrink-0 ${PACES[i].dot}`} aria-hidden="true" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-2.5 flex items-start justify-center gap-1.5 px-2 text-[0.84rem] font-semibold leading-snug text-ink-soft">
          <Info size={15} className="mt-[0.15em] shrink-0 text-violet" aria-hidden="true" />
          {a.note}
        </p>
      </div>

      {/* Раскрывающиеся советы: одна белая «поляна», а не шесть карточек */}
      <ul className="rounded-[1.4rem_3.4rem_1.6rem_3rem] bg-white/90 px-3 py-3 shadow-[0_24px_44px_-32px_rgba(57,38,83,.7)] sm:px-5 lg:min-h-[clamp(360px,51svh,440px)] lg:py-4">
        {a.tips.map((tip, i) => {
          const Icon = TIP_ICONS[i];
          const on = i === openTip;
          return (
            <li key={i} className={i ? "border-t-2 border-dotted border-lilac" : ""}>
              <h3>
                <button
                  type="button"
                  id={`tip-button-${i}`}
                  aria-expanded={on}
                  aria-controls={`tip-text-${i}`}
                  onClick={() => setOpenTip(on ? -1 : i)}
                  className="flex min-h-12 w-full items-center gap-3 rounded-2xl py-1 text-left text-[0.96rem] font-extrabold leading-tight text-ink transition-colors hover:text-violet lg:min-h-[clamp(44px,5.9svh,54px)] lg:text-[1.02rem]"
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-[55%_45%_60%_40%] transition-colors duration-200 ${
                      on ? "bg-violet text-white" : "bg-lilac text-violet"
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">{tip.title}</span>
                  <ChevronDown size={20} className={`shrink-0 text-violet transition-transform duration-200 ${on ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              </h3>
              <div
                id={`tip-text-${i}`}
                role="region"
                aria-labelledby={`tip-button-${i}`}
                className={`grid transition-[grid-template-rows,visibility] duration-[250ms] ease-out ${on ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
              >
                <p className="min-h-0 overflow-hidden pl-12 pr-2 text-[0.93rem] leading-snug text-ink-soft lg:text-[0.98rem]">
                  <span className="block pb-2.5">{tip.text}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** 2. Что оставить дома: предметы вокруг домика в ромашке */
function LeaveAtHome() {
  const { t } = useI18n();
  const h = t.parents.home;
  return (
    <div className="grid items-center gap-x-8 gap-y-4 lg:grid-cols-[1fr_auto_1fr] xl:gap-x-12">
      <div className="flex items-center gap-3 lg:order-2 lg:w-[clamp(230px,24vw,320px)] lg:flex-col lg:gap-2 lg:text-center">
        <div className="relative aspect-square w-[104px] shrink-0 lg:w-[clamp(180px,30svh,250px)]" aria-hidden="true">
          <Daisy size="100%" petals={14} hollow stroke="#bfe6c9" className="absolute inset-0 anim-spin-slow" />
          <span className="absolute inset-[24%] rounded-full bg-sun shadow-[inset_0_-6px_12px_rgba(233,184,31,.5)]" />
          <Deco name="house-with-garden" size={256} className="left-1/2 top-1/2 w-[46%] -translate-x-1/2 -translate-y-1/2" />
          <Deco name="teddy-bear" size={128} className="bottom-[2%] right-[2%] w-[26%] anim-float" />
        </div>
        <p className="text-[0.94rem] font-semibold leading-snug text-ink-soft lg:text-[1rem]">{h.intro}</p>
      </div>
      {[0, 3].map((from) => (
        <ul key={from} className={`grid gap-3.5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-[clamp(14px,3.4svh,34px)] ${from ? "lg:order-3" : "lg:order-1"}`}>
          {h.items.slice(from, from + 3).map((item, k) => {
            const i = from + k;
            const Icon = HOME_ICONS[i];
            // Средняя строка на десктопе отодвинута от домика — предметы стоят полукругом
            const arc = k === 1 ? (from ? "lg:translate-x-5" : "lg:-translate-x-5") : "";
            return (
              <li key={i} className={`flex items-start gap-3 ${from ? "" : "lg:flex-row-reverse lg:text-right"} ${arc}`}>
                <span className={`grid h-[52px] w-14 shrink-0 place-items-center shadow-[0_12px_18px_-12px_rgba(57,38,83,.7)] ring-4 ring-white lg:h-[60px] lg:w-16 ${HOME_TONES[i]}`}>
                  <Icon size={25} aria-hidden="true" />
                </span>
                <span className="min-w-0 pt-0.5">
                  <h3 className="text-[1rem] font-black leading-tight text-ink lg:text-[1.08rem]">{item.title}</h3>
                  <span className="mt-1 block text-[0.92rem] leading-snug text-ink-soft lg:text-[0.96rem]">{item.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
      ))}
      <p className="flex items-start justify-center gap-1.5 text-[0.86rem] font-semibold leading-snug text-ink-soft lg:order-4 lg:col-span-3 lg:text-center">
        <Info size={16} className="mt-[0.1em] shrink-0 text-violet" aria-hidden="true" />
        {h.note}
      </p>
    </div>
  );
}

/** 3. Шесть правил: ромашки на стебле (на телефоне стебель идёт вниз, на десктопе — волной) */
function DailyRules() {
  const { t } = useI18n();
  const r = t.parents.rules;
  return (
    <div className="relative">
      <span className="absolute bottom-10 left-[35px] top-8 w-1 rounded-full bg-leaf/60 sm:hidden" aria-hidden="true" />
      {/* Стебель-волна между двумя рядами ромашек */}
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 hidden h-11 w-full -translate-y-1/2 lg:block" aria-hidden="true" focusable="false">
        <path d="M10 30 C160 -14 280 8 420 40 S680 60 820 34 S1060 -6 1190 28" fill="none" stroke="#6fcf7f" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="relative grid gap-x-8 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-[clamp(20px,5svh,52px)]">
        {r.items.map((item, i) => {
          const Icon = RULE_ICONS[i];
          return (
            <li key={i} className={`relative flex items-center gap-3 lg:gap-3.5 ${i % 3 === 1 ? "lg:translate-y-4" : ""}`}>
              <span className="relative aspect-square w-[74px] shrink-0 lg:w-[clamp(92px,15svh,124px)]" aria-hidden="true">
                <Daisy size="100%" petals={12} hollow stroke="#a9dcb6" className="absolute inset-0 drop-shadow-[0_8px_10px_rgba(57,38,83,.16)]" />
                <span className="absolute inset-[26%] grid place-items-center rounded-full bg-sun text-ink">
                  <Icon className="w-[58%]" />
                </span>
                <span className="absolute -left-0.5 top-0 grid h-7 w-7 place-items-center rounded-full bg-violet text-[0.88rem] font-black text-white ring-2 ring-white">
                  {i + 1}
                </span>
              </span>
              <span className="min-w-0">
                <h3 className="text-[1rem] font-black leading-tight text-ink lg:text-[1.08rem]">{item.title}</h3>
                <span className="mt-1 block text-[0.92rem] leading-snug text-ink-soft lg:text-[0.96rem]">{item.text}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const PANELS = [Adaptation, LeaveAtHome, DailyRules];

export function ParentsSection() {
  const { t } = useI18n();
  const [tab, setTab] = useState(0);
  const tabs = t.parents.tabs;

  return (
    <section id="parents" aria-labelledby="parents-title" className="section section--screen bg-mint-soft">
      <Wave color="#fff0f6" variant={3} />
      <div className="deco-layer">
        <div className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-sun/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-lilac blur-3xl" />
        <Deco name="cloud" size={128} className="anim-drift left-[2%] top-[4%] w-12 lg:w-20" />
        <Deco name="cloud" size={128} className="anim-drift delay-2 right-[5%] top-[9%] hidden w-16 lg:block" />
        <Deco name="tulip" size={96} className="anim-sway bottom-[2%] left-[1.5%] hidden w-11 lg:block" />
        <Deco name="leaf-fluttering-in-wind" size={64} className="anim-float right-[3%] top-[3%] w-8 lg:right-[1.5%] lg:top-[46%]" />
        <Daisy size={26} className="absolute bottom-[4%] right-[2%] hidden anim-sway lg:block" />
      </div>

      <div className="container-x relative">
        <SectionHeading id="parents-title" eyebrow={t.parents.eyebrow} title={t.parents.title} />

        {/* Вкладки: цветное пятно плавно переезжает к выбранной категории */}
        <div data-reveal className="mx-auto mt-3 max-w-[980px] lg:mt-[clamp(10px,1.8svh,20px)]">
          <div
            role="tablist"
            aria-label={t.parents.tabsLabel}
            className="relative grid grid-cols-3 rounded-[2.4rem_1.6rem_2.6rem_1.4rem] bg-white/80 p-1.5 shadow-[0_16px_30px_-24px_rgba(57,38,83,.8)]"
          >
            <span aria-hidden="true" className="absolute inset-1.5">
              <span
                className="block h-full w-1/3 rounded-[2.1rem_1.2rem_2.3rem_1.1rem] bg-violet shadow-[0_10px_18px_-10px_rgba(95,59,181,.9)] transition-transform duration-[250ms] ease-out"
                style={{ transform: `translateX(${tab * 100}%)` }}
              />
            </span>
            {tabs.map((label, i) => {
              const on = i === tab;
              return (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  id={`parents-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`parents-panel-${i}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setTab(i)}
                  onKeyDown={(e) => onTabKey(e, i, tabs.length, setTab)}
                  className={`relative flex min-h-[84px] flex-col items-center justify-start gap-1 rounded-[1.6rem] px-1 py-2 text-center text-[0.8rem] font-black leading-tight transition-colors duration-200 min-[390px]:text-[0.84rem] sm:min-h-14 sm:flex-row sm:justify-center sm:gap-2.5 sm:px-3 sm:text-left sm:text-[0.95rem] lg:text-[1.05rem] ${
                    on ? "text-white" : "text-ink hover:text-violet"
                  }`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white lg:h-10 lg:w-10">
                    <Deco name={TAB_ICONS[i]} size={64} className="!static w-6 lg:w-7" />
                  </span>
                  <span className="min-w-0 max-w-full">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid lg:mt-[clamp(14px,2.8svh,32px)] lg:items-center">
          {PANELS.map((Panel, i) => (
            <div
              key={i}
              role="tabpanel"
              id={`parents-panel-${i}`}
              aria-labelledby={`parents-tab-${i}`}
              className={panelClass(i === tab)}
            >
              <Panel />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
