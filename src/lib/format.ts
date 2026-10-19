// Formata em rupias no padrão do idioma (ex.: "Rp 3.000.000" em id, "IDR 3,000,000" em en)
export function formatIdr(locale: string, amount: number): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Troca marcadores como {entrance} pelo valor; se não houver valor, deixa como está
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(
    /\{(\w+)\}/g,
    (match, key: string) => values[key] ?? match,
  );
}
