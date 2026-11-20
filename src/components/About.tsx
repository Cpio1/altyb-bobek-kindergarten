"use client";

import Image from "next/image";
import { Baby, Clock, Languages, Soup, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { media } from "@/lib/media";
import { Reveal, SectionHeading } from "./ui";
import { VideoPlayer } from "./VideoPlayer";
import { Cloud, Dots, Heart, Kite, Pencil, Sparkle, Star } from "./decor/Shapes";

const cardStyles = [
  { tone: "bg-sky-100", icon: "bg-sky-400 text-white", shape: "rounded-[26px_26px_26px_8px]", tilt: "lg:-rotate-1" },
  { tone: "bg-peach-100", icon: "bg-peach-400 text-white", shape: "rounded-[8px_26px_26px_26px]", tilt: "lg:rotate-1" },
  { tone: "bg-mint-100", icon: "bg-mint-400 text-white", shape: "rounded-[26px]", tilt: "" },
  { tone: "bg-lilac-100", icon: "bg-lilac-400 text-white", shape: "rounded-[26px_8px_26px_26px]", tilt: "lg:-rotate-1" },
  { tone: "bg-gold-100", icon: "bg-gold-400 text-ink", shape: "rounded-[26px_26px_8px_26px]", tilt: "lg:rotate-1" },
];

function AboutMedia() {
  const { t } = useI18n();
  const m = media.about;
  if (!m) return null;
  const ratio = m.type === "image" ? `${m.width} / ${m.height}` : "4 / 5";
  return (
    <div className="relative mx-auto w-full max-w-[420px] px-2 lg:max-w-none">
      <div aria-hidden className="absolute -inset-1.5 rotate-[3deg] rounded-[36px] bg-sky-200" />
      <div
        className="relative overflow-hidden rounded-[32px] bg-sky-100 shadow-[0_20px_40px_-26px_rgba(43,45,51,.6)]"
        style={{ aspectRatio: ratio, maxHeight: "min(62dvh, 560px)", marginInline: "auto" }}
      >
        {m.type === "image" ? (
          <Image
            src={m.src}
            alt={t.hero.photoAlt}
            fill
            sizes="(min-width: 1024px) 420px, 90vw"
            quality={80}
            className="object-contain"
          />
        ) : (
          <VideoPlayer src={m.src} poster={m.poster} label={t.hero.videoLabel} />
        )}
      </div>
      <Kite className="absolute -top-8 -right-2 w-8 rotate-12 text-peach-400" />
      <Star className="absolute -bottom-4 -left-2 w-6 text-gold-400" />
      <Sparkle className="absolute -right-3 bottom-[20%] w-4 text-sky-400 max-sm:-right-1" />
    </div>
  );
}

export function About() {
  const { t } = useI18n();
  const c = t.about.cards;
  const cards = [
    { icon: Baby, ...c.age },
    { icon: Users, ...c.groups },
    { icon: Languages, ...c.languages, note: t.about.languagesNote },
    { icon: Clock, ...c.hours },
    { icon: Soup, ...c.food },
  ];
  const hasMedia = Boolean(media.about);

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="screen relative isolate flex items-center overflow-x-clip bg-gold-50 py-[var(--section-y)]"
    >
      <Dots className="absolute top-8 right-[4%] -z-10 w-14 text-gold-300 max-sm:hidden" />
      <Cloud className="absolute bottom-10 left-[2%] -z-10 w-16 text-white max-md:hidden" />
      <Cloud className="absolute top-[12%] left-[38%] -z-10 w-10 text-white max-lg:hidden" />
      <Sparkle className="absolute bottom-[14%] right-[3%] -z-10 w-4 text-gold-400 max-sm:hidden" />

      <div
        className={`wrap grid items-center gap-[clamp(1.25rem,4dvh,3rem)] ${
          hasMedia ? "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" : "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        } lg:gap-12`}
      >
        {/* Левая колонка: заголовок + название (или медиа) */}
        <div className="flex flex-col gap-[clamp(1rem,3dvh,1.75rem)]">
          <SectionHeading
            id="about-title"
            eyebrow={t.about.eyebrow}
            title={t.about.title}
            lead={t.about.lead}
            tone="gold"
            decor={<Heart className="absolute -top-1 -right-6 w-4 text-peach-400" />}
          />
          {hasMedia && <AboutMedia />}
          {!hasMedia && <NameTicket />}
        </div>

        {/* Правая колонка: мини-карточки */}
        <div className="flex flex-col gap-3">
          {hasMedia && <NameTicket />}
          <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:gap-4">
            {cards.map((card, i) => {
              const s = cardStyles[i];
              const Icon = card.icon;
              const wide = i === 2;
              return (
                <Reveal
                  as="li"
                  key={card.label}
                  delay={i * 0.05}
                  className={`${s.tone} ${s.shape} ${s.tilt} relative flex items-center gap-2.5 p-3 sm:gap-3 sm:p-4 lg:p-5 ${
                    wide ? "col-span-2" : ""
                  }`}
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-[12px_12px_12px_4px] sm:size-12 sm:rounded-[14px_14px_14px_4px] ${s.icon}`}>
                    <Icon className="size-[18px] sm:size-6" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.76rem] leading-tight font-bold text-ink-soft sm:text-sm">{card.label}</span>
                    <span className="mt-0.5 block font-display text-[0.98rem] leading-tight font-black sm:text-lg lg:text-xl">
                      {card.value}
                    </span>
                    {"note" in card && card.note && (
                      <span className="mt-0.5 block text-[0.8rem] font-bold text-ink-soft">{card.note}</span>
                    )}
                  </span>
                  {i === 0 && <Sparkle className="absolute top-2.5 right-3 w-3.5 text-sky-400" />}
                  {wide && <Pencil className="absolute right-4 bottom-3 w-14 -rotate-6 text-gold-400 max-[380px]:hidden" />}
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** «Билет»-карточка с официальными названиями (с вырезами по бокам). */
function NameTicket() {
  const { t } = useI18n();
  return (
    <Reveal className="relative">
      <div
        className="relative rounded-[22px] bg-white p-4 shadow-[0_14px_30px_-22px_rgba(43,45,51,.55)] sm:p-5"
        style={{
          WebkitMask:
            "radial-gradient(circle 11px at 0 50%, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 11px at 100% 50%, #0000 98%, #000) right / 51% 100% no-repeat",
          mask: "radial-gradient(circle 11px at 0 50%, #0000 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 11px at 100% 50%, #0000 98%, #000) right / 51% 100% no-repeat",
        }}
      >
        <span className="font-hand text-lg leading-none font-bold text-gold-500">{t.about.nameLabel}</span>
        <p lang="kk" className="mt-1.5 font-display text-[1.08rem] leading-snug font-black sm:text-xl">
          {t.about.nameKz}
        </p>
        <div aria-hidden className="my-2.5 border-t-2 border-dashed border-ink/10" />
        <p lang="ru" className="text-[0.92rem] leading-snug font-bold text-ink-soft sm:text-base">
          {t.about.nameRu}
        </p>
      </div>
    </Reveal>
  );
}
