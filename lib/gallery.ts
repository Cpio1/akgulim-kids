import fs from "node:fs";
import path from "node:path";
import { galleryConfig, type GalleryPhoto } from "@/data/gallery";

const EXT = /\.(jpe?g|png|webp|avif)$/i;

/**
 * Читает папку public/images/gallery во время сборки (статический экспорт).
 * Возвращает пути без basePath — он добавляется на клиенте через asset().
 */
export function getGalleryPhotos(): GalleryPhoto[] {
  const dir = path.join(process.cwd(), "public", "images", "gallery");
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir).filter((f) => EXT.test(f) && !f.startsWith("."));
  } catch {
    return [];
  }
  return files
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .slice(0, galleryConfig.maxPhotos)
    .map((file) => ({
      file,
      src: `/images/gallery/${encodeURIComponent(file)}`,
      caption: galleryConfig.captions[file],
      focus: galleryConfig.focus[file],
    }));
}
