"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useI18n, locales } from "@/lib/i18n/LanguageProvider";
import { navSections, scrollToSection, type SectionId } from "@/lib/sections";
import { site } from "@/lib/site";
import { Cloud, Star, Sun } from "./decor/Shapes";

const dotTone: Record<SectionId, string> = {
  about: "bg-sky-400",
  groups: "bg-mint-400",
  food: "bg-peach-400",
  extra: "bg-lilac-400",
  gallery: "bg-gold-400",
  parents: "bg-peach-600",
  documents: "bg-sky-600",
  contacts: "bg-mint-600",
};

export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative grid size-10 shrink-0 place-items-center rounded-[14px] bg-gold-100 lg:size-11">
        <Sun className="size-8 text-gold-400 lg:size-9" />
      </span>
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className="font-display text-[1.18rem] font-black tracking-tight text-ink lg:text-[1.3rem]">
          Алтын-<span className="text-gold-500">Бөбек</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[0.72rem] font-bold text-ink-soft lg:max-xl:hidden xl:text-[0.78rem]">{t.common.brandSub}</span>
        )}
      </span>
    </span>
  );
}

function LangSwitch({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();
  return (
    <div role="group" aria-label={t.common.language} className={`flex rounded-full bg-white p-1 shadow-[inset_0_0_0_1.5px_rgba(43,45,51,.1)] ${className}`}>
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          lang={l === "kz" ? "kk" : "ru"}
          className={`min-w-11 rounded-full px-2.5 py-1.5 text-sm font-extrabold transition-colors ${
            locale === l ? "bg-ink text-white" : "text-ink-soft hover:text-ink"
          }`}
        >
          {l === "kz" ? "KZ" : "RU"}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Подсветка активного раздела
  useEffect(() => {
    const els = navSections.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const hero = document.getElementById("top");
    const heroIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), {
      rootMargin: "-45% 0px -50% 0px",
    });
    if (hero) heroIo.observe(hero);
    return () => {
      io.disconnect();
      heroIo.disconnect();
    };
  }, []);

  // Мобильное меню: блокировка прокрутки, Escape, фокус
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a,button");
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
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const burger = burgerRef.current;
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      burger?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    // ждём снятия блокировки прокрутки, затем прокручиваем к началу секции
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(id)));
  };

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-milk/92 shadow-[0_6px_24px_-18px_rgba(43,45,51,.45)] backdrop-blur-md" : "bg-milk/70 backdrop-blur-sm"
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60]"
      >
        {t.common.skip}
      </a>
      <div className="wrap flex h-full items-center justify-between gap-4 2xl:max-w-[1340px]!">
        <a href="#top" onClick={(e) => go(e, "top")} aria-label={t.common.toHome} className="rounded-2xl">
          <Logo />
        </a>

        <nav aria-label={t.common.menu} className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {navSections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  aria-current={active === id ? "true" : undefined}
                  className={`group relative flex items-center gap-1.5 rounded-full px-2 py-2 text-[0.9rem] font-bold whitespace-nowrap transition-colors ${
                    active === id ? "bg-white text-ink shadow-sm" : "text-ink-soft hover:bg-white/70 hover:text-ink"
                  }`}
                >
                  <span className={`size-1.5 rounded-full ${dotTone[id]} ${active === id ? "" : "opacity-0 group-hover:opacity-100"} transition-opacity`} />
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch className="hidden sm:flex" />
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-gold-400 px-4 py-2.5 text-sm font-extrabold whitespace-nowrap text-ink shadow-[0_4px_0_0_#e89c0c] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none 2xl:flex"
          >
            <Phone className="size-4" aria-hidden />
            {site.phone}
          </a>
          <a
            href={site.phoneHref}
            aria-label={t.common.call}
            className="hidden size-11 shrink-0 place-items-center rounded-full bg-gold-400 text-ink shadow-[0_3px_0_0_#e89c0c] lg:grid 2xl:hidden"
          >
            <Phone className="size-5" aria-hidden />
          </a>
          <button
            ref={burgerRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.common.closeMenu : t.common.menu}
            className="grid size-11 place-items-center rounded-2xl bg-ink text-white xl:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

    </header>
      {/* Мобильное меню — вне <header>: backdrop-filter шапки иначе ломает position: fixed */}
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 overflow-y-auto overscroll-contain bg-milk xl:hidden"
      >
        <div className="relative flex min-h-full flex-col px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <Cloud className="pointer-events-none absolute top-4 right-6 w-14 text-sky-100" />
          <Star className="pointer-events-none absolute top-24 right-4 w-4 text-gold-300" />
          <nav aria-label={t.common.menu}>
            <ul className="grid grid-cols-2 gap-2.5">
              {navSections.map((id, i) => (
                <li key={id} className={navSections.length % 2 && i === navSections.length - 1 ? "col-span-2" : ""}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => go(e, id)}
                    className="flex min-h-14 items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3 text-[1.02rem] font-extrabold text-ink shadow-[0_2px_0_0_rgba(43,45,51,.06),inset_0_0_0_1.5px_rgba(43,45,51,.06)] active:scale-[.98]"
                  >
                    <span className={`size-2.5 shrink-0 rounded-full ${dotTone[id]}`} />
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-gold-50 p-3">
            <span className="text-sm font-bold text-ink-soft">{t.common.language}</span>
            <LangSwitch />
          </div>
          <div className="mt-auto grid gap-2.5 pt-5">
            <a
              href={site.phoneHref}
              className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-gold-400 px-4 py-3.5 text-base font-extrabold text-ink shadow-[0_4px_0_0_#e89c0c]"
            >
              <Phone className="size-5" aria-hidden />
              {t.common.call} · {site.phone}
            </a>
            {site.whatsapp && (
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-mint-600 px-4 py-3.5 text-base font-extrabold text-white"
              >
                <MessageCircle className="size-5" aria-hidden />
                {t.common.whatsapp}
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
