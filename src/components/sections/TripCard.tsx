import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { FEES, type Trip } from "@/data/trips";
import { fill, formatIdr } from "@/lib/format";
import { tripInquiryUrl } from "@/lib/whatsapp";

type ItineraryItem = {
  label: string;
  title: string;
  meals?: string;
  summary?: string;
};
type Extra = { title: string; text?: string; items?: string[] };

export function TripCard({ trip }: { trip: Trip }) {
  const t = useTranslations("Trips");
  const locale = useLocale();
  const base = `items.${trip.key}`;

  // Listas vêm dos arquivos de tradução (t.raw devolve o texto sem processar)
  const highlights = t.raw(`${base}.highlights`) as string[];
  const itinerary = t.raw(`${base}.itinerary`) as ItineraryItem[];
  const includes = t.raw(`${base}.includes`) as string[];
  const excludes = t.raw(`${base}.excludes`) as string[];
  const extras = (
    t.has(`${base}.extras`) ? t.raw(`${base}.extras`) : []
  ) as Extra[];
  const notes = (
    t.has(`${base}.notes`) ? t.raw(`${base}.notes`) : []
  ) as string[];

  // Valores que entram nos textos no lugar de {entrance}, {kutaPickup}...
  const fees = {
    entrance: formatIdr(locale, FEES.entrance),
    entranceForeign: formatIdr(locale, FEES.entranceForeign),
    entranceLocal: formatIdr(locale, FEES.entranceLocal),
    kutaPickup: formatIdr(locale, FEES.kutaPickup),
  };

  const hasPrices = trip.priceGroups.length > 0;

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-paper shadow-sm">
      <div className="relative aspect-[4/3] overflow-hidden bg-deep">
        <Image
          src={trip.image}
          alt={t(`${base}.imageAlt`)}
          fill
          sizes="(min-width: 1280px) 600px, (min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
        <p className="absolute left-4 top-4 rounded-full bg-paper px-4 py-1.5 text-sm font-semibold text-deep">
          {t("days", { count: trip.durationDays })}
          {trip.nights > 0 && ` · ${t("nights", { count: trip.nights })}`}
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5 sm:p-7">
        <div>
          <h3 className="text-(length:--text-h3) font-bold">
            {t(`${base}.name`)}
          </h3>
          <p className="mt-2">{t(`${base}.tagline`)}</p>
        </div>

        <ul className="flex flex-wrap gap-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-full bg-sand px-3 py-1 text-sm font-medium"
            >
              {item}
            </li>
          ))}
        </ul>

        <p className="text-sm text-deep/75">{t(`${base}.departures`)}</p>

        {/* Preço "a partir de". fromToConfirm no trips.ts = valor a confirmar com o cliente */}
        <div>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-sm font-semibold uppercase tracking-wide">
              {t("from")}
            </span>
            <span className="font-display text-3xl font-extrabold">
              {formatIdr(locale, trip.fromIdr)}
            </span>
            <span className="text-sm text-deep/75">{t("perPerson")}</span>
          </div>
          {t.has(`${base}.priceNote`) && (
            <p className="mt-1 text-sm text-deep/75">
              {t(`${base}.priceNote`)}
            </p>
          )}
        </div>

        <details className="group rounded-2xl border border-deep/15">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-semibold [&::-webkit-details-marker]:hidden">
            {hasPrices ? `${t("itinerary")} · ${t("prices")}` : t("itinerary")}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5 shrink-0 transition-transform group-open:rotate-180"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>

          <div className="flex flex-col gap-7 px-4 pb-5 pt-2">
            {/* Roteiro */}
            <ol className="flex flex-col gap-5 border-l-2 border-sand pl-5">
              {itinerary.map((item) => (
                <li key={`${item.label}-${item.title}`}>
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal">
                    {item.label}
                  </p>
                  <p className="font-semibold">{item.title}</p>
                  {item.meals && (
                    <p className="text-sm text-deep/75">
                      {t("meals")}: {item.meals}
                    </p>
                  )}
                  {item.summary && <p className="mt-1">{item.summary}</p>}
                </li>
              ))}
            </ol>

            {/* Informações extras (ponto de encontro, o que levar...) */}
            {extras.map((extra) => (
              <div key={extra.title}>
                <h4 className="font-semibold">{extra.title}</h4>
                {extra.text && <p className="mt-1">{fill(extra.text, fees)}</p>}
                {extra.items && (
                  <ul className="mt-1 list-disc space-y-1 pl-5 marker:text-teal">
                    {extra.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Tabela de preços */}
            {hasPrices && (
              <div>
                <h4 className="font-semibold">{t("prices")}</h4>
                {trip.priceGroups.map((group) => (
                  <div key={group.boat ?? "default"} className="mt-2">
                    {group.boat && (
                      <p className="text-sm font-semibold text-teal">
                        {t(`boats.${group.boat}`)}
                      </p>
                    )}
                    <dl>
                      {group.tiers.map(({ tier, idr }) => (
                        <div
                          key={tier}
                          className="flex items-baseline justify-between gap-4 border-b border-deep/10 py-2"
                        >
                          <dt>{t(`tiers.${tier}`)}</dt>
                          <dd className="whitespace-nowrap font-semibold">
                            {formatIdr(locale, idr)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            )}

            {/* Incluído / não incluído */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="font-semibold">{t("included")}</h4>
                <ul className="mt-1 list-disc space-y-1 pl-5 marker:text-teal">
                  {includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold">{t("notIncluded")}</h4>
                <ul className="mt-1 list-disc space-y-1 pl-5 marker:text-deep/50">
                  {excludes.map((item) => (
                    <li key={item}>{fill(item, fees)}</li>
                  ))}
                </ul>
              </div>
            </div>

            {notes.length > 0 && (
              <div>
                <h4 className="font-semibold">{t("goodToKnow")}</h4>
                <ul className="mt-1 list-disc space-y-1 pl-5 marker:text-teal">
                  {notes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </details>

        <a
          href={tripInquiryUrl(trip.key, locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-12 items-center justify-center rounded-full bg-orange px-6 text-center font-semibold text-deep transition-transform hover:scale-[1.02] active:scale-95"
        >
          {t("bookCta")}
        </a>
      </div>
    </article>
  );
}
