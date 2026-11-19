import type { Metadata, Viewport } from "next";
import { Nunito, Caveat } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-body",
  display: "swap",
});
const caveat = Caveat({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-hand-face",
  display: "swap",
  weight: ["600", "700"],
});

const title = "Алтын-Бөбек — Қарасай ауылындағы бөбекжай-балабақша";
const description =
  "«Алтын-Бөбек» бөбекжай-балабақшасы: 6 топ, 3–5 жастағы балалар, төрт мезгіл тамақтану, жұмыс уақыты 07:30–18:00. Қарасай ауылы, Жібек жолы көшесі, 4. Ясли-детский сад «Алтын-Бобек»: 6 групп, дети 3–5 лет. Тел.: +7 701 487 45 08.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Алтын-Бөбек",
  openGraph: { title, description, type: "website", locale: "kk_KZ", alternateLocale: ["ru_RU"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fffbf2",
  colorScheme: "only light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" className={`${nunito.variable} ${caveat.variable}`} style={{ colorScheme: "light" }}>
      <head>
        <meta name="color-scheme" content="only light" />
        <meta name="supported-color-schemes" content="light" />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
