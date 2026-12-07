import { media } from "@/lib/media";

/**
 * Официальные документы детского сада.
 *
 * Как добавить документ:
 *  1) PDF-файл — положите в public/documents/ (появится автоматически), или
 *  2) Ссылку Google Drive / внешний PDF — добавьте объект в массив `linkedDocuments`:
 *     { title: { ru: "Устав", kz: "Жарғы" }, url: "https://drive.google.com/file/d/<ID>/view" }
 *
 * Не добавляйте сюда документы, которых нет на самом деле.
 */
export type LinkedDocument = {
  title: { ru: string; kz: string };
  url: string;
  /** Ссылка ведёт на папку (а не на отдельный файл): показываем только «Просмотреть». */
  folder?: boolean;
};

export const linkedDocuments: LinkedDocument[] = [
  {
    // Публичная папка в Облаке Mail.ru «Документы (Алтын Бобек)»
    title: { ru: "Документы детского сада", kz: "Балабақша құжаттары" },
    url: "https://cloud.mail.ru/public/RYLp/rSLuTyJMS",
    folder: true,
  },
];

export type DocKind = "pdf" | "drive" | "word" | "excel" | "image" | "file" | "folder";

export type SiteDocument = {
  id: string;
  title: { ru: string; kz: string };
  kind: DocKind;
  viewUrl: string;
  downloadUrl: string | null;
  size?: number;
};

function driveId(url: string) {
  return url.match(/\/d\/([\w-]{10,})/)?.[1] ?? url.match(/[?&]id=([\w-]{10,})/)?.[1] ?? null;
}

function kindOf(name: string): DocKind {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "pdf";
  if (ext === "doc" || ext === "docx") return "word";
  if (ext === "xls" || ext === "xlsx") return "excel";
  if (["jpg", "jpeg", "png", "webp"].includes(ext)) return "image";
  return "file";
}

function fromLink(doc: LinkedDocument, i: number): SiteDocument {
  if (doc.folder) {
    return { id: `link-${i}`, title: doc.title, kind: "folder", viewUrl: doc.url, downloadUrl: null };
  }
  const isDrive = /drive\.google\.com|docs\.google\.com/.test(doc.url);
  if (isDrive) {
    const id = driveId(doc.url);
    const isFile = /drive\.google\.com\/(file|open|uc)/.test(doc.url);
    return {
      id: `link-${i}`,
      title: doc.title,
      kind: "drive",
      viewUrl: id && isFile ? `https://drive.google.com/file/d/${id}/view` : doc.url,
      downloadUrl: id && isFile ? `https://drive.google.com/uc?export=download&id=${id}` : null,
    };
  }
  const kind = kindOf(new URL(doc.url).pathname);
  return { id: `link-${i}`, title: doc.title, kind, viewUrl: doc.url, downloadUrl: kind === "pdf" ? doc.url : null };
}

function prettify(name: string) {
  return decodeURIComponent(name)
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .trim();
}

export const documents: SiteDocument[] = [
  ...linkedDocuments.map(fromLink),
  ...media.documents.map((d, i) => {
    const title = prettify(d.name);
    return {
      id: `file-${i}`,
      title: { ru: title, kz: title },
      kind: kindOf(d.name),
      viewUrl: d.src,
      downloadUrl: d.src,
      size: d.size,
    };
  }),
];
