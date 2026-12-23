/**
 * Главный конфигурационный файл детского сада «Ақ гүлім».
 * Все контактные данные, ссылки, изображения и настройки разделов редактируются здесь.
 * Тексты на казахском и русском языках находятся в data/translations.ts.
 */

const phoneDigits = "77053100407";
const email = "kymbat.daiyr77@mail.ru";
const instagramHandle = "akgulim_bobekzhai_balabaksha";

/**
 * Поиск адреса в 2ГИС: карточки детского сада там пока нет.
 * Написание — как в справочнике 2ГИС («Тургень», «Масягина»), иначе улица не находится.
 * Когда карточка появится, замените ссылки в mapHref на неё (https://2gis.kz/almaty/firm/…).
 * Ссылки 2gis.kz на телефоне открываются в приложении 2ГИС, если оно установлено.
 */
const mapQuery = encodeURIComponent("Тургень улица Масягина 41");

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
    mapHref: {
      kk: `https://2gis.kz/kk/almaty/search/${mapQuery}`,
      ru: `https://2gis.kz/almaty/search/${mapQuery}`,
    },
    hours: "07:30–18:00",
  },

  facts: {
    groups: 3,
    ageFrom: 2,
    ageTo: 5,
    meals: 4,
  },

  hero: {
    /** Фотография главного экрана (null — показать рисованную композицию «Цветочная поляна») */
    photo: "/images/main-page.webp" as string | null,
  },

  about: {
    /** Фотография раздела «О нас» */
    photo: "/images/main-page2.webp",
  },

  clubs: {
    /** Фотография раздела «Хореография» */
    photo: "/images/gallery/image1.webp",
  },

  documents: {
    /** Папка с документами в Облаке Mail.ru (открывается в новой вкладке) */
    url: "https://cloud.mail.ru/public/7o9j/fzxtW43yV",
  },

  /** Цвет и иллюстрации карточек групп (тексты групп — в translations.ts) */
  groups: [
    { theme: "lilac", images: ["teddy-bear", "blossom", "butterfly"] },
    { theme: "sun", images: ["baby-chick", "sunflower", "honeybee"] },
    { theme: "pink", images: ["foal", "tulip", "lady-beetle"] },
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
