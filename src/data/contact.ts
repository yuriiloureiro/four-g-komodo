// Dados de contato e localização. Se algo mudar (endereço, licença), altere só aqui.
export const CONTACT = {
  phoneDisplay: "+62 853-3825-2325",
  phoneE164: "+6285338252325", // formato internacional, usado nos dados estruturados
  addressLines: [
    "Jl. Wisata, Batu Cermin",
    "Kec. Komodo, Kab. Manggarai Barat",
    "NTT, Indonesia",
  ],
  // Perfil do Google Meu Negócio (avaliações, fotos e rotas)
  mapsUrl: "https://maps.app.goo.gl/hApp4f2YqUSZZQar9",
  coordinates: { lat: -8.4784744, lng: 119.9030464 },
  // Números de licença que aparecem no Booking
  licenses: ["1910230037025", "55130"],
} as const;
