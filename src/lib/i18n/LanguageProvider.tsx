"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { ru, type Dictionary } from "./ru";
import { kz } from "./kz";

export type Locale = "ru" | "kz";
export const locales: Locale[] = ["kz", "ru"];
const dictionaries: Record<Locale, Dictionary> = { ru, kz };
const STORAGE_KEY = "altyn-bobek-lang";
const DEFAULT: Locale = "kz"; // основной язык сайта — казахский

const listeners = new Set<() => void>();

function read(): Locale {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "kz" || v === "ru" ? v : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

type Ctx = { locale: Locale; t: Dictionary; setLocale: (l: Locale) => void };
const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // На сервере и при гидратации всегда KZ → нет ошибок гидратации; затем подставляется сохранённый язык.
  const locale = useSyncExternalStore(subscribe, read, () => DEFAULT);

  const setLocale = useCallback((l: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* приватный режим — язык просто не запомнится */
    }
    listeners.forEach((cb) => cb());
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "kz" ? "kk" : "ru";
  }, [locale]);

  const value = useMemo(() => ({ locale, t: dictionaries[locale], setLocale }), [locale, setLocale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used inside LanguageProvider");
  return ctx;
}
