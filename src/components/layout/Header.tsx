"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/whatsapp";
import { LanguageSwitcher } from "./LanguageSwitcher";

// Âncoras das seções da página (as seções entram nas próximas etapas)
const NAV_ITEMS = [
  { key: "trips", href: "#trips" },
  { key: "stay", href: "#stay" },
  { key: "destinations", href: "#destinations" },
  { key: "faq", href: "#faq" },
  { key: "contact", href: "#contact" },
] as const;

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.7L4 20Z" />
      <path d="M9 9.5c.4 2 2.5 4.1 4.5 4.5l1.2-1.1-1.6-1-.8.6c-.7-.3-1.4-1-1.7-1.7l.6-.8-1-1.6L9 9.5Z" />
    </svg>
  );
}

export function Header() {
  const t = useTranslations("Header");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Referências usadas para mandar o foco e prender o Tab dentro do menu
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Fundo sólido depois de rolar um pouco (listener passivo: não trava a rolagem)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu mobile aberto: trava a rolagem da página, leva o foco para dentro,
  // prende o Tab no cabeçalho, fecha com Esc (devolvendo o foco ao botão)
  // e fecha sozinho se a tela virar desktop
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Foco vai para o primeiro link do menu ao abrir
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    // Elementos focáveis e visíveis do cabeçalho (inclui o menu aberto)
    const getFocusable = () =>
      Array.from(
        headerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), select, summary, input, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.getClientRects().length > 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !headerRef.current?.contains(active);

      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  // "light" = texto claro (sobre a foto escura do hero ou sobre o menu verde)
  const light = !scrolled || menuOpen;
  const textClass = light ? "text-paper" : "text-deep";

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      {/* Link para pular direto ao conteúdo (teclado e leitores de tela) */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:rounded-full focus:bg-orange focus:px-5 focus:py-3 focus:font-semibold focus:text-deep"
      >
        {t("skipToContent")}
      </a>

      {/* Fundo separado do header para o desfoque não afetar o menu em tela cheia */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-colors duration-300 ${
          scrolled && !menuOpen
            ? "border-b border-deep/10 bg-paper/90 backdrop-blur-md"
            : "bg-transparent"
        }`}
      />

      <div className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link
          href="/"
          aria-label={t("homeLabel")}
          onClick={() => setMenuOpen(false)}
          className="font-display text-2xl font-extrabold tracking-tight lg:text-3xl"
        >
          <span className={light ? "text-sand" : "text-deep"}>Four</span>
          <span className={light ? "text-orange" : "text-teal"}>-G</span>
        </Link>

        {/* Navegação do desktop */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map(({ key, href }) => (
              <li key={key}>
                <a
                  href={href}
                  className={`inline-flex min-h-11 items-center text-base font-medium decoration-orange decoration-2 underline-offset-8 hover:underline ${textClass}`}
                >
                  {t(`nav.${key}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />

          {/* No celular, o WhatsApp fica dentro do menu */}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-orange px-5 text-sm font-semibold text-deep transition-transform hover:scale-105 sm:inline-flex"
          >
            <WhatsAppIcon />
            {t("whatsapp")}
          </a>

          <button
            type="button"
            ref={toggleRef}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
            onClick={() => setMenuOpen((value) => !value)}
            className={`inline-flex size-11 items-center justify-center rounded-full lg:hidden ${textClass}`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu mobile em tela cheia */}
      {menuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="fixed inset-0 flex flex-col overflow-y-auto bg-deep px-4 pb-8 pt-24 sm:px-6 lg:hidden"
        >
          <nav>
            <ul className="flex flex-col">
              {NAV_ITEMS.map(({ key, href }) => (
                <li key={key} className="border-b border-paper/15">
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-16 items-center font-display text-3xl font-bold text-paper"
                  >
                    {t(`nav.${key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-8">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-orange px-6 text-lg font-semibold text-deep"
            >
              <WhatsAppIcon />
              {t("whatsapp")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
