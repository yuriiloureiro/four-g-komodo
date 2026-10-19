import type { TripKey } from "@/lib/whatsapp";

// Valores que aparecem dentro dos textos (marcadores {entrance} etc.).
// Taxas de parque mudam com frequência: altere SÓ aqui.
export const FEES = {
  entrance: 650_000, // Komodo 2D1N e 3D2N: ingressos, por pessoa
  entranceForeign: 500_000, // Full day: parque nacional, estrangeiros
  entranceLocal: 250_000, // Full day: parque nacional, moradores locais
  kutaPickup: 100_000, // Lombok → Flores: busca em Kuta Lombok
} as const;

// Chaves dos rótulos de preço (iguais a "tiers" em messages/trips/*.json)
export type TierKey =
  | "sharingCabin"
  | "privateCabin"
  | "sharingCabinPlain"
  | "privateCabinPlain"
  | "masterCabin"
  | "masterBalcony"
  | "shareDeck"
  | "sharedCabinMax4"
  | "sharedCabinAc"
  | "privateCabinMax2"
  | "privateCabinAc";

export type PriceGroup = {
  boat?: "standardBoat" | "semiPhinisi"; // só no 3D2N, que tem dois tipos de barco
  tiers: { tier: TierKey; idr: number }[];
};

export type Trip = {
  key: Exclude<TripKey, "stayOnly" | "unsure">; // igual a "items" nos textos
  image: string;
  durationDays: number;
  nights: number;
  fromIdr: number; // menor valor, mostrado como "a partir de"
  fromToConfirm?: boolean; // true = valor ainda a confirmar com o cliente
  priceGroups: PriceGroup[]; // vazio = sem tabela de preços
};

export const TRIPS: Trip[] = [
  {
    key: "komodo2d1n",
    image: "/images/trips/sunset-sail.webp",
    durationDays: 2,
    nights: 1,
    fromIdr: 3_000_000,
    priceGroups: [
      {
        tiers: [
          { tier: "sharingCabin", idr: 3_000_000 },
          { tier: "privateCabin", idr: 3_500_000 },
        ],
      },
    ],
  },
  {
    key: "komodo3d2n",
    image: "/images/destinations/padar-view.webp",
    durationDays: 3,
    nights: 2,
    fromIdr: 4_750_000,
    priceGroups: [
      {
        boat: "standardBoat",
        tiers: [
          { tier: "sharingCabin", idr: 4_750_000 },
          { tier: "privateCabin", idr: 5_500_000 },
        ],
      },
      {
        boat: "semiPhinisi",
        tiers: [
          { tier: "sharingCabinPlain", idr: 5_500_000 },
          { tier: "privateCabinPlain", idr: 6_500_000 },
          { tier: "masterCabin", idr: 7_000_000 },
          { tier: "masterBalcony", idr: 8_000_000 },
        ],
      },
    ],
  },
  {
    key: "fullDay",
    image: "/images/destinations/pink-beach.webp",
    durationDays: 1,
    nights: 0,
    fromIdr: 1_200_000,
    fromToConfirm: true, // cliente mandou 1.200.000 e 1.450.000 sem explicar
    priceGroups: [],
  },
  {
    key: "lombokFlores",
    image: "/images/destinations/kenawa-lombok.webp",
    durationDays: 4,
    nights: 3,
    fromIdr: 3_800_000,
    priceGroups: [
      {
        tiers: [
          { tier: "shareDeck", idr: 3_800_000 },
          { tier: "sharedCabinMax4", idr: 4_500_000 },
          { tier: "privateCabinMax2", idr: 4_800_000 },
        ],
      },
    ],
  },
  {
    key: "floresLombok",
    image: "/images/trips/coral-reef.webp",
    durationDays: 4,
    nights: 3,
    fromIdr: 3_800_000,
    priceGroups: [
      {
        tiers: [
          { tier: "shareDeck", idr: 3_800_000 },
          { tier: "sharedCabinAc", idr: 4_200_000 },
          { tier: "privateCabinAc", idr: 4_500_000 },
        ],
      },
    ],
  },
  {
    key: "waeRebo",
    image: "/images/destinations/wae-rebo.webp",
    durationDays: 2,
    nights: 1,
    fromIdr: 3_000_000,
    fromToConfirm: true, // cliente mandou 3.000.000 e 3.500.000 sem explicar
    priceGroups: [],
  },
];
