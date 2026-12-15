"use client";

import { useId, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import {
  Backpack,
  BedDouble,
  ChevronDown,
  Clock,
  Cookie,
  Gem,
  Hand,
  HeartHandshake,
  HeartPulse,
  House,
  Info,
  MessagesSquare,
  Pill,
  Puzzle,
  Scissors,
  Shirt,
  Smartphone,
  SunMedium,
  TriangleAlert,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { Reveal, SectionHeading } from "./ui";
import { Cloud, Daisy, Flower, Heart, Moon, Rainbow, Sparkle, Sprout, Star, Sun, TeddyHouse, Tulip } from "./decor/Shapes";

const TABS = ["adaptation", "home", "rules"] as const;
type Tab = (typeof TABS)[number];

const tabArt: Record<Tab, { Art: typeof Sun; tone: string }> = {
  adaptation: { Art: Flower, tone: "text-peach-400" },
  home: { Art: Heart, tone: "text-peach-600" },
  rules: { Art: Sun, tone: "text-gold-400" },
};

/** Неровные «камешки»: у каждой иконки свой силуэт. */
const pebbles = [
  "rounded-[58%_42%_47%_53%/49%_56%_44%_51%]",
  "rounded-[44%_56%_60%_40%/55%_42%_58%_45%]",
  "rounded-[52%_48%_38%_62%/42%_55%_45%_58%]",
];
const tones = [
  "bg-sky-200 text-sky-800",
  "bg-gold-200 text-gold-700",
  "bg-peach-200 text-peach-800",
  "bg-lilac-100 text-[#5a3fa8]",
  "bg-mint-200 text-mint-800",
  "bg-gold-100 text-gold-700",
];

/** Стрелки, Home и End внутри role="tablist" (WAI-ARIA Tabs). */
function onTabKey(e: React.KeyboardEvent<HTMLButtonElement>, index: number, count: number, select: (i: number) => void) {
  const next = {
    ArrowRight: (index + 1) % count,
    ArrowLeft: (index - 1 + count) % count,
    Home: 0,
    End: count - 1,
  }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  select(next);
  e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2 text-[0.92rem] leading-snug font-bold text-ink-soft">
      <Info className="mt-0.5 size-4 shrink-0 text-mint-600" aria-hidden />
      {children}
    </p>
  );
}

const plants = [Daisy, Tulip, Sprout];

/** «Садик»: выбираем росток и читаем советы для похожего темпа адаптации. */
function PaceGarden() {
  const { t } = useI18n();
  const a = t.parents.adaptation;
  const uid = useId();
  const [pace, setPace] = useState(0);

  return (
    <div className="relative overflow-hidden rounded-[56px_36px_60px_30px/40px_56px_34px_52px] bg-white shadow-[0_20px_40px_-32px_rgba(23,90,64,.7)]">
      <div className="relative bg-sky-100 px-3 pt-5 text-center">
        <Cloud className="absolute top-12 left-[5%] w-12 animate-drift text-white max-sm:hidden lg:max-xl:hidden" />
        <Cloud className="absolute top-16 right-[6%] w-9 text-white" />
        <h3 className="relative px-4 text-lg leading-tight font-black sm:text-xl">{a.title}</h3>
        <p id={`${uid}-hint`} className="relative mt-1 px-4 text-[0.92rem] leading-snug font-bold text-ink-soft">
          {a.hint}
        </p>
        <svg aria-hidden className="absolute inset-x-0 bottom-0 h-16 w-full text-mint-200" viewBox="0 0 600 64" preserveAspectRatio="none">
          <path d="M0 22C70-4 130-2 200 14s130 18 200 2 140-18 200 8v40H0Z" fill="currentColor" />
        </svg>
        <div role="tablist" aria-labelledby={`${uid}-hint`} className="relative mx-auto grid max-w-md grid-cols-3">
          {a.paces.map((p, i) => {
            const Plant = plants[i];
            const on = pace === i;
            return (
              <button
                key={i}
                type="button"
                role="tab"
                id={`${uid}-pace-${i}`}
                aria-selected={on}
                aria-controls={`${uid}-tips-${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setPace(i)}
                onKeyDown={(e) => onTabKey(e, i, a.paces.length, setPace)}
                className="group flex flex-col items-center pb-3 outline-offset-[-3px]!"
              >
                <Plant
                  className={`h-[clamp(5rem,13dvh,6.5rem)] origin-bottom transition-[scale,opacity] duration-200 ${
                    on ? "scale-100" : "scale-[.78] opacity-70 group-hover:scale-[.86] group-hover:opacity-100"
                  }`}
                />
                <span
                  className={`relative z-10 -mt-0.5 rounded-full px-2 py-1.5 text-[0.84rem] leading-tight font-extrabold transition-colors duration-200 sm:px-3.5 sm:text-[0.95rem] ${
                    on ? "bg-ink text-white" : "bg-white text-ink"
                  }`}
                >
                  {p.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {a.paces.map((p, i) => (
        <div
          key={i}
          role="tabpanel"
          id={`${uid}-tips-${i}`}
          aria-labelledby={`${uid}-pace-${i}`}
          hidden={pace !== i}
          className="animate-panel-in px-5 pt-4 sm:px-7"
        >
          <h4 className="font-black sm:text-lg">{p.title}</h4>
          <p className="mt-1 leading-snug text-ink-soft">{p.text}</p>
          <ul className="mt-2.5 grid gap-1.5">
            {p.tips.map((tip) => (
              <li key={tip} className="flex gap-2 leading-snug font-bold">
                <Flower className="mt-0.5 size-4 shrink-0 text-mint-400" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="px-5 pt-3 pb-5 sm:px-7">
        <Note>{a.note}</Note>
      </div>
    </div>
  );
}

const topicIcons = [Backpack, SunMedium, Hand, HeartHandshake, Clock, TriangleAlert];

function Topics() {
  const { t } = useI18n();
  const uid = useId();
  const topics = t.parents.adaptation.topics;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="grid content-start gap-1">
      {topics.map((topic, i) => {
        const Icon = topicIcons[i];
        const on = open === i;
        const avoid = i === topics.length - 1;
        return (
          <li
            key={i}
            className={`rounded-[34px_26px_38px_14px/30px_34px_26px_22px] transition-colors duration-200 ${
              on ? (avoid ? "bg-peach-100" : "bg-mint-100") : "hover:bg-white/80"
            }`}
          >
            <h3>
              <button
                type="button"
                id={`${uid}-q-${i}`}
                aria-expanded={on}
                aria-controls={`${uid}-a-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex min-h-13 w-full items-center gap-3 px-2.5 py-1.5 text-left"
              >
                <span className={`grid size-10 shrink-0 place-items-center ${pebbles[i % 3]} ${avoid ? "bg-peach-400 text-white" : tones[i]}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="flex-1 text-[1.02rem] leading-tight font-black sm:text-[1.08rem]">{topic.title}</span>
                <ChevronDown className={`mr-1 size-5 shrink-0 text-ink-soft transition-transform duration-200 ${on ? "rotate-180" : ""}`} aria-hidden />
              </button>
            </h3>
            <div
              id={`${uid}-a-${i}`}
              role="region"
              aria-labelledby={`${uid}-q-${i}`}
              className={`grid transition-[grid-template-rows,visibility] duration-250 ease-out ${on ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <ul className="grid gap-1.5 pr-4 pb-4 pl-[3.9rem] leading-snug">
                  {topic.points.map((point) => (
                    <li key={point} className="relative">
                      <span aria-hidden className={`absolute top-[0.5em] -left-4 size-1.5 rounded-full ${avoid ? "bg-peach-600" : "bg-mint-600"}`} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const homeIcons = [Gem, Puzzle, Scissors, Pill, Smartphone, Cookie];

function LeaveAtHome() {
  const { t } = useI18n();
  const h = t.parents.home;
  return (
    <>
      <h3 className="text-center text-xl font-black sm:text-2xl">{h.title}</h3>
      {/* Desktop: домик в центре, вещи по обе стороны; Mobile: домик сверху, вещи списком */}
      <div className="relative mt-1 lg:mt-3">
        <TeddyHouse className="mx-auto w-40 sm:w-48 lg:absolute lg:top-1/2 lg:left-1/2 lg:w-[290px] lg:-translate-x-1/2 lg:-translate-y-1/2" />
        <ul className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:mt-0 lg:min-h-[310px] lg:grid-cols-[1fr_290px_1fr] lg:content-around lg:gap-y-6">
          {h.items.map((item, i) => {
            const Icon = homeIcons[i];
            const left = i % 2 === 0;
            // средняя пара чуть отодвинута — вещи «обнимают» домик дугой
            const arc = i === 2 ? "lg:pr-8" : i === 3 ? "lg:pl-8" : "";
            return (
              <li
                key={i}
                className={`flex items-center gap-3.5 ${left ? "lg:col-start-1 lg:flex-row-reverse lg:text-right" : "lg:col-start-3"} ${arc}`}
              >
                <span className={`grid size-14 shrink-0 place-items-center lg:size-16 ${pebbles[i % 3]} ${tones[i]}`}>
                  <Icon className="size-6 lg:size-7" aria-hidden />
                </span>
                <div>
                  <h4 className="text-[1.05rem] leading-tight font-black">{item.title}</h4>
                  <p className="mt-0.5 leading-snug text-ink-soft">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-5 flex justify-center lg:mt-6">
        <Note>{h.note}</Note>
      </div>
    </>
  );
}

const ruleIcons = [Clock, BedDouble, Shirt, HeartPulse, MessagesSquare, House];
const trailTile =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='80' fill='none'%3E%3Cpath d='M12 0c14 20-14 60 0 80' stroke='%235cc8a0' stroke-width='3' stroke-linecap='round' stroke-dasharray='1 9'/%3E%3C/svg%3E\")";

function DailyRules() {
  const { t } = useI18n();
  const r = t.parents.rules;
  return (
    <>
      <h3 className="text-center text-xl font-black sm:text-2xl">{r.title}</h3>
      {/* Desktop: тропинка от утреннего солнца к вечерней луне; Mobile: та же тропинка вертикально */}
      <div className="relative mt-5 xl:mt-7">
        <svg aria-hidden className="absolute inset-x-0 top-0 hidden h-[130px] w-full text-mint-400 xl:block" viewBox="0 0 1200 130" preserveAspectRatio="none">
          <path
            d="M40 84C70 84 70 44 100 44S200 84 300 84 400 44 500 44 600 84 700 84 800 44 900 44 1000 84 1100 84C1135 84 1130 46 1162 42"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1 11"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <Sun className="absolute top-[70px] left-0 hidden w-10 text-gold-400 xl:block" />
        <Moon className="absolute top-5 right-0 hidden w-8 -rotate-12 text-lilac-400 xl:block" />
        <span aria-hidden className="absolute top-4 bottom-10 left-[18px] w-6 sm:hidden" style={{ backgroundImage: trailTile }} />

        <ol className="relative grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-8 xl:grid-cols-6 xl:gap-0">
          {r.items.map((item, i) => {
            const Icon = ruleIcons[i];
            return (
              <li key={i} className="flex items-start gap-4 xl:flex-col xl:items-center xl:gap-0 xl:px-2.5 xl:text-center">
                <span className={`shrink-0 xl:h-[138px] ${i % 2 ? "xl:pt-12" : "xl:pt-2"}`}>
                  <span className={`relative grid size-15 place-items-center xl:size-[72px] ${pebbles[i % 3]} ${tones[i]}`}>
                    <Icon className="size-6 xl:size-8" aria-hidden />
                    <span aria-hidden className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-ink text-xs font-black text-white">
                      {i + 1}
                    </span>
                  </span>
                </span>
                <div>
                  <h4 className="text-[1.05rem] leading-tight font-black">{item.title}</h4>
                  <p className="mt-1 leading-snug text-ink-soft">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="mt-6 flex justify-center xl:mt-8">
        <Note>{r.note}</Note>
      </div>
    </>
  );
}

export function ParentsSection() {
  const { t } = useI18n();
  const p = t.parents;
  const [tab, setTab] = useState<Tab>("adaptation");

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="parents"
        aria-labelledby="parents-title"
        className="relative isolate overflow-x-clip bg-mint-50 pt-[calc(var(--section-y)+0.75rem)] pb-[calc(var(--section-y)+2rem)]"
      >
        {/* волна от галереи сверху и к документам снизу */}
        <svg aria-hidden className="absolute inset-x-0 -top-px -z-10 h-6 w-full text-sky-50 sm:h-9" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0 0h1440v30c-140 30-270 24-420 4S730 6 560 28 220 62 0 24Z" fill="currentColor" />
        </svg>
        <svg aria-hidden className="absolute inset-x-0 -bottom-px -z-10 h-7 w-full text-milk sm:h-11" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0 60h1440V26c-180-30-310-20-470 6S640 54 470 30 150 2 0 34Z" fill="currentColor" />
        </svg>
        <Rainbow className="absolute top-14 right-[2%] -z-10 w-14 opacity-80 max-2xl:hidden" />
        <Cloud className="absolute bottom-24 left-[1.5%] -z-10 w-14 text-white max-xl:hidden" />
        <Star className="absolute top-[45%] right-[1.5%] -z-10 w-4 text-gold-300 max-xl:hidden" />

        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-end lg:gap-8">
            <SectionHeading
              id="parents-title"
              eyebrow={p.eyebrow}
              title={p.title}
              lead={p.lead}
              tone="mint"
              decor={<Sparkle className="absolute -top-2 -right-6 w-4 text-gold-400" />}
            />
            <div role="tablist" aria-label={p.tabsLabel} className="grid grid-cols-3 gap-1.5 sm:gap-3">
              {TABS.map((id, i) => {
                const { Art, tone } = tabArt[id];
                const on = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`parents-tab-${id}`}
                    aria-selected={on}
                    aria-controls={`parents-panel-${id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setTab(id)}
                    onKeyDown={(e) => onTabKey(e, i, TABS.length, (n) => setTab(TABS[n]))}
                    className="group relative isolate flex min-h-16 flex-col items-center justify-center gap-1.5 px-1.5 py-2.5 sm:flex-row sm:gap-2.5 sm:px-3"
                  >
                    <span aria-hidden className="absolute inset-0 -z-20 rounded-[40px_28px_44px_22px/30px_40px_26px_38px] bg-white/75 transition-colors duration-200 group-hover:bg-white" />
                    {on && (
                      <motion.span
                        aria-hidden
                        layoutId="parents-active-tab"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 -z-10 bg-gold-400 shadow-[0_4px_0_0_#e89c0c]"
                        style={{ borderRadius: "40px 28px 44px 22px / 30px 40px 26px 38px" }}
                      />
                    )}
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white">
                      <Art className={`w-6 ${tone}`} />
                    </span>
                    <span className="text-[0.84rem] leading-tight font-extrabold sm:text-left sm:text-base">{p.tabs[id]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Reveal className="mt-[clamp(1.25rem,3dvh,2rem)]">
            {TABS.map((id) => (
              <div
                key={id}
                role="tabpanel"
                id={`parents-panel-${id}`}
                aria-labelledby={`parents-tab-${id}`}
                hidden={tab !== id}
                className="animate-panel-in"
              >
                {id === "adaptation" && (
                  <div className="grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-10">
                    <PaceGarden />
                    <Topics />
                  </div>
                )}
                {id === "home" && <LeaveAtHome />}
                {id === "rules" && <DailyRules />}
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </MotionConfig>
  );
}
