import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { CONTACT } from "@/data/contact";
import { whatsappUrl } from "@/lib/whatsapp";

// Mesmas âncoras e textos do menu do cabeçalho (Header.nav.*)
const NAV = ["trips", "stay", "destinations", "faq", "contact"] as const;

export function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Header.nav");
  const locale = useLocale();

  const waUrl = whatsappUrl(
    `Hi! I'd like to get in touch. ` +
      `(Sent from the website, language: ${locale.toUpperCase()})`,
  );

  // pt abre a versão em português do estúdio; os demais idiomas abrem a página inicial.
  // Confira no navegador se a página inicial do studiosaimiri.com serve bem para quem vem de fora.
  const studioUrl =
    locale === "pt"
      ? "https://studiosaimiri.com/pt"
      : "https://studiosaimiri.com";

  return (
    <footer className="bg-deep px-4 pb-10 pt-16 text-paper sm:px-6 lg:px-8 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            {/* Logo completo para fundo escuro (SVG, não precisa otimizar) */}
            <Image
              src="/brand/logo-fourg-dark.svg"
              alt="FOUR-G Home Stay & Komodo Tour"
              width={184}
              height={74}
              className="h-auto w-44"
            />
            <p className="mt-6 max-w-sm text-paper/80">{t("tagline")}</p>
          </div>

          <nav aria-label={t("nav")} className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-orange">
              {t("nav")}
            </h2>
            <ul className="mt-4 space-y-1">
              {NAV.map((key) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className="inline-flex min-h-11 items-center text-paper/90 hover:text-orange"
                  >
                    {tNav(key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-orange">
              {t("contactTitle")}
            </h2>
            <address className="mt-4 text-paper/90 not-italic">
              {CONTACT.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center text-paper underline decoration-orange decoration-2 underline-offset-4"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-14 space-y-2 border-t border-paper/15 pt-8 text-sm text-paper/70">
          <p>
            {t("license")} {CONTACT.licenses.join(" · ")}
          </p>
          <p>{t("illustrative")}</p>
          {/* Ano fixo de propósito: new Date() num componente de servidor
              pode causar erro com Cache Components ligado. */}
          <p>© 2026 FOUR-G Home Stay &amp; Komodo Tour. {t("rights")}</p>
          <p>
            {t("credit")}{" "}
            <a
              href={studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 text-paper underline decoration-orange decoration-2 underline-offset-4 hover:text-orange"
            >
              Studio Saimiri
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
