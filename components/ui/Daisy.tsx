import type { CSSProperties } from "react";

type DaisyProps = {
  size?: number | string;
  className?: string;
  style?: CSSProperties;
  petals?: number;
  /** Цвет лепестков (по умолчанию белый — символ «Ақ гүлім») */
  petalColor?: string;
  /** Цвет обводки лепестков */
  stroke?: string;
  center?: string;
  /** Не рисовать серединку (например, когда в центре отдельная иллюстрация) */
  hollow?: boolean;
  title?: string;
};

/**
 * Белая ромашка — фирменный символ сайта (логотип, favicon, декор).
 * Простая векторная форма, не сложный персонаж.
 */
export function Daisy({
  size = 48,
  className,
  style,
  petals = 12,
  petalColor = "#ffffff",
  stroke = "#d9c6fb",
  center = "#ffd84d",
  hollow = false,
  title,
}: DaisyProps) {
  const step = 360 / petals;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={typeof size === "number" ? size : undefined}
      className={className}
      style={typeof size === "number" ? style : { height: "auto", aspectRatio: "1", ...style }}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <g>
        {Array.from({ length: petals }, (_, i) => (
          <ellipse
            key={i}
            cx="50"
            cy="23"
            rx="9.5"
            ry="21"
            fill={petalColor}
            stroke={stroke}
            strokeWidth="1.6"
            transform={`rotate(${i * step} 50 50)`}
          />
        ))}
      </g>
      {!hollow && (
        <>
          <circle cx="50" cy="50" r="15" fill={center} stroke="#f4b400" strokeWidth="1.6" />
          <circle cx="45" cy="45" r="4" fill="#fff" opacity="0.6" />
        </>
      )}
    </svg>
  );
}

/** Логотип: белая ромашка на фиолетовом круге */
export function LogoMark({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <span
      className={`relative inline-grid shrink-0 place-items-center rounded-full bg-violet shadow-[0_6px_14px_-6px_rgba(95,59,181,.8)] ${className ?? ""}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Daisy size={size * 0.86} stroke="#e9dcff" />
    </span>
  );
}
