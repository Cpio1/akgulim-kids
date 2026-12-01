import { deco } from "@/lib/asset";

type DecoProps = {
  /** Имя файла из public/images/decorations без расширения */
  name: string;
  className?: string;
  size?: number;
  /** Первый экран — загружать сразу */
  eager?: boolean;
};

/** Небольшая декоративная иллюстрация: не перехватывает клики и скрыта от скринридеров */
export function Deco({ name, className = "", size = 64, eager = false }: DecoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={deco(name)}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`deco ${className}`}
    />
  );
}

/** Иллюстрация с осмысленным alt-текстом (часть контента) */
export function Illustration({
  name,
  alt,
  className = "",
  size = 128,
  eager = false,
}: {
  name: string;
  alt: string;
  className?: string;
  size?: number;
  eager?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={deco(name)}
      alt={alt}
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`select-none ${className}`}
    />
  );
}
