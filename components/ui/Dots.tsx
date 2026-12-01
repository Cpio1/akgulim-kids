"use client";

type DotsProps = {
  count: number;
  active: number;
  onSelect: (i: number) => void;
  label: (i: number) => string;
  tone?: "light" | "violet";
  className?: string;
};

/** Индикаторы карусели */
export function Dots({ count, active, onSelect, label, tone = "light", className = "" }: DotsProps) {
  if (count < 2) return null;
  return (
    <div className={`flex items-center justify-center gap-1 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={label(i)}
          aria-current={i === active ? "true" : undefined}
          className="grid h-8 min-w-8 place-items-center rounded-full"
        >
          <span
            className={`block h-2.5 rounded-full transition-all duration-300 ${
              i === active
                ? `w-7 ${tone === "violet" ? "bg-sun" : "bg-violet"}`
                : `w-2.5 ${tone === "violet" ? "bg-white/55" : "bg-violet/30"}`
            }`}
          />
        </button>
      ))}
    </div>
  );
}
