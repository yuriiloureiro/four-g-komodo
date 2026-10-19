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

  // Textos gerais + textos dos passeios (arquivo separado, só do idioma atual)
  const [common, trips] = await Promise.all([
    import(`../../messages/${param}.json`),
    import(`../../messages/trips/${param}.json`),
  ]);

  return {
    locale: param,
    messages: { ...common.default, Trips: trips.default },
  };
});
