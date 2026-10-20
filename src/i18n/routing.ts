import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Idiomas do site: inglês (base), espanhol, português, alemão e indonésio
  locales: ["en", "es", "pt", "de", "id", "fr"],
  // Idioma usado quando o visitante não tem preferência detectada
  defaultLocale: "en",
  // Já definimos o hreflang no HTML e no sitemap; evita um segundo, conflitante, no cabeçalho HTTP
  alternateLinks: false,
});

// Tipo "en" | "es" | "pt" | "de" | "id", útil para tipar o código
export type Locale = (typeof routing.locales)[number];
