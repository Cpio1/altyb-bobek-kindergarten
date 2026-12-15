import { extraClasses } from "@/lib/extra";
import type { Dictionary } from "@/lib/i18n/ru";

export type SectionId = keyof Dictionary["nav"];

export const navSections: SectionId[] = [
  "about",
  "groups",
  "food",
  ...(extraClasses.length ? (["extra"] as const) : []),
  "gallery",
  "parents",
  "documents",
  "contacts",
];

/** Плавная прокрутка к секции с учётом фиксированной шапки (scroll-margin-top). */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
  // переносим фокус для клавиатуры и скринридеров, не сдвигая страницу
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}
