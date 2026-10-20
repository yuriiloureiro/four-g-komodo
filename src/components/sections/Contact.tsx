import { useLocale, useTranslations } from "next-intl";
import { CONTACT } from "@/data/contact";
import { whatsappUrl } from "@/lib/whatsapp";

export function Contact() {
  const t = useTranslations("Contact");
  const locale = useLocale();

  const ctaUrl = whatsappUrl(
    `Hi! I'd like to get in touch. ` +
      `(Sent from the website, language: ${locale.toUpperCase()})`,
  );

  const { lat, lng } = CONTACT.coordinates;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 bg-paper px-4 py-20 sm:px-6 lg:scroll-mt-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em]">
            {t("eyebrow")}
          </p>
          <h2
            id="contact-heading"
            className="text-(length:--text-h2) font-extrabold"
          >
            {t("heading")}
          </h2>
          <p className="mt-5 max-w-xl text-lg">{t("intro")}</p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-sm font-semibold uppercase tracking-[0.18em]">
                {t("address")}
              </dt>
              <dd className="mt-2">
                <address className="not-italic">
                  {CONTACT.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold uppercase tracking-[0.18em]">
                {t("whatsapp")}
              </dt>
              <dd className="mt-2">
                <a
                  href={ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-orange decoration-2 underline-offset-4"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>

          <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-11 items-center justify-center rounded-full bg-orange px-7 py-3 text-center font-semibold text-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {t("cta")}
          </a>
        </div>

        {/* Cartão de localização (sem iframe: mais leve e seguro). Os círculos
            lembram o radar de um mapa. O botão abre o perfil no Google Maps. */}
        <div className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl bg-deep p-8 text-paper sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full border border-paper/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 size-56 rounded-full border border-paper/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-6 size-32 rounded-full border border-paper/15"
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative size-12 text-orange"
          >
            <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>

          <div className="relative mt-12">
            <p className="text-sm text-paper/80">{t("airport")}</p>
            <p className="mt-2 font-display text-(length:--text-h3)">
              {lat.toFixed(4)}, {lng.toFixed(4)}
            </p>
            <p className="mt-2 max-w-sm text-sm text-paper/80">
              {t("mapHint")}
            </p>
            <a
              href={CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-orange px-7 py-3 text-center font-semibold text-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {t("mapTitle")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
