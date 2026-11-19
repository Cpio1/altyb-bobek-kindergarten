"use client";

import { Camera, Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { site, twoGisUrl } from "@/lib/site";
import { Reveal, SectionHeading } from "./ui";
import { Cloud, Flower, Star, Sun } from "./decor/Shapes";

/** Нарисованная мини-карта (без вымышленных координат): ведёт на 2GIS. */
function MapCard() {
  const { t } = useI18n();
  return (
    <a
      href={twoGisUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-[32px_32px_32px_12px] bg-mint-100 shadow-[0_18px_40px_-28px_rgba(23,90,64,.7)]"
    >
      <svg aria-hidden viewBox="0 0 400 240" className="block h-[clamp(150px,26dvh,250px)] w-full" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="240" fill="#d5f3e4" />
        <path d="M-10 170C80 140 140 200 230 160s120-70 190-40" stroke="#fff" strokeWidth="22" fill="none" strokeLinecap="round" />
        <path d="M-10 170C80 140 140 200 230 160s120-70 190-40" stroke="#ffe08a" strokeWidth="3" strokeDasharray="10 10" fill="none" />
        <path d="M120 -10 160 250M300 -10 270 250" stroke="#fff" strokeWidth="12" />
        <rect x="30" y="30" width="70" height="50" rx="12" fill="#b2e8cf" />
        <rect x="190" y="24" width="60" height="70" rx="12" fill="#b2e8cf" />
        <rect x="320" y="170" width="70" height="50" rx="12" fill="#b2e8cf" />
        <circle cx="60" cy="210" r="20" fill="#5cc8a0" opacity=".5" />
        <circle cx="350" cy="50" r="16" fill="#5cc8a0" opacity=".5" />
      </svg>
      <span className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float">
        <span className="grid size-12 place-items-center rounded-[50%_50%_50%_0] -rotate-45 bg-peach-400 shadow-lg">
          <span className="grid size-5 rotate-45 place-items-center rounded-full bg-white" />
        </span>
      </span>
      <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl bg-white/95 px-4 py-3 shadow-sm">
        <span className="min-w-0">
          <span className="block text-xs font-bold text-ink-soft">{t.contacts.mapCaption}</span>
          <span className="block truncate font-black">{t.contacts.addressShort}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-sm font-extrabold text-white transition-transform group-hover:translate-x-0.5">
          2GIS <ExternalLink className="size-4" aria-hidden />
        </span>
      </span>
      <span className="sr-only">
        {t.contacts.map} {t.contacts.newTab}
      </span>
    </a>
  );
}

export function Contacts() {
  const { t } = useI18n();
  const c = t.contacts;
  const rows = [
    { icon: MapPin, label: c.address, value: c.addressValue, tone: "bg-peach-100 text-peach-800" },
    { icon: Phone, label: c.phone, value: site.phone, href: site.phoneHref, tone: "bg-gold-100 text-gold-700" },
    { icon: Clock, label: c.hours, value: site.hours, tone: "bg-sky-100 text-sky-800" },
    { icon: Camera, label: c.instagram, value: c.instagramValue, href: site.instagram, external: true, tone: "bg-lilac-100 text-[#5a3fa8]" },
  ];

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="screen relative isolate flex items-center overflow-x-clip bg-gold-50 py-[var(--section-y)]"
    >
      <Sun className="absolute top-8 right-[5%] -z-10 w-10 text-gold-300 max-sm:w-8" />
      <Cloud className="absolute bottom-10 left-[2%] -z-10 w-16 text-white max-md:hidden" />

      <div className="wrap grid items-center gap-[clamp(1.25rem,3dvh,2.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
        <div>
          <SectionHeading
            id="contacts-title"
            eyebrow={c.eyebrow}
            title={c.title}
            lead={c.lead}
            tone="gold"
            decor={<Star className="absolute -top-2 -right-6 w-4 text-peach-400" />}
          />
          <ul className="mt-[clamp(1rem,2.6dvh,1.75rem)] grid grid-cols-2 gap-2 sm:gap-2.5">
            {rows.map((r, i) => {
              const Icon = r.icon;
              const inner = (
                <>
                  <span className={`grid size-9 shrink-0 place-items-center rounded-[12px_12px_12px_4px] sm:size-11 ${r.tone}`}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.8rem] font-bold text-ink-soft">{r.label}</span>
                    <span className={`block leading-snug font-extrabold ${i === 0 ? "text-[0.92rem] sm:text-[0.95rem]" : "text-[0.98rem] sm:text-[1.02rem]"}`}>
                      {r.value}
                      {r.external && <ExternalLink className="ml-1 inline size-3.5 align-baseline" aria-hidden />}
                    </span>
                    {r.external && <span className="sr-only">{c.newTab}</span>}
                  </span>
                </>
              );
              const cls = `flex h-full items-start gap-2.5 rounded-[20px] bg-white p-3 shadow-[0_10px_24px_-22px_rgba(43,45,51,.6)] max-sm:flex-col max-sm:gap-1.5 sm:gap-3 sm:p-3.5 ${
                i === 0 || i === 3 ? "max-sm:flex-row max-sm:gap-2.5" : ""
              }`;
              return (
                <Reveal as="li" key={r.label} delay={i * 0.05} className={i === 0 || i === 3 ? "col-span-2" : ""}>
                  {r.href ? (
                    <a
                      href={r.href}
                      {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`${cls} transition-transform hover:-translate-y-0.5`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <MapCard />
          <div className={`grid gap-2.5 max-lg:order-first ${site.whatsapp ? "grid-cols-2" : "grid-cols-1"}`}>
            <a
              href={site.phoneHref}
              className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-gold-400 px-3 py-3 text-center font-extrabold text-ink shadow-[0_4px_0_0_#e89c0c] active:translate-y-0.5 active:shadow-none"
            >
              <Phone className="size-5 shrink-0" aria-hidden />
              {c.call}
            </a>
            {site.whatsapp && (
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-mint-600 px-3 py-3 text-center leading-tight font-extrabold text-white shadow-[0_4px_0_0_#175a40] active:translate-y-0.5 active:shadow-none"
              >
                <MessageCircle className="size-5 shrink-0" aria-hidden />
                {c.whatsapp}
              </a>
            )}
            <a
              href={twoGisUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-white px-3 py-3 font-extrabold text-ink shadow-[inset_0_0_0_2px_#2b2d33] ${site.whatsapp ? "col-span-2" : ""}`}
            >
              <Navigation className="size-5 shrink-0" aria-hidden />
              {c.map}
              <span className="sr-only">{c.newTab}</span>
            </a>
          </div>
          <Flower className="pointer-events-none absolute right-[3%] bottom-6 -z-10 w-7 text-peach-200 max-lg:hidden" />
        </div>
      </div>
    </section>
  );
}
