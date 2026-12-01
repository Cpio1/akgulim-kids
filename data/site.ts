/**
 * Главный конфигурационный файл детского сада «Ақ гүлім».
 * Все контактные данные, ссылки, изображения и настройки разделов редактируются здесь.
 * Тексты на казахском и русском языках находятся в data/translations.ts.
 */

const phoneDigits = "77053100407";
const email = "kymbat.daiyr77@mail.ru";
const instagramHandle = "akgulim_bobekzhai_balabaksha";

/** Адрес для поиска на карте (без выдуманных координат — только поиск по адресу). */
const mapQuery = "Түрген ауылы, Мосягина көшесі, 41, Еңбекшіқазақ ауданы";

export const site = {
  /** Адрес опубликованного сайта (для Open Graph). Задаётся переменной NEXT_PUBLIC_SITE_URL. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ""),

  contacts: {
    phoneDisplay: "+7 705 310 04 07",
    phoneHref: `tel:+${phoneDigits}`,
    whatsappHref: `https://wa.me/${phoneDigits}`,
    email,
    emailHref: `mailto:${email}`,
    instagramHandle: `@${instagramHandle}`,
    instagramHref: `https://www.instagram.com/${instagramHandle}/`,
    mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
    hours: "07:30–18:00",
  },

  facts: {
    groups: 3,
    ageFrom: 2,
    ageTo: 5,
    meals: 4,
  },

  hero: {
    /**
     * Реальная фотография для главного экрана.
     * Положите файл, например, в public/images/main-page.webp и укажите здесь:
     *   photo: "/images/main-page.webp"
     * Пока значение null — показывается мультяшная композиция «Цветочная поляна».
     */
    photo: null as string | null,
  },

  documents: {
    /**
     * Ссылка на папку с документами (Google Drive, Облако Mail.ru и т.п.).
     * Пока строка пустая — кнопка «Құжаттарды ашу / Открыть документы» не показывается.
     * Пример: "https://drive.google.com/drive/folders/XXXXXXXX"
     */
    url: "",
  },

  /** Цвет и иллюстрации карточек групп (тексты групп — в translations.ts) */
  groups: [
    { theme: "lilac", images: ["rabbit", "blossom", "butterfly"] },
    { theme: "sun", images: ["baby-chick", "sunflower", "honeybee"] },
    { theme: "pink", images: ["teddy-bear", "tulip", "lady-beetle"] },
  ] as const,

  /** Иллюстрации карточек питания (названия приёмов пищи — в translations.ts) */
  meals: [
    { theme: "sun", images: ["bowl-with-spoon", "glass-of-milk", "strawberry"] },
    { theme: "pink", images: ["red-apple", "banana", "grapes"] },
    { theme: "lilac", images: ["pot-of-food", "bread", "carrot"] },
    { theme: "mint", images: ["pancakes", "teapot", "pear"] },
  ] as const,
} as const;

export type Theme = "lilac" | "sun" | "pink" | "mint";
