import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { SITE_CONFIG } from "@/lib/constants";

// Polices auto-hébergées (fichiers locaux) : le build statique ne dépend plus
// d'un accès réseau à fonts.googleapis.com.
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-600-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

// Didone d'affichage du hero (Bodoni Moda, axe optique variable).
const bodoni = localFont({
  src: [
    { path: "./fonts/bodoni-moda-latin-variable.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--font-bodoni",
  display: "swap",
  adjustFontFallback: false,
});

const sourceSerif = localFont({
  src: [
    { path: "./fonts/source-serif-4-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/source-serif-4-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/source-serif-4-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/source-serif-4-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/source-serif-4-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/source-serif-4-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-source-serif",
  display: "swap",
});

// viewport-fit=cover : indispensable pour que env(safe-area-inset-*) soit
// renseigné sur iOS (encoche et barre d'accueil).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | Maison Florale & Scénographie Végétale à Lomé`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Fleuriste d'art et scénographe végétal de référence à Lomé, Togo. Bouquets signatures, compositions sur mesure et décors d'exception pour mariages et réceptions.",
  keywords: [
    "Roseraie Das",
    "fleuriste Lomé",
    "bouquets Togo",
    "scénographie florale Lomé",
    "mariage floral Togo",
    "livraison fleurs Lomé",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${jakarta.variable} ${bodoni.variable} ${sourceSerif.variable}`}
    >
      <body className="min-h-screen bg-ivory font-sans text-ink antialiased overflow-x-hidden flex flex-col">
        <CustomCursor />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
