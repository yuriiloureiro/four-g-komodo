import { useLocale, useTranslations } from "next-intl";
import { BOOKING_STATS } from "@/data/stay";
import { whatsappUrl } from "@/lib/whatsapp";

export function Trust() {
  const t = useTranslations("Trust");
  const locale = useLocale();

  // 8.5 em inglês, 8,5 em português/alemão/francês etc.
  const decimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 });

  const items = [
    {
      value: decimal.format(BOOKING_STATS.score),
      label: t("booking", { count: BOOKING_STATS.reviews }),
    },
    {
      value: decimal.format(BOOKING_STATS.staff),
      label: t("staff"),
    },
    { value: "2 km", label: t("airport") },
    // Único item clicável: leva direto ao WhatsApp
    { value: "WhatsApp", label: t("direct"), href: whatsappUrl() },
  ];

  return (
    <section
      aria-label={t("label")}
      className="border-t border-paper/10 bg-deep px-4 py-12 text-paper sm:px-6 lg:px-8 lg:py-14"
    >
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-paper/15">
        {items.map((item) => {
          const content = (
            <>
              <span className="block font-display text-(length:--text-h2) leading-none text-orange">
                {item.value}
              </span>
              <span className="mt-3 block max-w-[22ch] text-sm text-paper/85">
                {item.label}
              </span>
            </>
          );

          return (
            <li key={item.label} className="lg:px-8 lg:first:pl-0">
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block min-h-11 transition-opacity hover:opacity-80"
                >
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
