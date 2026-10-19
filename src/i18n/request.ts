import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as getLocaleParam } from "next/root-params";
import { routing } from "./routing";

export default getRequestConfig(async () => {
  // Idioma vindo da URL (/pt, /de...)
  const param = await getLocaleParam();

  // Idioma inválido na URL -> 404
  if (!hasLocale(routing.locales, param)) {
    notFound();
  }

  return {
    locale: param,
    // Carrega só o arquivo do idioma atual
    messages: (await import(`../../messages/${param}.json`)).default,
  };
});
