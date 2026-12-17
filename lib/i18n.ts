// Languages come from your Weglot project (read at build time in next.config.ts).
// The original language lives at "/", each translation at "/<code>" (e.g. /fr, /es).
// Weglot handles the routing, hreflang and canonical tags itself (localePersistence: "path").
export type Locale = string;
export const LOCALES: Locale[] = (process.env.NEXT_PUBLIC_LOCALES || "en").split(",");
export const DEFAULT_LOCALE: Locale = process.env.NEXT_PUBLIC_SOURCE_LOCALE || LOCALES[0];
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// "/fr/blog" -> { locale: "fr", path: "/blog" }, "/blog" -> { locale: "en", path: "/blog" }
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const first = pathname.split("/")[1];
  if (first && first !== DEFAULT_LOCALE && LOCALES.includes(first)) {
    const rest = pathname.slice(first.length + 1);
    return { locale: first as Locale, path: rest || "/" };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
}

// Weglot uses a few codes that differ from the web standard (BCP 47).
// URLs and hreflang keep the Weglot code (/br); <html lang>, prices and dates use the standard one.
const WEGLOT_TO_BCP47: Record<string, string> = { br: "pt-BR", tw: "zh-TW", zh: "zh-CN", no: "nb" };
export function toBcp47(code: Locale): string {
  return WEGLOT_TO_BCP47[code] || code;
}

// Right-to-left languages get <html dir="rtl">
const RTL = ["ar", "he", "fa", "ur", "ps", "sd", "yi", "ug", "ckb", "dv"];
export function isRtl(code: Locale): boolean {
  return RTL.includes(toBcp47(code).split("-")[0]);
}
