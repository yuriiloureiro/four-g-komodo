"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { whatsappUrl } from "@/lib/whatsapp";

// Botão flutuante do WhatsApp, só no celular/tablet (lg:hidden).
// Aparece depois de passar da capa.
export function FloatingWhatsApp() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    // Confere a posição inicial (ex.: página recarregada no meio do scroll)
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  const href = whatsappUrl(
    `Hi! I'd like to know more about trips and rooms. ` +
      `(Sent from the website, language: ${locale.toUpperCase()})`,
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp")}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-orange text-deep shadow-lg motion-safe:transition-all motion-safe:duration-300 lg:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.7L4 20Z" />
        <path d="M9 9.5c.4 2 2.5 4.1 4.5 4.5l1.2-1.1-1.6-1-.8.6c-.7-.3-1.4-1-1.7-1.7l.6-.8-1-1.6L9 9.5Z" />
      </svg>
    </a>
  );
}
