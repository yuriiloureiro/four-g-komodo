// Endereço base do site, sem barra no final. Usado em canonical, hreflang,
// sitemap, Open Graph e dados estruturados.
//
// Ordem de prioridade:
// 1) SITE_URL (você define no Vercel quando tiver o domínio: https://www.exemplo.com)
// 2) VERCEL_PROJECT_PRODUCTION_URL (o Vercel preenche sozinho, sem https://)
// 3) localhost, só no seu computador
function resolveSiteUrl(): string {
  const fromEnv = process.env.SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

export const SITE_NAME = "FOUR-G Home Stay & Komodo Tour";
