"use client";

import { ArrowUp, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { navSections, scrollToSection } from "@/lib/sections";
import { site } from "@/lib/site";
import { Logo } from "./Header";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative bg-ink text-white">
      <svg aria-hidden className="absolute inset-x-0 -top-px h-6 w-full text-gold-50" viewBox="0 0 1440 40" preserveAspectRatio="none">
        <path d="M0 0h1440v10c-160 28-320 28-480 8S640 0 480 18 160 38 0 10Z" fill="currentColor" />
      </svg>
      <div className="wrap grid gap-6 pt-12 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:grid-cols-[1.2fr_1fr_auto] md:items-start">
        <div>
          <div className="[&_span]:!text-white [&_.text-gold-500]:!text-gold-300 [&_.bg-gold-100]:!bg-white/10">
            <Logo />
          </div>
          <p className="mt-3 text-sm text-white/70" lang="ru">
            {t.about.nameRu}
          </p>
          <p className="text-sm text-white/70" lang="kk">
            {t.about.nameKz}
          </p>
        </div>
        <nav aria-label={t.footer.sections}>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm font-bold">
            {navSections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                  className="inline-block py-1 text-white/80 hover:text-gold-300"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col items-start gap-2.5">
          <a href={site.phoneHref} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold-400 px-4 font-extrabold text-ink">
            <Phone className="size-4" aria-hidden />
            {site.phone}
          </a>
          <p className="text-sm text-white/70">{site.hours}</p>
          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/10 px-4 text-sm font-extrabold hover:bg-white/20"
          >
            <ArrowUp className="size-4" aria-hidden />
            {t.common.toTop}
          </button>
        </div>
      </div>
      <div className="wrap border-t border-white/10 py-4 text-xs text-white/60">
        © {new Date().getFullYear()} «Алтын-Бөбек». {t.footer.rights}
      </div>
    </footer>
  );
}
