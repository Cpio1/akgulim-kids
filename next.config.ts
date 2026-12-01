import type { NextConfig } from "next";

/**
 * basePath для GitHub Pages.
 * - Публикация по адресу https://<user>.github.io/<repo>/ → NEXT_PUBLIC_BASE_PATH="/<repo>"
 *   (в GitHub Actions значение подставляется автоматически из actions/configure-pages).
 * - Собственный домен, Vercel или свой хостинг → переменная пустая, префикса нет.
 */
const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim();
const basePath = rawBasePath && rawBasePath !== "/" ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
