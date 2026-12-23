# «Ақ гүлім» — сайт бөбек-жай балабақшасы

Статический двуязычный (қазақша / русский) лендинг ясли-сада «Ақ гүлім» в стиле «Цветочная страна».
Next.js (App Router) + TypeScript + Tailwind CSS, полностью статический экспорт: GitHub Pages, Vercel или любой хостинг.

## Быстрый старт

```bash
npm install
npm run dev        # разработка: http://localhost:3000
npm run build      # статический сайт в папке out/
npm start          # локальный просмотр готовой папки out/
```

Требуется Node.js 20.9+.

## Что где редактировать

| Что | Файл |
| --- | --- |
| Телефон, e-mail, Instagram, WhatsApp, режим работы, карта | `data/site.ts` → `contacts` |
| Ссылка на папку с документами (Google Drive / Облако Mail.ru) | `data/site.ts` → `documents.url` |
| Реальная фотография для главного экрана | `data/site.ts` → `hero.photo` |
| Цвета и картинки карточек групп и питания | `data/site.ts` → `groups`, `meals` |
| **Все тексты** (названия групп, приёмов пищи, кружков и т.д.) на двух языках | `data/translations.ts` |
| Фото разделов «О нас» и «Хореография» | `data/site.ts` → `about.photo`, `clubs.photo` |
| Подписи к фото галереи и точка фокуса кадра | `data/gallery.ts` |

### Документы
Укажите ссылку в `data/site.ts`:

```ts
documents: { url: "https://drive.google.com/drive/folders/..." },
```

После этого в разделе «Құжаттар / Документы» появится большая кнопка «Құжаттарды ашу / Открыть документы» (открывается в новой вкладке). Пока ссылка пустая, кнопки нет.

### Галерея
1. Положите фотографии в `public/images/gallery/` (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, желательно до 1600 px по длинной стороне).
2. Соберите сайт заново (`npm run build`) или отправьте изменения в GitHub — галерея подключит файлы автоматически.

Порядок — по имени файла (`01.jpg`, `02.jpg`, …). Пока фотографий нет, показывается аккуратное пустое состояние со ссылкой на Instagram.

### Фото на главном экране
Положите файл, например `public/images/main-page.webp`, и укажите в `data/site.ts`:

```ts
hero: { photo: "/images/main-page.webp" },
```

Фото появится в рамке вместо мультяшной композиции.

## Публикация

### GitHub Pages
1. Создайте репозиторий и отправьте код в ветку `main`.
2. В репозитории: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` соберёт сайт и опубликует его (запускается при push в `main` или вручную — Actions → Deploy to GitHub Pages → Run workflow).

Сайт публикуется на собственном домене https://akgulim-kids.edu.kz/ и собирается без `basePath`. Все пути к файлам из `public/` формируются через `asset()` из `lib/asset.ts`.

**Свой домен:** укажите его в Settings → Pages → Custom domain и настройте DNS по инструкции GitHub. При деплое через Actions действует домен из настроек репозитория; при смене домена обновите также `public/CNAME` и `NEXT_PUBLIC_SITE_URL` в `.github/workflows/deploy.yml`.

### Vercel
Импортируйте репозиторий: настройки по умолчанию подходят, переменные окружения не нужны.

### Свой хостинг
Выполните `npm run build` и загрузите содержимое папки `out/` в корень сайта.
Если сайт будет открываться из подпапки, соберите так: `NEXT_PUBLIC_BASE_PATH=/podpapka npm run build`.
Для корректных ссылок Open Graph укажите адрес: `NEXT_PUBLIC_SITE_URL=https://ваш-домен.kz npm run build`.

## Структура

```
app/                  layout, page, глобальные стили, локальные шрифты, favicon, OG-картинка
components/layout/    шапка, переключатель языка, подвал
components/sections/  разделы: Hero, About, Groups, Nutrition, Clubs, ParentsSection, Gallery, Documents, Contacts
components/ui/        ромашка-логотип, волны, декор, lightbox, карусель
data/                 site.ts (данные), translations.ts (тексты KZ/RU), gallery.ts
lib/                  asset.ts (basePath), gallery.ts (чтение папки галереи при сборке)
public/images/        decorations/ (иллюстрации), main-page*.webp (главная и «О нас»), gallery/ (фото сада)
public/fonts/         Nunito, Caveat (woff2, с полной поддержкой казахской кириллицы)
```

## Особенности
- Казахский язык по умолчанию, переключатель KZ / RU, выбранный язык сохраняется в `localStorage`.
- Только светлая тема (`color-scheme: light`): системная тёмная тема на сайт не влияет.
- Отдельные композиции для десктопа и мобильных; секции рассчитаны на высоту экрана с учётом фиксированной шапки (`--header-h`, `svh`, `scroll-padding-top`).
- Анимации отключаются при `prefers-reduced-motion`.

## Лицензии материалов
- Иллюстрации: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (3D), лицензия MIT. Жеребёнок (`foal.webp`) нарисован отдельно для сайта. Текст лицензии: `public/images/decorations/LICENSE-fluentui-emoji.txt`. Ромашки, волны и холмы — простые векторные формы, нарисованные в коде.
- Шрифты: Nunito и Caveat, SIL Open Font License 1.1 (`public/fonts/OFL-*.txt`).
- Иллюстрации не являются фотографиями детского сада.
