// next.config.ts
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Liga o next-intl (encontra src/i18n/request.ts automaticamente)
const withNextIntl = createNextIntlPlugin();

const isProd = process.env.NODE_ENV === "production";

// CSP: lista do que o site pode carregar. Tudo só do próprio domínio.
// 'unsafe-inline' é necessário porque o Next injeta pequenos scripts/estilos no HTML.
// Se adicionarmos Analytics, Turnstile etc., o domínio deles entra aqui.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  // Obriga HTTPS por 2 anos (inclui subdomínios). Sem "preload" por enquanto.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // A CSP só vale em produção (o modo dev do Next precisa de eval)
  ...(isProd ? [{ key: "Content-Security-Policy", value: csp }] : []),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Não anunciar "X-Powered-By: Next.js"
  poweredByHeader: false,
  turbopack: {
    // Raiz do projeto: evita o aviso do package-lock.json solto em C:\Users\loure
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // 7 dias de cache + atualização em segundo plano por mais 1 dia.
        // Se trocar um arquivo, prefira dar um nome novo.
        source: "/(videos|brand|images)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
