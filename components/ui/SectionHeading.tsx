import { Daisy } from "./Daisy";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  tone?: "light" | "violet";
  className?: string;
};

/** Заголовок раздела: рукописная надпись с ромашкой + выразительный заголовок */
export function SectionHeading({ id, eyebrow, title, text, align = "center", tone = "light", className = "" }: Props) {
  const onDark = tone === "violet";
  return (
    <div
      data-reveal
      className={`${align === "center" ? "mx-auto text-center" : "text-left"} max-w-3xl ${className}`}
    >
      <p
        className={`text-hand inline-flex items-center gap-1.5 text-[1.35rem] leading-none sm:text-[1.6rem] ${
          onDark ? "text-sun" : "text-violet"
        }`}
      >
        <Daisy size={22} className="anim-spin-slow" />
        {eyebrow}
      </p>
      <h2 id={id} className={`h-section mt-1.5 text-balance ${onDark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {text && (
        <p
          className={`mt-2 text-pretty text-[0.98rem] leading-relaxed sm:text-[1.05rem] ${
            onDark ? "text-white/90" : "text-ink-soft"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
