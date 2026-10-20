"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";

// Elementos que entram com animação ao rolar a página.
// Para animar outro elemento, acrescente um seletor CSS aqui.
const ALWAYS = [
  "main > section[aria-label] > ul > li", // faixa de confiança
  "#trips > div > header",
  "#trips article",
  "#stay > div > header",
  "#stay > div > ul > li",
  "#destinations > div > header",
  "#how-to-book > div > header",
  "#how-to-book ol > li",
  "#faq header",
  "#faq details",
  "#contact > div > div",
];

// No celular os destinos são um carrossel horizontal, então só animam no desktop.
const DESKTOP_ONLY = ["#destinations > div > ul > li"];

export function RevealOnScroll() {
  const locale = useLocale();

  useEffect(() => {
    // Sem animação para quem pediu "reduzir movimento" ou em navegador antigo
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const selectors = isDesktop ? [...ALWAYS, ...DESKTOP_ONLY] : ALWAYS;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(selectors.join(",")),
    );

    // Cada elemento recebe um atraso conforme sua posição no grupo (mesmo pai),
    // para os cards entrarem em sequência, e não todos juntos.
    const counters = new Map<Element, number>();
    const viewportBottom = window.innerHeight * 0.92;

    for (const el of targets) {
      const parent = el.parentElement;
      if (!parent) continue;
      const index = counters.get(parent) ?? 0;
      counters.set(parent, index + 1);

      el.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 90}ms`);
      el.classList.add("reveal");
      // Já está na tela ao carregar? Não esconde (evita "piscar").
      if (el.getBoundingClientRect().top < viewportBottom) {
        el.classList.add("is-visible");
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of targets) {
      if (!el.classList.contains("is-visible")) observer.observe(el);
    }

    // Só agora o CSS passa a esconder os elementos que ainda não apareceram
    document.documentElement.dataset.reveal = "on";

    return () => {
      observer.disconnect();
      delete document.documentElement.dataset.reveal;
      for (const el of targets) el.classList.remove("reveal", "is-visible");
    };
  }, [locale]);

  return null;
}
