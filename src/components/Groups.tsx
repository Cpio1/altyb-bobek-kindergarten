"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";
import { site } from "@/lib/site";
import { Reveal, SectionHeading } from "./ui";
import { Cloud, Flower, Kite, Pencil, Rainbow, Sparkle, Squiggle, Star } from "./decor/Shapes";

const categories = [
  {
    key: "middle" as const,
    bg: "bg-sky-100",
    roof: "#69b7e8",
    accent: "text-sky-800",
    chip: "bg-sky-400",
    Art: Kite,
    art: "w-7 text-sky-400 rotate-12",
    step: "lg:mt-16",
  },
  {
    key: "senior" as const,
    bg: "bg-peach-100",
    roof: "#ff8a7a",
    accent: "text-peach-800",
    chip: "bg-peach-400",
    Art: Rainbow,
    art: "w-12",
    step: "lg:mt-8",
  },
  {
    key: "prep" as const,
    bg: "bg-mint-100",
    roof: "#5cc8a0",
    accent: "text-mint-800",
    chip: "bg-mint-400",
    Art: Pencil,
    art: "w-14 -rotate-12 text-gold-400",
    step: "lg:mt-0",
  },
];

/** Два «окошка» — символ двух групп. */
function Windows({ chip }: { chip: string }) {
  return (
    <span aria-hidden className="flex gap-1.5">
      {[0, 1].map((i) => (
        <span key={i} className={`relative size-6 rounded-[8px_8px_3px_3px] ${chip} sm:size-7`}>
          <span className="absolute inset-x-1 top-1 h-[42%] rounded-[5px_5px_1px_1px] bg-white/70" />
        </span>
      ))}
    </span>
  );
}

export function Groups() {
  const { t } = useI18n();
  const g = t.groups;
  const tokens = [
    ...Array.from({ length: site.languages.ru }, () => "ru" as const),
    ...Array.from({ length: site.languages.kz }, () => "kz" as const),
  ];

  return (
    <section
      id="groups"
      aria-labelledby="groups-title"
      className="screen relative isolate flex items-center overflow-x-clip py-[var(--section-y)]"
    >
      <div aria-hidden className="paper-dots absolute inset-0 -z-10 opacity-70" />
      <Cloud className="absolute top-10 right-[6%] -z-10 w-16 text-sky-100 max-sm:w-12" />
      <Squiggle className="absolute bottom-8 left-[4%] -z-10 w-20 text-peach-200 max-md:hidden" />

      <div className="wrap">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="groups-title"
            eyebrow={g.eyebrow}
            title={g.title}
            lead={g.lead}
            tone="mint"
            decor={<Star className="absolute -top-2 -right-6 w-4 text-gold-400" />}
          />
        </div>

        {/* Desktop/tablet: «лесенка» из трёх домиков; Mobile: компактные строки */}
        <ul className="mt-[clamp(1.1rem,3.5dvh,2.5rem)] grid gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-6">
          {categories.map((c, i) => (
            <Reveal as="li" key={c.key} delay={i * 0.08} className={c.step}>
              {/* mobile */}
              <div className={`flex items-center gap-3 rounded-[22px_22px_22px_8px] ${c.bg} p-3.5 sm:hidden`}>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white">
                  <c.Art className={c.art.replace(/w-\d+/, "w-8")} />
                </span>
                <span className="min-w-0 flex-1 font-display text-[1.02rem] leading-tight font-black">
                  {g.categories[c.key]}
                </span>
                <span className={`shrink-0 text-right ${c.accent}`}>
                  <span className="block font-display text-2xl leading-none font-black">2</span>
                  <span className="text-xs font-extrabold">{g.countLabel}</span>
                </span>
              </div>

              {/* tablet + desktop: домик */}
              <div className="relative hidden sm:block">
                <svg aria-hidden viewBox="0 0 200 54" className="block w-full" preserveAspectRatio="none">
                  <path d="M6 54 92 6a16 16 0 0 1 16 0l86 48Z" fill={c.roof} />
                </svg>
                <div className={`relative -mt-px rounded-b-[28px] ${c.bg} px-5 pt-4 pb-5 lg:px-6 lg:pb-6`}>
                  <span className="absolute -top-9 left-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full bg-white shadow-sm">
                    <c.Art className={c.art.replace(/w-\d+/, "w-7")} />
                  </span>
                  <div className="flex items-end justify-between gap-2">
                    <span className={`font-display text-[clamp(2.4rem,min(4vw,7dvh),3.6rem)] leading-none font-black ${c.accent}`}>
                      2
                    </span>
                    <Windows chip={c.chip} />
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-ink-soft">{g.countLabel}</p>
                  <h3 className="mt-2 text-[clamp(1.02rem,0.9rem+0.4vw,1.25rem)] leading-tight font-black">
                    {g.categories[c.key]}
                  </h3>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Языки обучения */}
        <Reveal className="mt-[clamp(1rem,3dvh,2rem)]">
          <div className="relative flex flex-col gap-3 rounded-[28px] bg-white p-4 shadow-[0_14px_34px_-26px_rgba(43,45,51,.6)] sm:p-5 lg:flex-row lg:items-center lg:gap-8">
            <h3 className="shrink-0 text-lg font-black sm:text-xl">{g.langTitle}</h3>
            <ul aria-label={g.langAria} className="flex flex-wrap gap-1 sm:gap-2">
              {tokens.map((tok, i) => (
                <li
                  key={i}
                  aria-hidden
                  className={`grid h-8 place-items-center rounded-full px-2 text-[0.78rem] font-extrabold sm:h-10 sm:min-w-14 sm:px-2.5 sm:text-sm ${
                    tok === "kz" ? "bg-gold-400 text-ink" : "bg-sky-100 text-sky-800"
                  }`}
                >
                  {tok === "kz" ? g.kzTag : g.ruTag}
                </li>
              ))}
            </ul>
            <div className="grid gap-1.5 text-[0.95rem] font-bold sm:grid-cols-2 sm:gap-4 lg:ml-auto lg:flex lg:flex-col lg:gap-1">
              <p className="flex items-center gap-2">
                <span className="font-display text-xl font-black text-sky-600">{site.languages.ru}</span>
                <span className="text-ink-soft">{g.langRu}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-display text-xl font-black text-gold-500">{site.languages.kz}</span>
                <span className="text-ink-soft">{g.langKz}</span>
              </p>
            </div>
            <Flower className="absolute -top-3 -right-2 w-7 text-peach-400" />
            <Sparkle className="absolute -bottom-2 left-6 w-4 text-mint-400" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
