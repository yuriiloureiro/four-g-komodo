"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

// Nomes escritos no próprio idioma (padrão para seletores de idioma)
const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
  pt: "Português",
  de: "Deutsch",
  id: "Bahasa Indonesia",
  fr: "Français",
};

export function LanguageSwitcher() {
  const t = useTranslations("Header");
  const locale = useLocale() as Locale;
  const pathname = usePathname(); // caminho atual, sem o prefixo do idioma
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Fecha ao clicar fora ou apertar Esc (devolvendo o foco ao botão)
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="language-menu"
        aria-label={`${t("language")}: ${LOCALE_NAMES[locale]}`}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-deep/25 bg-paper px-4 text-sm font-semibold uppercase tracking-wide text-deep transition-colors hover:bg-sand"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
        </svg>
        {locale}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          id="language-menu"
          className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-deep/10 bg-paper p-1 shadow-xl"
        >
          {routing.locales.map((code) => {
            const isCurrent = code === locale;
            return (
              <li key={code}>
                <Link
                  href={pathname}
                  locale={code}
                  lang={code}
                  hrefLang={code}
                  aria-current={isCurrent ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center justify-between rounded-xl px-4 text-base text-deep transition-colors hover:bg-sand ${
                    isCurrent ? "bg-sand font-semibold" : ""
                  }`}
                >
                  {LOCALE_NAMES[code]}
                  <span className="text-xs font-semibold uppercase tracking-wide text-teal">
                    {code}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
