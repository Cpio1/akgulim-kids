/**
 * Настройки галереи.
 *
 * КАК ДОБАВИТЬ ФОТОГРАФИИ:
 *   1. Скопируйте фотографии в папку public/images/gallery/
 *      (форматы: .jpg, .jpeg, .png, .webp, .avif; рекомендуемый размер — до 1600 px по длинной стороне).
 *   2. Пересоберите сайт (npm run build) или сделайте push в GitHub — галерея подхватит файлы автоматически.
 *   Фото сортируются по имени файла: 01.jpg, 02.jpg, 03.jpg ...
 *
 * Необязательно: подписи к фото на двух языках (ключ — имя файла).
 */
export const galleryConfig = {
  /** Максимальное количество фото в галерее */
  maxPhotos: 80,
  captions: {
    // "01.jpg": { kk: "Мерекелік таңертеңгілік", ru: "Праздничный утренник" },
  } as Record<string, { kk: string; ru: string }>,
};

export type GalleryPhoto = {
  src: string;
  file: string;
  caption?: { kk: string; ru: string };
};
