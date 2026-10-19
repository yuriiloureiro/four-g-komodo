import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { DESTINATIONS } from "@/data/destinations";
import { whatsappUrl } from "@/lib/whatsapp";

export function Destinations() {
  const t = useTranslations("Destinations");
  const locale = useLocale();

  const ctaUrl = whatsappUrl(
    `Hi! I'd like to know which places I can visit on a trip. ` +
      `(Sent from the website, language: ${locale.toUpperCase()})`,
  );

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="scroll-mt-16 overflow-hidden bg-deep px-4 py-20 text-paper sm:px-6 lg:scroll-mt-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 max-w-3xl lg:mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-orange">
            {t("eyebrow")}
          </p>
          <h2
            id="destinations-heading"
            className="text-(length:--text-h2) font-extrabold"
          >
            {t("heading")}
          </h2>
          <p className="mt-5 text-lg text-paper/85">{t("intro")}</p>
        </header>

        {/* Mobile/tablet: carrossel com "imã" (scroll-snap, sem JavaScript).
            Desktop (lg): grade assimétrica de 12 colunas, 7 + 5 e depois 5 + 7. */}
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-12 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0">
          {DESTINATIONS.map((place) => (
            <li
              key={place.key}
              className={`group relative aspect-[4/5] w-[78vw] max-w-[22rem] shrink-0 snap-center overflow-hidden rounded-3xl lg:aspect-auto lg:h-[30rem] lg:w-auto lg:max-w-none ${
                place.wide ? "lg:col-span-7" : "lg:col-span-5"
              }`}
            >
              <Image
                src={place.image}
                alt={t(`items.${place.key}.alt`)}
                fill
                sizes={
                  place.wide
                    ? "(min-width: 1024px) 58vw, 78vw"
                    : "(min-width: 1024px) 42vw, 78vw"
                }
                className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
              />
              {/* Degradê para o texto continuar legível sobre qualquer foto */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                  {t(`items.${place.key}.tag`)}
                </p>
                <h3 className="mt-2 font-display text-(length:--text-h3) font-bold">
                  {t(`items.${place.key}.name`)}
                </h3>
                <p className="mt-2 max-w-md text-[0.95rem] text-paper/90">
                  {t(`items.${place.key}.text`)}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-sm text-paper/70 lg:hidden">{t("swipe")} →</p>

        <a
          href={ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex min-h-11 items-center justify-center rounded-full bg-orange px-7 py-3 text-center font-semibold text-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          {t("cta")}
        </a>
      </div>
    </section>
  );
}
