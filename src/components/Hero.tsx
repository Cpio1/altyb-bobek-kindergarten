"use client";

import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { media } from "@/lib/media";
import { site } from "@/lib/site";
import { scrollToSection } from "@/lib/sections";
import { Cloud, Flower, KindergartenScene, Rainbow, Sparkle, Squiggle, Star, Sun } from "./decor/Shapes";

// Для настоящей фотографии — мягкий «скруглённый квадрат», чтобы не срезать детей по краям;
// для иллюстрации остаётся прежняя «капля».
const photoShape = "rounded-[30px_40px_32px_44px] sm:rounded-[44px_60px_46px_64px]";
const blobShape = "rounded-[44%_56%_46%_54%/52%_48%_52%_48%]";

function HeroVisual() {
  const { t } = useI18n();
  const hasPhoto = Boolean(media.hero);
  return (
    <div className="relative mx-auto w-full max-w-[min(100%,560px)] lg:max-w-none">
      {/* декоративная подложка-«солнечная» волна */}
      <div
        aria-hidden
        className={`absolute rotate-[-3deg] bg-gold-300 ${
          hasPhoto ? `-inset-1.5 sm:-inset-2.5 ${photoShape}` : `-inset-2 rounded-[46%_54%_42%_58%/55%_45%_55%_45%] sm:-inset-3`
        }`}
      />
      <div
        aria-hidden
        className={`absolute -inset-1 translate-x-2 translate-y-2 rotate-[2deg] border-[2.5px] border-dashed border-ink/25 ${
          hasPhoto ? photoShape : "rounded-[54%_46%_58%_42%/45%_55%_45%_55%]"
        }`}
      />
      <div
        className={`relative aspect-[4/3] overflow-hidden bg-sky-100 shadow-[0_24px_50px_-28px_rgba(43,45,51,.55)] ${
          hasPhoto
            ? `${photoShape} max-lg:h-[clamp(140px,26dvh,340px)] max-lg:w-full max-lg:aspect-auto`
            : `${blobShape} max-lg:h-[clamp(96px,24dvh,340px)] max-lg:w-full max-lg:aspect-auto`
        }`}
      >
        {media.hero ? (
          <Image
            src={media.hero.src}
            alt={t.hero.photoAlt}
            fill
            priority
            sizes="(min-width: 1024px) 560px, 92vw"
            quality={80}
            className="object-cover"
            style={{ objectPosition: "50% 48%" }}
          />
        ) : (
          <KindergartenScene className="absolute inset-0 size-full" title={t.hero.illustrationAlt} />
        )}
      </div>

      {/* маленькие фигурки вокруг фото — за краем, чтобы не закрывать детей */}
      <Sun className="absolute -top-6 -right-3 w-11 animate-spin-slow text-gold-400 sm:w-14 lg:-top-9 lg:-right-6" />
      <Cloud className="absolute -top-5 left-[8%] w-12 animate-drift text-white drop-shadow-[0_4px_6px_rgba(105,183,232,.35)] sm:-top-7 sm:w-16" />
      <Cloud className="absolute top-[40%] -left-12 hidden w-10 text-white drop-shadow-[0_4px_6px_rgba(105,183,232,.35)] lg:block" />
      <Rainbow className="absolute -bottom-6 -left-4 w-11 sm:-left-6 sm:w-14" />
      <Star className="absolute top-[22%] -right-4 w-4 animate-float text-peach-400 sm:-right-6 sm:w-5" />
      <Star className="absolute -bottom-6 left-[22%] hidden w-3.5 text-sky-400 sm:block" />
      <Sparkle className="absolute -top-4 left-[42%] w-3.5 text-sky-400 sm:-top-6 sm:w-4" />
      <Flower className="absolute right-[8%] -bottom-6 w-6 animate-wiggle text-mint-400 sm:w-7" />

      {/* стикер с режимом работы */}
      <div className="absolute -bottom-4 right-[24%] hidden rotate-[-4deg] items-center gap-1.5 rounded-2xl bg-white px-3 py-2 text-sm font-extrabold shadow-[0_8px_20px_-10px_rgba(43,45,51,.5)] sm:flex lg:-bottom-5">
        <Clock className="size-4 text-sky-600" aria-hidden />
        {site.hours}
      </div>
    </div>
  );
}

const statTone = ["bg-sky-100 text-sky-800", "bg-peach-100 text-peach-800", "bg-mint-100 text-mint-800"];
const statShape = [
  "rounded-[18px_18px_18px_6px]",
  "rounded-[22px]",
  "rounded-[18px_6px_18px_18px]",
];

export function Hero() {
  const { t } = useI18n();
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-x-clip pt-[var(--header-h)] supports-[height:100dvh]:min-h-dvh"
    >
      {/* фон: небо + мягкая волна снизу */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_80%_0%,#d9effa_0%,#fffbf2_55%)]" />
      <svg aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-16 w-full text-gold-50 sm:h-24" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0 70c180-50 360-50 540-10s360 50 540 0 270-40 360-20v80H0Z" fill="currentColor" />
      </svg>
      <Cloud className="absolute top-[calc(var(--header-h)+14px)] left-[46%] -z-10 hidden w-16 text-white lg:block" />
      <Squiggle className="absolute bottom-[12%] left-[3%] -z-10 hidden w-20 text-sky-200 lg:block" />

      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-[clamp(0.6rem,2.2dvh,2rem)] py-[clamp(0.6rem,2.2dvh,3rem)] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1"
        >
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[0.8rem] font-extrabold text-ink-soft shadow-[inset_0_0_0_1.5px_rgba(43,45,51,.08)] max-sm:[@media(max-height:760px)]:hidden sm:text-sm">
            <MapPin className="size-3.5 shrink-0 text-peach-400" aria-hidden />
            <span className="truncate">{t.hero.badge}</span>
          </span>

          <h1 id="hero-title" className="h1 mt-[clamp(0.5rem,1.6dvh,1rem)] max-sm:[@media(max-height:760px)]:mt-0">
            <span className="relative block text-gold-500">
              Алтын-Бөбек
              <Sparkle className="absolute -top-1 ml-1 inline-block w-4 text-gold-400 sm:w-5" />
            </span>
            <span className="mt-1 block text-[0.62em] leading-[1.15] font-extrabold text-ink">
              {t.hero.titleLead} <span className="marker">{t.hero.titleAccent}</span>
            </span>
          </h1>

          <p className="lead mt-[clamp(0.4rem,1.4dvh,1rem)] max-w-[34rem] max-sm:text-[0.95rem] max-sm:leading-[1.45]">{t.hero.text}</p>

          <ul className="mt-[clamp(0.75rem,2.2dvh,1.5rem)] grid grid-cols-3 gap-2 sm:gap-3 lg:max-w-[30rem]">
            {t.hero.stats.map((s, i) => (
              <li key={i} className={`${statTone[i]} ${statShape[i]} min-w-0 px-2.5 py-2 sm:px-4 sm:py-3`}>
                <span className="block font-display text-[clamp(1.25rem,min(1rem+1.6vw,4.2dvh),2rem)] leading-none font-black">
                  {s.value}
                </span>
                <span className="mt-1 block text-[0.74rem] leading-tight font-bold sm:text-sm">{s.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-[clamp(0.9rem,2.6dvh,1.75rem)] flex gap-2 max-[359px]:text-[0.92rem] sm:gap-3">
            <a
              href={site.phoneHref}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gold-400 px-4 py-2.5 whitespace-nowrap sm:py-3 font-extrabold text-ink shadow-[0_4px_0_0_#e89c0c] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none sm:flex-none sm:px-6"
            >
              <Phone className="size-5 max-[359px]:hidden" aria-hidden />
              {t.hero.ctaCall}
            </a>
            <a
              href="#contacts"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contacts");
              }}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 whitespace-nowrap sm:py-3 font-extrabold text-ink shadow-[inset_0_0_0_2px_#2b2d33] transition-colors hover:bg-sky-50 sm:flex-none sm:px-6"
            >
              <MapPin className="size-5 max-[359px]:hidden" aria-hidden />
              <span className="sm:hidden">{t.hero.ctaFindShort}</span>
              <span className="max-sm:hidden">{t.hero.ctaFind}</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 px-5 pt-5 pb-3 sm:px-12 md:px-24 lg:order-2 lg:px-8 lg:py-6"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
