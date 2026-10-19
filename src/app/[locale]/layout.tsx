import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import "./globals.css";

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

// Título e descrição na língua da página
export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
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
