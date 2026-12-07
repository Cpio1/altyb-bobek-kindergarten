"use client";

import { Download, Eye, FileText, FolderOpen, HardDrive, ImageIcon, Sheet } from "lucide-react";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { documents, type DocKind } from "@/lib/documents";
import { Reveal, SectionHeading } from "./ui";
import { Dots, Pencil, Sparkle } from "./decor/Shapes";

const kindIcon: Record<DocKind, typeof FileText> = {
  pdf: FileText,
  drive: HardDrive,
  word: FileText,
  excel: Sheet,
  image: ImageIcon,
  file: FileText,
  folder: FolderOpen,
};
const tones = ["bg-sky-100 text-sky-800", "bg-peach-100 text-peach-800", "bg-mint-100 text-mint-800", "bg-gold-100 text-gold-700"];

export function Documents() {
  const { t, locale } = useI18n();
  const d = t.documents;
  const fmt = (b?: number) =>
    !b ? null : b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} ${d.sizeUnits.kb}` : `${(b / 1024 / 1024).toFixed(1)} ${d.sizeUnits.mb}`;

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative isolate overflow-x-clip py-[var(--section-y)]">
      <Dots className="absolute top-10 right-[5%] -z-10 w-12 text-sky-200 max-sm:hidden" />
      <div className="wrap">
        <SectionHeading
          id="documents-title"
          eyebrow={d.eyebrow}
          title={d.title}
          lead={d.lead}
          tone="lilac"
          decor={<Pencil className="absolute -top-3 -right-16 w-12 rotate-[-20deg] text-sky-400 max-[360px]:hidden" />}
        />

        {documents.length === 0 ? (
          <Reveal className="mt-[clamp(1.25rem,3dvh,2rem)]">
            <div className="relative flex flex-col items-center gap-4 rounded-[28px_28px_28px_10px] bg-lilac-100/60 px-5 py-7 text-center sm:flex-row sm:gap-6 sm:text-left lg:px-10">
              <span className="relative grid size-20 shrink-0 place-items-center rounded-[26px] bg-white shadow-sm">
                <FolderOpen className="size-10 text-[#7b5fd0]" aria-hidden />
                <Sparkle className="absolute -top-2 -right-2 w-5 text-gold-400" />
              </span>
              <div>
                <h3 className="text-xl font-black">{d.emptyTitle}</h3>
                <p className="mt-1 max-w-xl text-ink-soft">{d.emptyText}</p>
              </div>
            </div>
          </Reveal>
        ) : (
          <ul className="mt-[clamp(1.25rem,3dvh,2rem)] grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {documents.map((doc, i) => {
              const Icon = kindIcon[doc.kind];
              const title = doc.title[locale];
              return (
                <Reveal as="li" key={doc.id} delay={i * 0.04}>
                  <article className="flex h-full flex-col rounded-[24px] bg-white p-4 shadow-[0_14px_30px_-24px_rgba(43,45,51,.6),inset_0_0_0_1.5px_rgba(43,45,51,.06)]">
                    <div className="flex items-start gap-3">
                      <span className={`grid size-12 shrink-0 place-items-center rounded-[16px_16px_16px_5px] ${tones[i % 4]}`}>
                        <Icon className="size-6" aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <h3 className="leading-snug font-black break-words">{title}</h3>
                        <p className="mt-1 text-sm font-bold text-ink-soft">
                          <span className="sr-only">{d.type}: </span>
                          {d.kinds[doc.kind]}
                          {fmt(doc.size) && ` · ${fmt(doc.size)}`}
                        </p>
                      </div>
                    </div>
                    <div className="mt-auto flex gap-2 pt-4">
                      <a
                        href={doc.viewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-4 text-sm font-extrabold text-white"
                      >
                        <Eye className="size-4" aria-hidden />
                        {d.view}
                        <span className="sr-only">: {title}</span>
                      </a>
                      {doc.downloadUrl && (
                        <a
                          href={doc.downloadUrl}
                          download={doc.kind === "drive" ? undefined : ""}
                          className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-4 text-sm font-extrabold shadow-[inset_0_0_0_2px_#2b2d33]"
                        >
                          <Download className="size-4" aria-hidden />
                          {d.download}
                          <span className="sr-only">: {title}</span>
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
