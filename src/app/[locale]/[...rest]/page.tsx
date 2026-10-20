import { notFound } from "next/navigation";

// Qualquer endereço que não existe dentro de um idioma (ex.: /pt/abc) cai aqui
// e mostra a página 404 traduzida (not-found.tsx).
export default function CatchAllPage() {
  notFound();
}
