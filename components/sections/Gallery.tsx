"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useI18n } from "@/components/LanguageProvider";
import type { GalleryPhoto } from "@/data/gallery";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { Daisy } from "@/components/ui/Daisy";
import { Deco } from "@/components/ui/Deco";
import { Dots } from "@/components/ui/Dots";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";
import { Lightbox } from "@/components/ui/Lightbox";

const FRAME_SHAPES = [
  "rounded-[2rem_2rem_2rem_0.7rem]",
  "rounded-[2rem_0.7rem_2rem_2rem]",
  "rounded-[0.7rem_2rem_2rem_2rem]",
  "rounded-[2rem_2rem_0.7rem_2rem]",
];

/** Пустое состояние: пока реальных фотографий нет */
function EmptyGallery() {
  const { t } = useI18n();
  const frames = [
    { icon: "camera-with-flash", tone: "bg-sun-soft", rot: "-rotate-6" },
    { icon: "framed-picture", tone: "bg-white", rot: "rotate-3" },
    { icon: "rainbow", tone: "bg-pink-soft", rot: "-rotate-2" },
  ];
  return (
    <div
      data-reveal
      className="mx-auto mt-5 grid max-w-4xl items-center gap-5 rounded-[2.5rem_2.5rem_2.5rem_1rem] bg-white/12 p-4 ring-2 ring-white/25 backdrop-blur-sm sm:p-6 md:grid-cols-[1.1fr_1fr] lg:mt-[clamp(20px,4svh,44px)] lg:gap-8 lg:p-8"
    >
      <div className="flex items-end justify-center gap-2.5 sm:gap-4" aria-hidden="true">
        {frames.map((f, i) => (
          <div
            key={i}
            className={`${f.rot} ${i === 1 ? "w-[34%] -mb-1" : "w-[28%]"} anim-float rounded-2xl bg-white p-1.5 pb-5 shadow-[0_16px_30px_-14px_rgba(0,0,0,.45)] sm:p-2 sm:pb-7`}
            style={{ animationDelay: `${-i * 1.3}s` }}
          >
            <div className={`grid aspect-[4/5] place-items-center rounded-xl ${f.tone} dots-bg`}>
              <Deco name={f.icon} size={128} className="!static w-[60%]" />
            </div>
          </div>
        ))}
      </div>
      <div className="text-center md:text-left">
        <h3 className="title-display text-[1.25rem] text-white sm:text-[1.5rem] lg:text-[1.75rem]">{t.gallery.emptyTitle}</h3>
        <p className="mt-2 text-[0.92rem] leading-relaxed text-white/90 sm:text-base">{t.gallery.emptyText}</p>
        <a
          href={site.contacts.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sun mt-4"
        >
          <InstagramIcon size={20} />
          {t.gallery.instagram}
        </a>
      </div>
    </div>
  );
}

/** Карусель фотографий: на десктопе 4 одинаковых кадра, на мобильных — свайп по одному */
function PhotoCarousel({ photos }: { photos: GalleryPhoto[] }) {
  const { t, lang } = useI18n();
  const trackRef = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const stepRef = useRef(0);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children[0] as HTMLElement | undefined;
    if (!first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = first.offsetWidth + gap;
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
    const total = Math.max(1, Math.ceil(photos.length / perView));
    stepRef.current = step * perView;
    setPages(total);
    const maxScroll = track.scrollWidth - track.clientWidth;
    const p = track.scrollLeft >= maxScroll - 4 ? total - 1 : Math.round(track.scrollLeft / (step * perView));
    setPage(Math.min(total - 1, Math.max(0, p)));
  }, [photos.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          measure();
        });
    };
    onScroll();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [measure]);

  const goToPage = (p: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = Math.min(pages - 1, Math.max(0, p));
    track.scrollTo({ left: stepRef.current * target, behavior: reduce ? "auto" : "smooth" });
  };

  const altFor = (i: number) => photos[i].caption?.[lang] ?? `${t.gallery.photoAlt} ${i + 1}`;

  return (
    <div data-reveal className="relative mt-5 lg:mt-[clamp(20px,4svh,44px)]">
      <ul
        ref={trackRef}
        className="snap-track -mx-[clamp(16px,4vw,48px)] gap-3 px-[clamp(16px,4vw,48px)] py-2 [scroll-padding-inline:clamp(16px,4vw,48px)] sm:gap-4 lg:-mx-2 lg:gap-5 lg:px-2 lg:[scroll-padding-inline:0.5rem]"
        aria-label={t.gallery.title}
      >
        {photos.map((p, i) => (
          <li
            key={p.file}
            className="w-[82%] [scroll-snap-align:start] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3*1.25rem)/4)]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className={`group relative block aspect-[4/3] w-full overflow-hidden bg-lilac ring-4 ring-white/90 shadow-[0_18px_34px_-20px_rgba(0,0,0,.6)] ${FRAME_SHAPES[i % 4]}`}
              aria-label={`${t.gallery.open}: ${altFor(i)}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(p.src)}
                alt={altFor(i)}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                style={p.focus ? { objectPosition: p.focus } : undefined}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-violet opacity-90 shadow transition-opacity group-hover:opacity-100">
                <Expand size={17} aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => goToPage(page - 1)}
          disabled={page === 0}
          aria-label={t.gallery.prev}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-violet shadow-[0_4px_0_rgba(0,0,0,.15)] transition disabled:opacity-40"
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        {pages <= 6 ? (
          <Dots count={pages} active={page} onSelect={goToPage} label={(i) => `${t.gallery.slide} ${i + 1}`} tone="violet" />
        ) : (
          <span className="min-w-16 text-center font-black text-white" aria-live="polite">
            {page + 1} / {pages}
          </span>
        )}
        <button
          type="button"
          onClick={() => goToPage(page + 1)}
          disabled={page >= pages - 1}
          aria-label={t.gallery.next}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-violet shadow-[0_4px_0_rgba(0,0,0,.15)] transition disabled:opacity-40"
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      {openIndex !== null && (
        <Lightbox
          photos={photos.map((p, i) => ({ src: asset(p.src), alt: altFor(i) }))}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}

export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const { t } = useI18n();
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="section section--screen on-violet bg-[linear-gradient(160deg,#8b5fe0_0%,#7447cf_55%,#6a3fc4_100%)]"
    >
      <Wave color="#e9f9ec" variant={2} />
      <div className="deco-layer">
        <div className="dots-bg-light absolute inset-0" />
        <div className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-pink/40 blur-3xl" />
        <div className="absolute -right-24 bottom-6 h-80 w-80 rounded-full bg-sun/25 blur-3xl" />
        <Daisy size={40} className="absolute left-[4%] top-[18%] anim-spin-slow" />
        <Daisy size={26} className="absolute right-[6%] top-[22%] anim-sway" />
        <Daisy size={30} className="absolute bottom-[8%] right-[12%] anim-sway delay-2" />
        <Daisy size={20} className="absolute bottom-[12%] left-[10%] anim-sway delay-1" />
        <Deco name="butterfly" size={96} className="anim-flutter right-[3%] bottom-[22%] hidden w-12 lg:block" />
        <Deco name="glowing-star" size={64} className="anim-twinkle left-[14%] top-[12%] w-7 lg:w-8" />
        <Deco name="sparkles" size={64} className="anim-twinkle delay-2 right-[18%] top-[10%] hidden w-8 lg:block" />
      </div>

      <div className="container-x relative">
        <SectionHeading id="gallery-title" eyebrow={t.gallery.eyebrow} title={t.gallery.title} tone="violet" />
        {photos.length > 0 ? <PhotoCarousel photos={photos} /> : <EmptyGallery />}
      </div>
    </section>
  );
}
