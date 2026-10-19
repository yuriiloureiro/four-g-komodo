import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function HomePage() {
  const t = useTranslations("Home");

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 bg-paper px-4 py-16 text-center">
      <h1 className="text-(length:--text-h1) font-display font-extrabold text-deep">
        Four<span className="text-teal">-G</span>
      </h1>

      <p className="max-w-prose text-(length:--text-h3) text-deep">
        {t("placeholder")}
      </p>

      {/* Teste de troca de idioma */}
      <nav
        aria-label="Language"
        className="flex flex-wrap justify-center gap-3"
      >
        {routing.locales.map((locale) => (
          <Link
            key={locale}
            href="/"
            locale={locale}
            className="rounded-full bg-orange px-5 py-3 text-sm font-semibold uppercase tracking-wide text-deep"
          >
            {locale}
          </Link>
        ))}
      </nav>
    </main>
  );
}
