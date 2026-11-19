"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { media, type FoodKey } from "@/lib/media";
import { site } from "@/lib/site";
import { Reveal, SectionHeading } from "./ui";
import { Apple, Flower, Plate, SoupBowl, Sparkle, Star, Sun, TeaCup } from "./decor/Shapes";

const meals: { key: FoodKey; Art: typeof TeaCup; ring: string; card: string; badge: string; tilt: string }[] = [
  { key: "breakfast", Art: TeaCup, ring: "bg-gold-200", card: "rounded-[30px_30px_30px_10px]", badge: "bg-gold-400 text-ink", tilt: "lg:-rotate-2" },
  { key: "lunch", Art: SoupBowl, ring: "bg-peach-200", card: "rounded-[30px]", badge: "bg-peach-400 text-white", tilt: "lg:rotate-1 lg:translate-y-4" },
  { key: "snack", Art: Apple, ring: "bg-mint-200", card: "rounded-[10px_30px_30px_30px]", badge: "bg-mint-600 text-white", tilt: "lg:-rotate-1" },
  { key: "fourth", Art: Plate, ring: "bg-sky-200", card: "rounded-[30px_10px_30px_30px]", badge: "bg-sky-600 text-white", tilt: "lg:rotate-2 lg:translate-y-4" },
];

export function Nutrition() {
  const { t } = useI18n();
  const f = t.food;

  return (
    <section
      id="food"
      aria-labelledby="food-title"
      className="screen relative isolate flex items-center overflow-x-clip bg-peach-50 py-[calc(var(--section-y)+1rem)]"
    >
      {/* волны сверху и снизу */}
      <svg aria-hidden className="absolute inset-x-0 top-0 -z-10 h-8 w-full text-milk sm:h-12" viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path d="M0 0h1440v22c-120 26-240 30-360 12S840 4 720 22 480 52 360 34 120 4 0 22Z" fill="currentColor" />
      </svg>
      <svg aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-8 w-full text-milk sm:h-12" viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path d="M0 60h1440V38c-120-26-240-30-360-12S840 56 720 38 480 8 360 26 120 56 0 38Z" fill="currentColor" />
      </svg>
      {/* клетчатая «скатерть» сбоку */}
      <div
        aria-hidden
        className="absolute top-1/2 -right-16 -z-10 hidden size-56 -translate-y-1/2 rotate-12 rounded-[40px] opacity-50 lg:block"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,138,122,.25) 50%, transparent 50%), linear-gradient(rgba(255,138,122,.25) 50%, transparent 50%)",
          backgroundSize: "28px 28px",
        }}
      />
      <Sun className="absolute top-14 left-[3%] -z-10 w-10 text-gold-300 max-md:hidden" />

      <div className="wrap">
        <SectionHeading
          id="food-title"
          eyebrow={f.eyebrow}
          title={f.title}
          lead={f.lead}
          tone="peach"
          align="center"
          decor={<Sparkle className="absolute -top-1 -right-5 w-4 text-peach-400" />}
        />

        <ol className="mt-[clamp(1.25rem,4dvh,3rem)] grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {meals.map((m, i) => {
            const photo = media.food[m.key];
            const pending = m.key === "fourth";
            return (
              <Reveal as="li" key={m.key} delay={i * 0.07} className={`relative ${m.tilt}`}>
                <article className={`relative flex h-full flex-col items-center bg-white px-2.5 pt-3.5 pb-3.5 text-center shadow-[0_16px_34px_-24px_rgba(143,51,34,.55)] sm:px-4 sm:pb-5 ${m.card}`}>
                  <span className={`absolute top-3 left-3 grid size-7 place-items-center rounded-full text-sm font-black sm:size-8 ${m.badge}`}>
                    {i + 1}
                  </span>
                  {/* тарелка */}
                  <span className={`relative grid size-[clamp(4rem,min(14vw,15dvh),7.5rem)] place-items-center rounded-full ${m.ring} p-2`}>
                    <span className="relative grid size-full place-items-center overflow-hidden rounded-full bg-white shadow-[inset_0_0_0_6px_rgba(255,255,255,1),inset_0_0_0_8px_rgba(43,45,51,.06)]">
                      {photo ? (
                        <Image src={photo.src} alt={f.meals[m.key]} fill sizes="120px" className="object-cover" />
                      ) : (
                        <m.Art className="w-[62%]" />
                      )}
                    </span>
                  </span>
                  <h3 className="mt-2 text-[clamp(1rem,0.92rem+0.35vw,1.2rem)] sm:mt-3 leading-tight font-black">
                    {f.meals[m.key]}
                  </h3>
                  <p className="mt-0.5 text-xs font-bold text-ink-soft sm:text-sm">
                    {f.mealNo(i + 1)}
                  </p>
                  {pending && (
                    <span className="mt-1.5 rounded-full border-2 border-dashed border-sky-400 px-2 py-0.5 text-[0.7rem] leading-tight font-extrabold text-sky-800 sm:text-xs">
                      {f.pending}
                    </span>
                  )}
                </article>
                {i === 0 && <Star className="absolute -top-2 -right-1 w-5 text-gold-400" />}
                {i === 2 && <Flower className="absolute -right-2 -bottom-2 w-6 text-peach-400" />}
              </Reveal>
            );
          })}
        </ol>

        <p className="mx-auto mt-[clamp(1.25rem,4dvh,2.75rem)] flex max-w-xl flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[0.95rem] font-bold text-ink-soft">
          {f.note}
          <a href={site.phoneHref} className="inline-flex items-center gap-1 rounded-full px-1 font-extrabold whitespace-nowrap text-peach-800 underline decoration-peach-400 decoration-2 underline-offset-4">
            <Phone className="size-4" aria-hidden />
            {site.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
