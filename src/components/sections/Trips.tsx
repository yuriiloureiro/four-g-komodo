import { useTranslations } from "next-intl";
import { TRIPS } from "@/data/trips";
import { TripCard } from "./TripCard";

export function Trips() {
  const t = useTranslations("Trips");

  return (
    <section
      id="trips"
      aria-labelledby="trips-heading"
      className="scroll-mt-16 bg-sand px-4 py-20 sm:px-6 lg:scroll-mt-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 max-w-3xl lg:mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em]">
            {t("eyebrow")}
          </p>
          <h2
            id="trips-heading"
            className="text-(length:--text-h2) font-extrabold"
          >
            {t("heading")}
          </h2>
          <p className="mt-5 text-lg">{t("intro")}</p>
        </header>

        {/* items-start: abrir o roteiro de um card não estica o vizinho */}
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
          {TRIPS.map((trip) => (
            <TripCard key={trip.key} trip={trip} />
          ))}
        </div>

        <p className="mt-10 text-sm">{t("pricesNote")}</p>
      </div>
    </section>
  );
}
