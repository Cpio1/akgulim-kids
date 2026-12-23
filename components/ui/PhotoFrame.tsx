import type { CSSProperties } from "react";
import { asset } from "@/lib/asset";
import { Daisy } from "./Daisy";
import { Deco } from "./Deco";

type Props = {
  /** Путь от public, например "/images/main-page2.webp" */
  src: string;
  alt: string;
  /** Класс пропорций и точки фокуса кадра */
  imgClassName?: string;
  /** Декор в левом верхнем углу */
  accent?: string;
  className?: string;
  style?: CSSProperties;
};

/** Фотография в скруглённой рамке цветов сайта с цветами и бабочкой по углам */
export function PhotoFrame({ src, alt, imgClassName = "aspect-[4/3]", accent = "honeybee", className = "", style }: Props) {
  return (
    <div className={`relative mx-auto w-full select-none ${className}`} style={style}>
      <div className="rounded-[1.7rem] bg-[linear-gradient(135deg,#8054d8_0%,#f58db5_55%,#ffd84d_100%)] p-1 shadow-[0_30px_60px_-30px_rgba(128,84,216,.7)] lg:rounded-[2.6rem] lg:p-1.5">
        <div className="rounded-[1.45rem] bg-white p-1 lg:rounded-[2.25rem] lg:p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(src)}
            alt={alt}
            width={1280}
            height={960}
            loading="lazy"
            draggable={false}
            className={`block h-auto w-full rounded-[1.2rem] object-cover lg:rounded-[1.75rem] ${imgClassName}`}
          />
        </div>
      </div>
      <Deco name={accent} size={256} className="left-[-3%] top-[-3%] w-[12%] anim-float lg:top-[-6%]" />
      <Deco name="butterfly" size={256} className="right-[-3%] top-[-2%] w-[11%] anim-flutter lg:top-[-5%]" />
      <Daisy size="11%" className="absolute bottom-[-4%] left-[-3%] anim-sway" />
      <Deco name="tulip" size={256} className="bottom-[-4%] right-[-3%] w-[11%] anim-sway delay-1" />
    </div>
  );
}
