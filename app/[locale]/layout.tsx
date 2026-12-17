import type { Metadata } from "next";
import { WeglotProvider } from "@weglot/translate-react/react/next";
import { isRtl, toBcp47, SITE_URL } from "../../lib/i18n";
import { LocaleProvider } from "../components/LocaleContext";
import DemoBar from "../components/DemoBar";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { SHOW_DEMO_BAR } from "../../lib/site";
import { Inter, Noto_Sans_Arabic } from "next/font/google";
import "../globals.css";

// Weglot 0.4: one URL per language (/fr, /ja, /ar...). Weglot adds hreflang and canonical tags itself.
export { generateStaticParams } from "@weglot/translate-react/react/next";
export const dynamicParams = false;

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const arabic = Noto_Sans_Arabic({ subsets: ["arabic"], weight: ["500", "700", "800"], variable: "--font-arabic", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Vantelo | Sanity + Next.js starter translated by Weglot",
  description: "Live demo of the Sanity + Weglot starter: written once in English in Sanity, served in every language with SEO built in.",
  // Link previews (Slack, LinkedIn, X). The image is app/[locale]/opengraph-image.png
  openGraph: {
    title: "Your Sanity site, in every language",
    description: "A Sanity + Next.js starter translated by Weglot: write once in Sanity, one URL per language, SEO built in.",
    siteName: "Sanity + Weglot starter",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Your Sanity site, in every language" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
    title: "Your Sanity site, in every language",
    description: "A Sanity + Next.js starter translated by Weglot: write once in Sanity, one URL per language, SEO built in.",
  },
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <html lang={toBcp47(locale)} dir={isRtl(locale) ? "rtl" : "ltr"} className={`${sans.variable} ${arabic.variable}`}>
      <body>
        <WeglotProvider>
          <LocaleProvider locale={locale}>
            {SHOW_DEMO_BAR ? <DemoBar /> : null}
            <Nav />
            <main>{children}</main>
            <Footer />
          </LocaleProvider>
        </WeglotProvider>
      </body>
    </html>
  );
}
