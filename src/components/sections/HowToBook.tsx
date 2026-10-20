import { useLocale, useTranslations } from "next-intl";
import { whatsappUrl } from "@/lib/whatsapp";
import { Decor } from "@/components/layout/Decor";

const STEPS = ["one", "two", "three"] as const;

export function HowToBook() {
  const t = useTranslations("HowToBook");
  const locale = useLocale();

  const ctaUrl = whatsappUrl(
    `Hi! I'd like to plan a trip. ` +
      `(Sent from the website, language: ${locale.toUpperCase()})`,
  );

  return (
    <section
      id="how-to-book"
      aria-labelledby="how-to-book-heading"
      className="relative isolate scroll-mt-16 overflow-clip bg-paper px-4 py-20 sm:px-6 lg:scroll-mt-20 lg:px-8 lg:py-28"
    >
      <Decor
        name="dragon"
        className="bottom-4 right-2 w-64 lg:bottom-10 lg:right-8 lg:w-[28rem]"
      />
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 max-w-3xl lg:mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em]">
            {t("eyebrow")}
          </p>
          <h2
            id="how-to-book-heading"
            className="text-(length:--text-h2) font-extrabold"
          >
            {t("heading")}
          </h2>
          <p className="mt-5 text-lg">{t("intro")}</p>
        </header>

        {/* Lista ordenada: leitores de tela anunciam "1 de 3". A linha tracejada
            com a bolinha laranja lembra o traçado de uma rota no mapa. */}
        <ol className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          {STEPS.map((step, index) => (
            <li
              key={step}
              className="relative border-t-2 border-dashed border-deep/25 pt-6 before:absolute before:-top-[7px] before:left-0 before:size-3 before:rounded-full before:bg-orange"
            >
              {/* Número grande, só decorativo (a ordem já vem da lista) */}
              <span
                aria-hidden="true"
                className="block font-display text-(length:--text-display) leading-none text-teal"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-(length:--text-h3) font-bold">
                {t(`steps.${step}.title`)}
              </h3>
              <p className="mt-3 max-w-sm">{t(`steps.${step}.text`)}</p>
            </li>
          ))}
        </ol>

        <a
          href={ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 inline-flex min-h-11 items-center justify-center rounded-full bg-orange px-7 py-3 text-center font-semibold text-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          {t("cta")}
        </a>
      </div>
    </section>
  );
}
