// Dados fixos da hospedagem. Os textos de cada idioma ficam em messages/*.json (namespace "Stay").
// Fonte: ficha dos quartos no Booking.com, enviada pelo cliente. Se algo mudar, altere só aqui.

export const STAY_FEES = {
  scooterPerDay: 100_000, // IDR por dia
  laundryPerKg: 15_000, // IDR por kg
} as const;

// Nota exibida abaixo dos quartos (Booking.com, "camas confortáveis").
export const BEDS_RATING = { score: 9.1, count: 70 } as const;

export type RoomKey = "double" | "deluxe" | "superior";

export type FeatureKey =
  | "ac"
  | "wifi"
  | "terrace"
  | "balcony"
  | "seating"
  | "desk"
  | "bathtub";

export type Room = {
  key: RoomKey;
  size: number; // m²
  privateBath: boolean;
  features: FeatureKey[];
  featured?: boolean; // ganha destaque visual no desktop
};

export const ROOMS: Room[] = [
  {
    key: "double",
    size: 16,
    privateBath: false,
    features: ["ac", "wifi", "terrace", "desk"],
  },
  {
    key: "deluxe",
    size: 22,
    privateBath: true,
    features: [
      "ac",
      "wifi",
      "balcony",
      "terrace",
      "seating",
      "desk",
      "bathtub",
    ],
  },
  {
    key: "superior",
    size: 26,
    privateBath: true,
    features: ["ac", "wifi", "balcony", "seating", "desk", "bathtub"],
    featured: true,
  },
];

// Números exibidos na faixa de confiança (Booking.com).
// Confirme no Booking antes de publicar e atualize aqui se mudarem.
export const BOOKING_STATS = {
  score: 8.5, // nota geral
  reviews: 187, // número de avaliações
  staff: 9.5, // nota da equipe
} as const;
