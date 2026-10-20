import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { Metadata, Viewport } from "next";

// Títulos: serifada com personalidade (fonte variável, peso ajustável por CSS)
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

// Texto corrido: sans limpa e legível no celular
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

// Gera as páginas estáticas de cada idioma na hora do build
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Código de idioma/região que o Open Graph usa (Facebook, WhatsApp, LinkedIn)
const OG_LOCALE: Record<string, string> = {
  en: "en_US",
  es: "es_ES",
  pt: "pt_BR",
  de: "de_DE",
  id: "id_ID",
  fr: "fr_FR",
};

// Cor da barra do navegador no celular (verde-escuro da marca)
export const viewport: Viewport = {
  themeColor: "#0F2F33",
};

// Título, descrição, canonical, hreflang e Open Graph na língua da página
export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  // hreflang: avisa o Google que existe uma versão da página em cada idioma.
  // x-default (quando o idioma do visitante não é nenhum destes) aponta para o inglês.
  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map((l) => [l, `/${l}`]),
  );
  languages["x-default"] = "/en";

  return {
    // Base para transformar os caminhos relativos abaixo em endereços completos
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      locale: OG_LOCALE[locale] ?? "en_US",
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  // Idioma inválido na URL -> 404
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Só o que os componentes interativos (cabeçalho e hero) usam vai para o navegador
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${fraunces.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider
          messages={{ Header: messages.Header, Hero: messages.Hero }}
        >
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
