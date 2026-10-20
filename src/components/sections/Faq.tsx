import { useLocale, useTranslations } from "next-intl";
import { STAY_FEES } from "@/data/stay";
import { formatIdr } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

const KEYS = [
  "airport",
  "book",
  "prices",
  "included",
  "rooms",
  "extras",
  "languages",
  "season",
] as const;

export function Faq() {
  const t = useTranslations("Faq");
  const locale = useLocale();

  // Valores usados dentro das respostas (ex.: preço do scooter).
  // As respostas que não usam {scooter}/{laundry} simplesmente ignoram.
  const values = {
    scooter: formatIdr(locale, STAY_FEES.scooterPerDay),
    laundry: formatIdr(locale, STAY_FEES.laundryPerKg),
  };

  const ctaUrl = whatsappUrl(
    `Hi! I have a question about a trip or a room. ` +
      `(Sent from the website, language: ${locale.toUpperCase()})`,
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-16 bg-sand px-4 py-20 sm:px-6 lg:scroll-mt-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Coluna da esquerda: título e botão. No desktop fica "grudada" ao rolar. */}
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em]">
              {t("eyebrow")}
            </p>
            <h2
              id="faq-heading"
              className="text-(length:--text-h2) font-extrabold"
            >
              {t("heading")}
            </h2>
            <p className="mt-8 text-lg font-semibold">{t("more")}</p>
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-orange px-7 py-3 text-center font-semibold text-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {t("cta")}
            </a>
          </div>
        </header>

        {/* <details> nativo: abre e fecha sem JavaScript, funciona com teclado
            e o texto fica no HTML para o Google ler. */}
        <div className="divide-y divide-deep/20 border-y border-deep/20 lg:col-span-8">
          {KEYS.map((key) => (
            <details key={key} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {t(`items.${key}.q`)}
                {/* Ícone "+" que vira "×" quando abre */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="size-5 shrink-0 motion-safe:transition-transform group-open:rotate-45"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-6 text-[1.02rem]">
                {t(`items.${key}.a`, values)}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
