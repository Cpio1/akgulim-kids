/**
 * Волнистый разделитель, рисуется у верхнего края секции цветом предыдущей секции.
 */
export function Wave({
  color,
  variant = 1,
  className = "",
}: {
  color: string;
  variant?: 1 | 2 | 3;
  className?: string;
}) {
  const paths = {
    1: "M0,0 L1440,0 L1440,38 C1300,78 1150,8 980,34 C820,58 700,82 540,52 C380,22 250,70 120,58 C70,54 30,44 0,36 Z",
    2: "M0,0 L1440,0 L1440,50 C1320,20 1200,72 1060,58 C900,42 820,8 660,26 C500,44 420,80 260,66 C150,56 70,30 0,46 Z",
    3: "M0,0 L1440,0 L1440,30 C1340,64 1220,64 1100,44 C960,20 860,62 720,62 C580,62 470,18 330,30 C210,40 100,72 0,52 Z",
  } as const;
  return (
    <svg
      className={`pointer-events-none absolute inset-x-0 top-0 z-0 block w-full ${className}`}
      style={{ height: "var(--wave-h)" }}
      viewBox="0 0 1440 84"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[variant]} fill={color} />
    </svg>
  );
}
