// Lugares exibidos na seção "Destinos". Os textos ficam em messages/*.json (namespace "Destinations").
// Para adicionar um lugar: coloque a foto em public/images/places/, adicione uma linha aqui
// e o bloco de texto (name, tag, text, alt) nos 6 arquivos de idioma.

export type DestinationKey = "padar" | "pinkBeach" | "kenawa" | "waeRebo";

export type Destination = {
  key: DestinationKey;
  image: string;
  wide: boolean; // no desktop: card largo (7 colunas) ou estreito (5 colunas)
};

export const DESTINATIONS: Destination[] = [
  { key: "padar", image: "/images/places/padar.webp", wide: true },
  {
    key: "pinkBeach",
    image: "/images/places/pink-beach.webp",
    wide: false,
  },
  {
    key: "kenawa",
    image: "/images/places/kenawa.webp",
    wide: false,
  },
  { key: "waeRebo", image: "/images/places/wae-rebo.webp", wide: true },
];
