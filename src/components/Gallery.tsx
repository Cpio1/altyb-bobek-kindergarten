"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Expand, ImageIcon, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { media, type MediaImage } from "@/lib/media";
import { Reveal, SectionHeading } from "./ui";
import { Cloud, Heart, Rainbow, Sparkle, Star } from "./decor/Shapes";

const PAGE = 12;
const photos = media.gallery;

/* ——— Лайтбокс ——— */
function Lightbox({ index, onClose, onIndex }: { index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const { t } = useI18n();
  const total = photos.length;
  const photo = photos[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const prev = useCallback(() => onIndex((index - 1 + total) % total), [index, total, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % total), [index, total, onIndex]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  // предзагрузка соседних фото
  const neighbours = total > 1 ? [photos[(index + 1) % total], photos[(index - 1 + total) % total]] : [];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.viewer}
      className="fixed inset-0 z-[100] flex flex-col bg-[#16181d]/95 text-white backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between gap-3 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5">
        <span className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-extrabold" aria-live="polite">
          {t.gallery.photo} {t.gallery.counter(index + 1, total)}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="grid size-12 place-items-center rounded-full bg-white/12 hover:bg-white/20"
        >
          <X className="size-6" aria-hidden />
        </button>
      </div>

      <div
        className="relative mx-auto my-3 w-full flex-1 touch-pan-y px-2 sm:px-20"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)();
          else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) onClose();
        }}
      >
        <div className="relative size-full">
          <Image
            key={photo.src}
            src={photo.src}
            alt={`${t.gallery.photo} ${index + 1}`}
            fill
            sizes="100vw"
            quality={80}
            className="object-contain select-none"
            draggable={false}
            priority
          />
        </div>
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={t.gallery.prev}
              className="absolute top-1/2 left-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/14 hover:bg-white/25 max-sm:top-auto max-sm:bottom-2 max-sm:translate-y-0 sm:left-4"
            >
              <ChevronLeft className="size-7" aria-hidden />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t.gallery.next}
              className="absolute top-1/2 right-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/14 hover:bg-white/25 max-sm:top-auto max-sm:bottom-2 max-sm:translate-y-0 sm:right-4"
            >
              <ChevronRight className="size-7" aria-hidden />
            </button>
          </>
        )}
      </div>
      <div aria-hidden className="hidden">
        {neighbours.map((p) => (
          <Image key={p.src} src={p.src} alt="" width={p.width} height={p.height} sizes="100vw" quality={80} />
        ))}
      </div>
      <p className="pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center text-xs font-bold text-white/60 sm:hidden">
        {t.gallery.swipe}
      </p>
    </div>
  );
}

function Thumb({ p, i, onOpen, sizes }: { p: MediaImage; i: number; onOpen: (i: number) => void; sizes: string }) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={() => onOpen(i)}
      aria-label={`${t.gallery.open} ${i + 1}`}
      className="group relative block w-full overflow-hidden rounded-[22px] bg-sky-50 shadow-[0_12px_26px_-20px_rgba(43,45,51,.6)]"
      style={{ aspectRatio: `${p.width} / ${p.height}` }}
    >
      <Image
        src={p.src}
        alt={`${t.gallery.photo} ${i + 1}`}
        fill
        sizes={sizes}
        quality={70}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <Expand className="size-4" aria-hidden />
      </span>
    </button>
  );
}

export function Gallery() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const pages = Math.ceil(photos.length / PAGE);
  const visible = photos.slice(page * PAGE, page * PAGE + PAGE);
  const gridRef = useRef<HTMLDivElement>(null);

  const goPage = (p: number) => {
    setPage(p);
    requestAnimationFrame(() => document.getElementById("gallery")?.scrollIntoView({ block: "start" }));
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative isolate overflow-x-clip bg-sky-50 py-[var(--section-y)]">
      <Cloud className="absolute top-6 right-[8%] -z-10 w-16 text-white" />
      <Rainbow className="absolute bottom-6 left-[3%] -z-10 w-14 opacity-80 max-md:hidden" />
      {/* мелкие фигурки только на фоне — фотографии всегда поверх них */}
      <Sparkle className="absolute top-[4.5rem] right-[24%] -z-10 w-4 text-sky-400 max-sm:hidden" />
      <Star className="absolute top-10 left-[46%] -z-10 w-3.5 text-peach-400" />
      <Cloud className="absolute bottom-[18%] right-[1.5%] -z-10 w-12 text-white max-xl:hidden" />
      <Heart className="absolute top-[40%] left-[1.5%] -z-10 w-3.5 text-peach-200 max-xl:hidden" />

      <div className="wrap">
        <SectionHeading
          id="gallery-title"
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          lead={t.gallery.lead}
          tone="sky"
          decor={<Heart className="absolute -top-1 -right-6 w-4 text-peach-400" />}
        />

        {photos.length === 0 ? (
          <Reveal className="mt-[clamp(1.25rem,3dvh,2rem)]">
            <div className="relative flex flex-col items-center gap-5 rounded-[32px] border-2 border-dashed border-sky-200 bg-white/70 px-5 py-8 text-center sm:flex-row sm:text-left lg:px-10">
              <div aria-hidden className="relative h-24 w-36 shrink-0">
                {["-rotate-6 bg-peach-100", "rotate-3 bg-mint-100", "-rotate-1 bg-gold-100"].map((c, i) => (
                  <span
                    key={i}
                    className={`absolute inset-0 grid place-items-center rounded-2xl border-[6px] border-white shadow-md ${c}`}
                    style={{ transform: `translate(${(i - 1) * 10}px, ${(1 - i) * 4}px)` }}
                  >
                    {i === 2 && <ImageIcon className="size-8 text-gold-500" />}
                  </span>
                ))}
              </div>
              <div>
                <h3 className="text-xl font-black">{t.gallery.emptyTitle}</h3>
                <p className="mt-1 text-ink-soft">{t.gallery.emptyText}</p>
              </div>
              <Sparkle className="absolute top-4 right-5 w-5 text-sky-400" />
            </div>
          </Reveal>
        ) : (
          <>
            {/* Desktop/tablet: «кирпичная» сетка без обрезки пропорций */}
            <div ref={gridRef} className="mt-[clamp(1.25rem,3dvh,2rem)] hidden columns-2 gap-4 sm:block lg:columns-3 xl:columns-4">
              {visible.map((p, k) => (
                <div key={p.src} className="mb-4 break-inside-avoid">
                  <Thumb p={p} i={page * PAGE + k} onOpen={setOpen} sizes="(min-width: 1280px) 290px, (min-width: 1024px) 380px, 50vw" />
                </div>
              ))}
            </div>
            {pages > 1 && (
              <nav aria-label={t.gallery.pagination} className="mt-4 hidden justify-center gap-2 sm:flex">
                {Array.from({ length: pages }).map((_, p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => goPage(p)}
                    aria-current={p === page ? "page" : undefined}
                    aria-label={`${t.gallery.page} ${p + 1}`}
                    className={`grid size-11 place-items-center rounded-full font-extrabold transition-colors ${
                      p === page ? "bg-ink text-white" : "bg-white text-ink hover:bg-sky-100"
                    }`}
                  >
                    {p + 1}
                  </button>
                ))}
              </nav>
            )}

            {/* Mobile: горизонтальная лента со свайпом, фото целиком */}
            <MobileStrip onOpen={setOpen} />
          </>
        )}
      </div>

      {open !== null && createPortal(<Lightbox index={open} onIndex={setOpen} onClose={() => setOpen(null)} />, document.body)}
      <Star className="absolute top-1/2 right-2 -z-10 w-4 text-gold-300" />
    </section>
  );
}

function MobileStrip({ onOpen }: { onOpen: (i: number) => void }) {
  const { t } = useI18n();
  const ref = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setCurrent(Number((e.target as HTMLElement).dataset.i)));
      },
      { root, threshold: 0.6 },
    );
    root.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mt-4 sm:hidden">
      <ul
        ref={ref}
        aria-label={t.gallery.swipe}
        className="no-scrollbar -mx-[var(--gutter)] flex items-start snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 [--strip-h:min(calc((100vw-2*var(--gutter)-24px)*0.75),46dvh,360px)]"
      >
        {/* единая высота ленты: горизонтальные и вертикальные фото без пустых полей, пропорции сохраняются */}
        {photos.map((p, i) => (
          <li
            key={p.src}
            data-i={i}
            className="shrink-0 snap-start"
            style={{ width: `calc(var(--strip-h) * ${(p.width / p.height).toFixed(4)})` }}
          >
            <Thumb p={p} i={i} onOpen={onOpen} sizes="88vw" />
          </li>
        ))}
      </ul>
      <p className="mt-2 text-center text-sm font-extrabold text-sky-800" aria-hidden>
        {t.gallery.counter(current + 1, photos.length)}
      </p>
    </div>
  );
}
