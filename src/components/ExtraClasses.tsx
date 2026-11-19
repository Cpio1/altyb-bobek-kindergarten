"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";
import { extraClasses } from "@/lib/extra";
import { Reveal, SectionHeading } from "./ui";

/** Отображается только когда в src/lib/extra.ts есть подтверждённые занятия. */
export function ExtraClasses() {
  const { t, locale } = useI18n();
  if (extraClasses.length === 0) return null;
  return (
    <section id="extra" aria-labelledby="extra-title" className="relative py-[var(--section-y)]">
      <div className="wrap">
        <SectionHeading id="extra-title" eyebrow={t.extra.eyebrow} title={t.extra.title} tone="lilac" />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {extraClasses.map((x, i) => (
            <Reveal as="li" key={i} className="rounded-[24px] bg-lilac-100 p-4">
              <h3 className="text-lg font-black">{x.title[locale]}</h3>
              {x.text && <p className="mt-1 text-ink-soft">{x.text[locale]}</p>}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
