import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/lib/whatsapp";

// Página 404 traduzida. O Next já avisa os buscadores (noindex) nas páginas 404.
export default function NotFound() {
  const t = useTranslations("NotFound");
  const locale = useLocale();

  const waUrl = whatsappUrl(
    `Hi! I couldn't find a page on your website. ` +
      `(Sent from the website, language: ${locale.toUpperCase()})`,
  );

  return (
    <main
      id="main"
      className="flex min-h-svh flex-col items-center justify-center bg-deep px-4 py-16 text-center text-paper"
    >
      <Link href="/" aria-label="FOUR-G Home Stay & Komodo Tour">
        <Image
          src="/brand/logo-fourg-dark.svg"
          alt="FOUR-G Home Stay & Komodo Tour"
          width={184}
          height={74}
          className="h-auto w-44"
        />
      </Link>

      {/* O número é só decorativo; o título abaixo é o que leitores de tela anunciam */}
      <p
        aria-hidden="true"
        className="mt-12 font-display text-(length:--text-display) leading-none text-orange"
      >
        404
      </p>
      <h1 className="mt-6 text-(length:--text-h2) font-extrabold">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-md text-lg text-paper/85">{t("text")}</p>

      <div className="mt-10 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-orange px-7 font-semibold text-deep transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          {t("home")}
        </Link>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-paper/60 px-7 font-semibold text-paper transition-colors hover:bg-paper hover:text-deep"
        >
          {t("whatsapp")}
        </a>
      </div>
    </main>
  );
}
