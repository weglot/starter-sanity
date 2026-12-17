"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "./LocaleContext";
import { nativeName, rememberLanguage, useLanguageLinks } from "./useLanguageLinks";

// The language switcher in the header. It stays visible on every page, even without the demo bar.
export default function LanguageMenu() {
  const locale = useLocale();
  const links = useLanguageLinks();
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);
  return (
    <details className="langmenu" ref={ref} translate="no">
      <summary aria-label="Language">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
        </svg>
        <span>{nativeName(locale)}</span>
      </summary>
      <div className="langlist">
        {links.map((l) => (
          <a key={l.code} href={l.href} hrefLang={l.code} lang={l.code} className={l.code === locale ? "on" : ""} onClick={() => rememberLanguage(l.code)}>
            {l.name}
            <em>{l.code.toUpperCase()}</em>
          </a>
        ))}
      </div>
    </details>
  );
}
