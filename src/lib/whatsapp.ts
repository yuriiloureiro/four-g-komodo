import type { RoomKey } from "@/data/stay";

// Número do WhatsApp da FOUR-G (formato internacional, só dígitos)
export const WHATSAPP_NUMBER = "6285338252325";

// Gera o link do WhatsApp; com `message`, abre a conversa com o texto já preenchido
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Rótulos em inglês (idioma da equipe), na mesma ordem do select do planejador.
// As chaves precisam ser iguais às de "Hero.planner.options" nos arquivos messages/*.json
export const TRIP_LABELS_EN = {
  komodo2d1n: "Komodo 2 days / 1 night (boat)",
  komodo3d2n: "Komodo 3 days / 2 nights (boat)",
  fullDay: "Full-day speedboat",
  lombokFlores: "Lombok to Flores (4 days)",
  floresLombok: "Flores to Lombok (4 days)",
  waeRebo: "Wae Rebo village (2 days)",
  stayOnly: "Home stay only",
  unsure: "Not sure yet, please help me choose",
} as const;

export type TripKey = keyof typeof TRIP_LABELS_EN;
export const TRIP_KEYS = Object.keys(TRIP_LABELS_EN) as TripKey[];

type TripPlan = {
  trip: string;
  guests: number;
  date: string; // formato AAAA-MM-DD ou vazio (datas flexíveis)
  locale: string; // idioma do site em que o visitante estava
};

// Monta o link do WhatsApp com o pedido do visitante, sempre em inglês.
// Os valores são validados: nada digitado livremente entra no texto.
export function tripPlanUrl({ trip, guests, date, locale }: TripPlan): string {
  const tripLabel = TRIP_KEYS.includes(trip as TripKey)
    ? TRIP_LABELS_EN[trip as TripKey]
    : TRIP_LABELS_EN.unsure;

  const safeGuests = Number.isFinite(guests)
    ? Math.min(20, Math.max(1, Math.round(guests)))
    : 1;

  const safeDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "flexible";

  const message = [
    "Hello FOUR-G team! I'd like to plan a trip.",
    `Trip: ${tripLabel}`,
    `Travelers: ${safeGuests}`,
    `Approximate date: ${safeDate}`,
    `(Sent from the website, language: ${locale.toUpperCase()})`,
  ].join("\n");

  return whatsappUrl(message);
}
// Link do botão de cada passeio: mensagem curta em inglês citando o passeio
export function tripInquiryUrl(trip: TripKey, locale: string): string {
  const message = [
    "Hello FOUR-G team! I'd like to know more about this trip:",
    `Trip: ${TRIP_LABELS_EN[trip]}`,
    `(Sent from the website, language: ${locale.toUpperCase()})`,
  ].join("\n");

  return whatsappUrl(message);
}

// Nomes dos quartos em inglês: a equipe atende em inglês e indonésio,
// então a mensagem para o WhatsApp é sempre em inglês.
export const ROOM_LABELS_EN: Record<RoomKey, string> = {
  double: "Double Room (16 m², shared bathroom)",
  deluxe: "Deluxe Room (22 m², private bathroom)",
  superior: "Superior Double Room (26 m², private bathroom)",
};

// Link do WhatsApp com a mensagem já preenchida para o quarto escolhido.
export function roomInquiryUrl(room: RoomKey, locale: string): string {
  return whatsappUrl(
    `Hi! I'd like to ask about the ${ROOM_LABELS_EN[room]}. ` +
      `Could you tell me the price and availability? ` +
      `(Sent from the website, language: ${locale.toUpperCase()})`,
  );
}
