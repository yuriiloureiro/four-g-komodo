import { useLocale, useTranslations } from "next-intl";
import { CONTACT } from "@/data/contact";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Dados estruturados (schema.org) em JSON-LD. Fica no HTML da página, invisível
// para o visitante, e o Google lê para entender o negócio.
export function JsonLd() {
  const t = useTranslations("Metadata");
  const locale = useLocale();
  const pageUrl = `${SITE_URL}/${locale}`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: pageUrl,
        inLanguage: locale,
      },
      {
        // Um negócio só, com dois tipos: hospedagem e agência de passeios
        "@type": ["LodgingBusiness", "TravelAgency"],
        "@id": `${SITE_URL}/#business`,
        name: SITE_NAME,
        url: pageUrl,
        description: t("description"),
        image: `${SITE_URL}/images/hero/hero-home.webp`,
        telephone: CONTACT.phoneE164,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Wisata, Batu Cermin, Kec. Komodo",
          addressLocality: "Labuan Bajo",
          addressRegion: "Nusa Tenggara Timur",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: CONTACT.coordinates.lat,
          longitude: CONTACT.coordinates.lng,
        },
        // Perfil no Google Maps
        sameAs: [CONTACT.mapsUrl],
        // Idiomas em que a equipe atende
        knowsLanguage: ["en", "id"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "reservations",
          telephone: CONTACT.phoneE164,
          availableLanguage: ["English", "Indonesian"],
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // O "<" é escapado para o texto nunca conseguir fechar a tag <script> (proteção contra XSS).
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
