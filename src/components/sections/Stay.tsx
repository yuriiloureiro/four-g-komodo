import { useLocale, useTranslations } from "next-intl";
import { BEDS_RATING, ROOMS, STAY_FEES } from "@/data/stay";
import { formatIdr } from "@/lib/format";
import { roomInquiryUrl } from "@/lib/whatsapp";

// Marcador simples (decorativo) para a lista de comodidades.
function Check({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`mt-1 size-4 shrink-0 ${className}`}
    >
      <path d="m4 10 4 4 8-8" />
    </svg>
  );
}

export function Stay() {
  const t = useTranslations("Stay");
  const locale = useLocale();

  // Nota no formato do idioma (9.1 em inglês, 9,1 em português etc.)
  const score = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
  }).format(BEDS_RATING.score);

  return (
    <section
      id="stay"
      aria-labelledby="stay-heading"
      className="scroll-mt-16 bg-paper px-4 py-20 sm:px-6 lg:scroll-mt-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 max-w-3xl lg:mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em]">
            {t("eyebrow")}
          </p>
          <h2
            id="stay-heading"
            className="text-(length:--text-h2) font-extrabold"
          >
            {t("heading")}
          </h2>
          <p className="mt-5 text-lg">{t("intro")}</p>
        </header>

        {/* Mobile: cards empilhados. Desktop: 3 colunas, o quarto "featured" fica escuro. */}
        <ul className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {ROOMS.map((room) => {
            const dark = room.featured;
            return (
              <li
                key={room.key}
                className={`flex flex-col rounded-3xl p-6 sm:p-8 ${
                  dark
                    ? "bg-deep text-paper"
                    : "border border-deep/15 bg-sand/40"
                }`}
              >
                <h3 className="text-(length:--text-h3) font-bold">
                  {t(`rooms.${room.key}.name`)}
                </h3>

                {/* O tamanho do quarto é o "visual" do card */}
                <p
                  className={`mt-4 font-display text-(length:--text-h1) leading-none ${
                    dark ? "text-orange" : "text-deep"
                  }`}
                >
                  {t("size", { size: room.size })}
                </p>

                <div className="mt-6 space-y-1">
                  <p className="font-semibold">{t(`rooms.${room.key}.bed`)}</p>
                  <p>{t(`rooms.${room.key}.bath`)}</p>
                  <p>{t(`rooms.${room.key}.view`)}</p>
                </div>

                <ul
                  className={`mt-6 space-y-2 border-t pt-6 text-[0.95rem] ${
                    dark ? "border-paper/20" : "border-deep/15"
                  }`}
                >
                  {room.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Check className={dark ? "text-orange" : "text-teal"} />
                      <span>{t(`features.${feature}`)}</span>
                    </li>
                  ))}
                </ul>

                {/* mt-auto: o botão fica sempre alinhado na base dos 3 cards */}
                <a
                  href={roomInquiryUrl(room.key, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-orange px-6 py-3 text-center font-semibold text-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  {t("book")}
                </a>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-sm">
          {t("bedsRating", { score, count: BEDS_RATING.count })}
        </p>

        <div className="mt-10 border-t border-deep/15 pt-8">
          <h3 className="text-lg font-bold">{t("extrasTitle")}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            <li>
              {t("extras.scooter", {
                scooter: formatIdr(locale, STAY_FEES.scooterPerDay),
              })}
            </li>
            <li>
              {t("extras.laundry", {
                laundry: formatIdr(locale, STAY_FEES.laundryPerKg),
              })}
            </li>
            <li>{t("extras.transfer")}</li>
          </ul>
          <p className="mt-6 text-sm">{t("photosHint")}</p>
        </div>
      </div>
    </section>
  );
}
