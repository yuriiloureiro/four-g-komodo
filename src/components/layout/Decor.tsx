import Image from "next/image";

type DecorProps = {
  name: "dragon" | "phinisi";
  className?: string; // posição e tamanho: quem usa define
};

// Desenho decorativo (esboço a traço). Fica ATRÁS do conteúdo (-z-10), então a
// seção que o usa precisa de "relative isolate overflow-clip".
// alt vazio + aria-hidden: é enfeite, leitores de tela ignoram.
export function Decor({ name, className = "" }: DecorProps) {
  return (
    <Image
      src={`/images/decor/sketch-${name}.webp`}
      alt=""
      aria-hidden="true"
      width={1376}
      height={768}
      sizes="(min-width: 1024px) 576px, 288px"
      className={`decor pointer-events-none absolute -z-10 h-auto select-none opacity-20 mix-blend-multiply ${className}`}
    />
  );
}
