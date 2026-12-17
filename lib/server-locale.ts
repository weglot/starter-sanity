import { getRequestLocale } from "@weglot/translate-react/react/next";
import { toBcp47, type Locale } from "./i18n";

// The language of the current page, given by Weglot from the URL.
export async function getLocale(): Promise<Locale> {
  return getRequestLocale();
}

// Demo prices: plans are stored in USD in Sanity and shown in the visitor's currency.
// Fixed demo rates, replace them with your real price lists.
const CURRENCIES: Record<string, { code: string; rate: number }> = {
  en: { code: "USD", rate: 1 },
  fr: { code: "EUR", rate: 0.9 },
  es: { code: "EUR", rate: 0.9 },
  de: { code: "EUR", rate: 0.9 },
  it: { code: "EUR", rate: 0.9 },
  ja: { code: "JPY", rate: 150 },
  ar: { code: "AED", rate: 3.7 },
  br: { code: "BRL", rate: 5 },
};

export function formatPrice(usd: number, locale: Locale) {
  const c = CURRENCIES[locale] || CURRENCIES.en;
  const value = c.code === "JPY" ? Math.round((usd * c.rate) / 100) * 100 : Math.round(usd * c.rate);
  return new Intl.NumberFormat(toBcp47(locale), { style: "currency", currency: c.code, maximumFractionDigits: 0 }).format(value);
}

export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(toBcp47(locale), { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
}

export function formatNumber(n: number, locale: Locale) {
  return new Intl.NumberFormat(toBcp47(locale)).format(n);
}
