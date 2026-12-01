import type { CSSProperties } from "react";
import { Daisy } from "@/components/ui/Daisy";
import { Deco } from "@/components/ui/Deco";
import { deco } from "@/lib/asset";

/**
 * Ребёнок-цветок: голова мультяшного персонажа (Fluent Emoji) в центре белой ромашки.
 * Иллюстрирует девиз «Әр бала — өмірдің гүлі!».
 */
export function FlowerKid({
  face,
  className = "",
  style,
  stemColor = "#5dbb6c",
  leaf = "left",
}: {
  face: "girl" | "boy" | "child";
  className?: string;
  style?: CSSProperties;
  stemColor?: string;
  leaf?: "left" | "right";
}) {
  return (
    <div className={`absolute ${className}`} style={style} aria-hidden="true">
      <div className="anim-sway relative" style={{ animationDuration: "6s" }}>
        <div className="relative aspect-square w-full drop-shadow-[0_10px_14px_rgba(95,59,181,.28)]">
          <Daisy size="100%" petals={14} hollow className="absolute inset-0" stroke="#d6c2fb" />
          <span className="absolute left-1/2 top-1/2 grid aspect-square w-[50%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sun ring-4 ring-white/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={deco(face)} alt="" width={256} height={256} className="w-[92%]" draggable={false} />
          </span>
        </div>
        <svg viewBox="0 0 100 90" className="-mt-[6%] block w-full" aria-hidden="true">
          <path d="M50 0 C48 30 54 55 50 90" stroke={stemColor} strokeWidth="5" fill="none" strokeLinecap="round" />
          {leaf === "left" ? (
            <path d="M49 46 C34 30 18 34 12 42 C24 52 38 54 49 50 Z" fill="#7ad48a" stroke={stemColor} strokeWidth="2" />
          ) : (
            <path d="M51 40 C66 24 82 28 88 36 C76 46 62 48 51 44 Z" fill="#7ad48a" stroke={stemColor} strokeWidth="2" />
          )}
        </svg>
      </div>
    </div>
  );
}

function Meadow({ className = "", id }: { className?: string; id: string }) {
  return (
    <svg
      viewBox="0 0 400 160"
      preserveAspectRatio="none"
      className={`absolute inset-x-0 bottom-0 w-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-back`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c7f0b8" />
          <stop offset="1" stopColor="#9fe08f" />
        </linearGradient>
        <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a6e595" />
          <stop offset="1" stopColor="#74cc72" />
        </linearGradient>
      </defs>
      <path d="M0 70 C80 20 170 40 230 60 C300 82 350 30 400 46 L400 160 L0 160 Z" fill={`url(#${id}-back)`} />
      <path d="M0 110 C70 76 150 92 210 104 C280 118 340 84 400 96 L400 160 L0 160 Z" fill={`url(#${id}-front)`} />
    </svg>
  );
}

/** Десктопная композиция «Цветочная поляна» */
export function HeroSceneDesktop({ alt }: { alt: string }) {
  return (
    <div role="img" aria-label={alt} className="relative aspect-[1/0.9] w-full select-none">
      {/* Фон-капля */}
      <div className="blob-1 absolute inset-[7%_3%_2%_5%] overflow-hidden bg-[radial-gradient(circle_at_70%_18%,#fff7cf_0%,#ffffff_24%,#efe4ff_58%,#ffe3ef_100%)] shadow-[inset_0_0_0_6px_rgba(255,255,255,.75),0_30px_60px_-30px_rgba(95,59,181,.55)]">
        <div className="dots-bg absolute inset-0 opacity-60" />
        <Meadow id="meadow-d" className="h-[40%]" />
      </div>
      <div
        className="blob-1 pointer-events-none absolute inset-[4%_0%_0%_2%] border-[3px] border-dashed border-violet/30"
        aria-hidden="true"
      />

      <Deco name="rainbow" size={256} eager className="left-[1%] top-[2%] w-[30%] anim-float-slow" />
      <Deco name="sun-with-face" size={256} eager className="right-[2%] top-[-2%] w-[21%] anim-float" />
      <Deco name="cloud" size={256} eager className="left-[31%] top-[6%] w-[18%] anim-drift" />
      <Deco name="cloud" size={256} eager className="right-[22%] top-[22%] w-[12%] anim-drift delay-2" />

      <FlowerKid face="girl" className="left-[13%] top-[26%] w-[33%]" leaf="left" />
      <FlowerKid face="boy" className="right-[12%] top-[33%] w-[30%]" leaf="right" stemColor="#4fae60" />

      <Deco name="butterfly" size={256} eager className="left-[4%] top-[38%] w-[11%] anim-flutter" />
      <Deco name="butterfly" size={256} eager className="right-[3%] top-[54%] w-[9%] anim-flutter delay-2" />
      <Deco name="honeybee" size={256} eager className="left-[47%] top-[30%] w-[9%] anim-flutter delay-1" />
      <Deco name="sparkles" size={256} eager className="left-[44%] top-[50%] w-[7%] anim-twinkle" />

      <Deco name="tulip" size={256} eager className="bottom-[2%] left-[2%] w-[15%] anim-sway" />
      <Deco name="sunflower" size={256} eager className="bottom-[0%] left-[30%] w-[17%] anim-sway delay-1" />
      <Deco name="blossom" size={256} eager className="bottom-[10%] left-[50%] w-[10%] anim-sway delay-2" />
      <Deco name="cherry-blossom" size={256} eager className="bottom-[3%] right-[26%] w-[11%] anim-sway delay-3" />
      <Deco name="hibiscus" size={256} eager className="bottom-[3%] right-[2%] w-[15%] anim-sway delay-1" />
      <Daisy size="9%" className="absolute bottom-[16%] left-[19%] anim-sway" />
      <Daisy size="7%" className="absolute bottom-[19%] right-[18%] anim-sway delay-2" />
      <Daisy size="6%" className="absolute bottom-[8%] left-[64%] anim-sway delay-1" />
    </div>
  );
}

/** Отдельная мобильная композиция: шире и ниже, без лишних деталей */
export function HeroSceneMobile({ alt }: { alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative mx-auto aspect-[16/9] w-full select-none"
      style={{ maxWidth: "calc(clamp(120px, 24svh, 300px) * 16 / 9)" }}
    >
      <div className="blob-2 absolute inset-[6%_2%_0%_2%] overflow-hidden bg-[radial-gradient(circle_at_80%_15%,#fff7cf_0%,#ffffff_26%,#efe4ff_62%,#ffe3ef_100%)] shadow-[inset_0_0_0_4px_rgba(255,255,255,.8),0_20px_40px_-24px_rgba(95,59,181,.55)]">
        <Meadow id="meadow-m" className="h-[42%]" />
      </div>
      <Deco name="rainbow" size={256} eager className="left-[3%] top-[0%] w-[20%]" />
      <Deco name="sun-with-face" size={256} eager className="right-[3%] top-[-4%] w-[16%] anim-float" />
      <Deco name="cloud" size={256} eager className="left-[38%] top-[4%] w-[14%] anim-drift" />
      <FlowerKid face="girl" className="left-[22%] top-[14%] w-[24%]" leaf="left" />
      <FlowerKid face="boy" className="right-[22%] top-[20%] w-[22%]" leaf="right" stemColor="#4fae60" />
      <Deco name="butterfly" size={256} eager className="left-[6%] top-[42%] w-[11%] anim-flutter" />
      <Deco name="honeybee" size={256} eager className="right-[7%] top-[40%] w-[9%] anim-flutter delay-2" />
      <Deco name="tulip" size={256} eager className="bottom-[0%] left-[3%] w-[12%] anim-sway" />
      <Deco name="sunflower" size={256} eager className="bottom-[0%] left-[44%] w-[12%] anim-sway delay-1" />
      <Deco name="hibiscus" size={256} eager className="bottom-[0%] right-[3%] w-[12%] anim-sway delay-2" />
      <Daisy size="7%" className="absolute bottom-[8%] left-[17%] anim-sway delay-1" />
      <Daisy size="6%" className="absolute bottom-[10%] right-[17%] anim-sway" />
    </div>
  );
}

/**
 * Органическая рамка для реальной фотографии main-page.
 * Включается, когда в data/site.ts задан hero.photo.
 */
export function HeroPhotoFrame({ src, alt, compact = false }: { src: string; alt: string; compact?: boolean }) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${compact ? "aspect-[16/10]" : "aspect-[1/0.9]"}`}
      style={compact ? { maxWidth: "calc(clamp(130px, 27svh, 300px) * 16 / 10)" } : undefined}
    >
      <div className="blob-1 absolute inset-[4%_0%_0%_2%] border-[3px] border-dashed border-violet/35" aria-hidden="true" />
      <div className="blob-1 absolute inset-[7%_3%_3%_5%] overflow-hidden bg-lilac shadow-[0_0_0_8px_#fff,0_30px_60px_-28px_rgba(95,59,181,.6)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="h-full w-full object-cover" width={1200} height={1080} fetchPriority="high" />
      </div>
      <Deco name="sun-with-face" size={256} eager className="right-[0%] top-[-3%] w-[17%] anim-float" />
      <Deco name="butterfly" size={256} eager className="left-[-2%] top-[30%] w-[11%] anim-flutter" />
      <Deco name="tulip" size={256} eager className="bottom-[-2%] left-[4%] w-[13%] anim-sway" />
      <Deco name="hibiscus" size={256} eager className="bottom-[-1%] right-[4%] w-[12%] anim-sway delay-2" />
      <Daisy size="10%" className="absolute bottom-[4%] left-[16%] anim-sway delay-1" />
    </div>
  );
}
