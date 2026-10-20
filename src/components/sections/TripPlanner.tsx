"use client";

import { useId, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { TRIP_KEYS, tripPlanUrl } from "@/lib/whatsapp";

const fieldClass =
  "block h-12 w-full min-w-0 rounded-xl border border-deep/25 bg-white px-4 text-left text-base text-deep";
export function TripPlanner() {
  const t = useTranslations("Hero.planner");
  const locale = useLocale();

  const [trip, setTrip] = useState("unsure");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");

  // ids únicos para ligar cada <label> ao seu campo
  const uid = useId();
  const tripId = `${uid}-trip`;
  const dateId = `${uid}-date`;
  const guestsId = `${uid}-guests`;
  const titleId = `${uid}-title`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = tripPlanUrl({ trip, guests: Number(guests), date, locale });
    // Abre o WhatsApp em nova aba, sem dar acesso à nossa página
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby={titleId}
      className="w-full rounded-3xl bg-paper p-5 text-deep shadow-2xl sm:p-6"
    >
      <h2 id={titleId} className="mb-4 font-display text-2xl font-bold">
        {t("title")}
      </h2>

      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 lg:grid-cols-[2fr_1.2fr_0.8fr_auto] lg:items-end">
        <div className="col-span-2 flex flex-col gap-1.5 lg:col-span-1">
          <label htmlFor={tripId} className="text-sm font-semibold">
            {t("trip")}
          </label>
          <select
            id={tripId}
            value={trip}
            onChange={(event) => setTrip(event.target.value)}
            className={fieldClass}
          >
            {TRIP_KEYS.map((key) => (
              <option key={key} value={key}>
                {t(`options.${key}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={dateId} className="text-sm font-semibold">
            {t("date")}
          </label>
          <input
            id={dateId}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            aria-describedby={`${dateId}-hint`}
            className={`${fieldClass} appearance-none`}
          />
          <span
            id={`${dateId}-hint`}
            className="text-xs text-deep/75 lg:hidden"
          >
            {t("dateHint")}
          </span>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <label htmlFor={guestsId} className="text-sm font-semibold">
            {t("guests")}
          </label>
          <input
            id={guestsId}
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
            className={fieldClass}
          />
        </div>

        <button
          type="submit"
          className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-orange px-6 text-base font-semibold text-deep transition-transform hover:scale-105 active:scale-95 lg:col-span-1"
        >
          {t("submit")}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <p className="mt-4 text-sm text-deep/75">
        {t("note")}
        {/* No desktop o aviso da data aparece aqui (no celular fica embaixo do campo) */}
        <span aria-hidden="true" className="hidden lg:inline">
          {" "}
          · {t("dateHint")}
        </span>
      </p>
    </form>
  );
}
