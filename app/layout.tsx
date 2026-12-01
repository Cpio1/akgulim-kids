import type { Metadata, Viewport } from "next";
import "./globals.css";
import { translations, DEFAULT_LANG, LANG_STORAGE_KEY } from "@/data/translations";
import { site } from "@/data/site";

const t = translations[DEFAULT_LANG];
const ru = translations.ru;

export const metadata: Metadata = {
  // metadataBase — только origin: basePath Next.js добавляет к путям сам
  ...(site.url ? { metadataBase: new URL(new URL(site.url).origin) } : {}),
  title: t.meta.title,
  description: t.meta.description,
  applicationName: "Ақ гүлім",
  keywords: [
    "Ақ гүлім",
    "балабақша",
    "бөбек-жай",
    "Түрген",
    "Еңбекшіқазақ ауданы",
    "ясли-сад",
    "детский сад Турген",
  ],
  alternates: site.url ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    siteName: t.brand.fullName,
    title: t.meta.title,
    description: t.meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.title,
    description: ru.meta.description,
  },
  formatDetection: { telephone: true, email: true, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8054d8",
  colorScheme: "light",
};

/** Выставляет язык и класс js до отрисовки, чтобы не было мигания */
const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var l=localStorage.getItem('${LANG_STORAGE_KEY}');if(l==='ru'||l==='kk')d.lang=l;}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={DEFAULT_LANG} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light only" />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
