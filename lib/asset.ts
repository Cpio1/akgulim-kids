/**
 * Единый механизм формирования путей к файлам из /public с учётом basePath.
 * asset("/images/decorations/butterfly.webp") →
 *   "/images/..."           (собственный домен / Vercel)
 *   "/repo-name/images/..." (GitHub Pages по адресу репозитория)
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

/** Путь к декоративной иллюстрации из public/images/decorations */
export function deco(name: string): string {
  return asset(`/images/decorations/${name}.webp`);
}
