import { useLocale, useTranslations } from "next-intl";
import { whatsappUrl } from "@/lib/whatsapp";
import { Decor } from "@/components/layout/Decor";

// Ordem das paradas = ordem do roteiro clássico (as chaves vêm de messages/*.json > Route.stops)
const STOPS = [
  "labuanBajo",
  "kelorKalong",
  "padar",
  "pinkBeach",
  "komodo",
] as const;

export function Route() {
  const t = useTranslations("Route");
  const locale = useLocale();

  const ctaUrl = whatsappUrl(
    `Hi! I'd like to ask about the Komodo boat route. ` +
      `(Sent from the website, language: ${locale.toUpperCase()})`,
  );

  return (
    <section
      id="route"
      aria-labelledby="route-heading"
      className="relative isolate scroll-mt-16 overflow-clip bg-sand px-4 py-20 sm:px-6 lg:scroll-mt-20 lg:px-8 lg:py-28"
    >
      <Decor
        name="phinisi"
        className="-bottom-4 -left-16 w-72 lg:-left-24 lg:w-[34rem]"
      />
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        {/* No desktop, o título fica "grudado" enquanto a rota corre ao lado */}
        <header className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em]">
            {t("eyebrow")}
          </p>
          <h2
            id="route-heading"
            className="text-(length:--text-h2) font-extrabold"
          >
            {t("heading")}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-deep/80">{t("intro")}</p>
          <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-11 items-center rounded-full bg-orange px-6 font-semibold text-deep transition-transform hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep"
          >
            {t("cta")}
          </a>
        </header>

        <ol className="route-list">
          {STOPS.map((key, i) => (
            <li key={key} className="route-stop relative pb-12 pl-14 last:pb-0">
              {/* Trecho da linha que liga esta parada à próxima (a última não tem) */}
              {i < STOPS.length - 1 && (
                <span aria-hidden="true" className="route-seg">
                  <span className="route-seg-fill" />
                </span>
              )}
              <span
                aria-hidden="true"
                className="route-dot absolute left-0 top-1 grid size-7 place-items-center rounded-full border-2 border-orange bg-orange text-xs font-bold text-deep"
              >
                {i + 1}
              </span>
              <div className="route-body">
                <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
                  {t(`stops.${key}.name`)}
                </h3>
                <p className="mt-2 max-w-md text-deep/80">
                  {t(`stops.${key}.text`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
