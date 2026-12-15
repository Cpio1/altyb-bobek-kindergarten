import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Статический экспорт в out/: на Hoster.kz сайт отдаётся как обычные файлы, без Node.js.
  output: "export",
  // Оптимизация next/image требует сервера, поэтому отдаём исходные фото.
  images: { unoptimized: true },
};

export default nextConfig;
