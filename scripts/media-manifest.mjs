// Сканирует папку public и записывает найденные медиафайлы в src/generated/media.json.
// Запускается автоматически перед `npm run dev` и `npm run build`.
//
//   Главный экран   — main-page.(png|jpg|jpeg|webp|avif) в public/, public/hero/ или public/gallery/
//   «Біз туралы»    — main-page2: фото (png|jpg|webp) ИЛИ видео (mp4|webm|mov) в public/, public/hero/ или public/gallery/
//                     постер для видео (необязательно): main-page2-poster.(jpg|png|webp)
//                     если main-page2 нет — берётся фото ABOUT_FALLBACK из галереи
//                     (или первое горизонтальное фото галереи)
//   Логотип         — logo.(png|webp|svg) в public/ (PNG с прозрачным фоном)
//   Галерея         — все изображения из public/gallery/ (в алфавитном порядке)
//   Питание         — public/food/breakfast.*, lunch.*, snack.*, fourth.*
//   Документы       — PDF / DOCX / изображения из public/documents/
import { readdir, readFile, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const pub = path.join(root, "public");
const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const VIDEO = /\.(mp4|webm|mov)$/i;
const DOC = /\.(pdf|docx?|xlsx?|jpe?g|png|webp)$/i;
const MAIN_DIRS = ["", "hero", "gallery"];
// Фото для «О нас», пока нет main-page2: занятия на летней площадке с видом на территорию сада.
const ABOUT_FALLBACK = "image7.jpeg";

/** Размеры JPEG / PNG / WebP без сторонних зависимостей (с учётом EXIF-поворота). */
function imageSize(buf) {
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    let rotated = false;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      const len = buf.readUInt16BE(offset + 2);
      if (marker === 0xe1 && buf.toString("ascii", offset + 4, offset + 8) === "Exif") {
        rotated = exifRotated(buf, offset + 10);
      }
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        const height = buf.readUInt16BE(offset + 5);
        const width = buf.readUInt16BE(offset + 7);
        return rotated ? { width: height, height: width } : { width, height };
      }
      offset += 2 + len;
    }
  }
  return null;
}

function exifRotated(buf, tiff) {
  try {
    const le = buf.toString("ascii", tiff, tiff + 2) === "II";
    const u16 = (o) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
    const u32 = (o) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
    const ifd = tiff + u32(tiff + 4);
    const count = u16(ifd);
    for (let i = 0; i < count; i++) {
      const entry = ifd + 2 + i * 12;
      if (u16(entry) === 0x0112) return u16(entry + 8) >= 5;
    }
  } catch {
    /* повреждённый EXIF — считаем, что поворота нет */
  }
  return false;
}

async function files(dir) {
  try {
    return (await readdir(path.join(pub, dir))).filter((f) => !f.startsWith("."));
  } catch {
    return [];
  }
}

const url = (dir, name) => `/${dir ? `${dir}/` : ""}${encodeURIComponent(name)}`;
const byName = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" });

async function image(dir, name) {
  const size = imageSize(await readFile(path.join(pub, dir, name)));
  if (!size || !size.width || !size.height) return null; // битый файл не показываем
  return { name, src: url(dir, name), ...size };
}

async function findImage(dirs, re) {
  for (const dir of dirs) {
    for (const name of await files(dir)) {
      if (IMAGE.test(name) && re.test(name)) {
        const img = await image(dir, name);
        if (img) return img;
      }
    }
  }
  return null;
}

async function findFile(dirs, re) {
  for (const dir of dirs) {
    const name = (await files(dir)).find((f) => re.test(f));
    if (name) return url(dir, name);
  }
  return null;
}

const hero = await findImage(MAIN_DIRS, /^main-page\.[a-z]+$/i);
const poster = await findImage(MAIN_DIRS, /^main-page2-poster\.[a-z]+$/i);
const videoSrc = await findFile(MAIN_DIRS, /^main-page2\.(mp4|webm|mov)$/i);
const aboutImage = await findImage(MAIN_DIRS, /^main-page2\.[a-z]+$/i);

let logo = await findImage([""], /^logo\.(png|webp)$/i);
if (!logo) {
  const svg = await findFile([""], /^logo\.svg$/i);
  if (svg) logo = { name: "logo.svg", src: svg, width: 0, height: 0 };
}

const gallery = [];
for (const name of await files("gallery")) {
  if (!IMAGE.test(name) || /^(main-page|logo\.)/i.test(name)) continue;
  const img = await image("gallery", name);
  if (img) gallery.push(img);
}
gallery.sort(byName);

const aboutFallback =
  gallery.find((g) => g.name.toLowerCase() === ABOUT_FALLBACK.toLowerCase()) ??
  gallery.find((g) => g.width > g.height) ??
  null;
const about = videoSrc
  ? { type: "video", src: videoSrc, poster: poster?.src ?? null }
  : aboutImage
    ? { type: "image", ...aboutImage }
    : aboutFallback
      ? { type: "image", ...aboutFallback }
      : null;

const food = {};
for (const key of ["breakfast", "lunch", "snack", "fourth"]) {
  const img = await findImage(["food"], new RegExp(`^${key}\\.[a-z]+$`, "i"));
  if (img) food[key] = img;
}

const documents = [];
for (const name of await files("documents")) {
  if (!DOC.test(name) || VIDEO.test(name)) continue;
  const { size } = await stat(path.join(pub, "documents", name));
  if (size > 0) documents.push({ name, src: url("documents", name), size });
}
documents.sort(byName);

await mkdir(path.join(root, "src", "generated"), { recursive: true });
await writeFile(
  path.join(root, "src", "generated", "media.json"),
  JSON.stringify({ hero, about, logo, gallery, food, documents }, null, 2) + "\n",
);

console.log(
  `[media] hero: ${hero?.src ?? "—"} · about: ${about?.src ?? "—"} · logo: ${logo?.src ?? "—"} · gallery: ${gallery.length} · food: ${Object.keys(food).length} · documents: ${documents.length}`,
);
