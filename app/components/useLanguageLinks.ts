"use client";
import { usePathname } from "next/navigation";
import { localizePath } from "@weglot/translate-react/react";
import { LOCALES, splitLocale, toBcp47 } from "../../lib/i18n";

// Most common languages first, then any other language of your Weglot project.
const ORDER = ["en", "fr", "es", "de", "it", "pt", "br", "nl", "ja", "zh", "tw", "ko", "ar", "he"];
const rank = (l: string) => (ORDER.indexOf(l) === -1 ? 99 : ORDER.indexOf(l));

// Each language in its own name: "Français", "日本語", "العربية"...
export function nativeName(code: string) {
  try {
    const tag = toBcp47(code);
    const n = new Intl.DisplayNames([tag], { type: "language" }).of(tag) || code;
    return n.charAt(0).toLocaleUpperCase(tag) + n.slice(1);
  } catch {
    return code.toUpperCase();
  }
}

// The same page in every language, as real links (/fr/blog, /ja/blog...) that search engines follow.
export function useLanguageLinks() {
  const { path } = splitLocale(usePathname() || "/");
  return [...LOCALES]
    .sort((a, b) => rank(a) - rank(b))
    .map((l) => ({ code: l, href: localizePath(path, l), name: nativeName(l) }));
}

export const rememberLanguage = (l: string) => {
  document.cookie = `locale=${l}; path=/; max-age=31536000`;
};
