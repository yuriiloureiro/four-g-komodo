// Número do WhatsApp da FOUR-G (formato internacional, só dígitos)
export const WHATSAPP_NUMBER = "6285338252325";

// Gera o link do WhatsApp; com `message`, abre a conversa com o texto já preenchido
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
