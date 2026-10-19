import Image from "next/image";
import { useTranslations } from "next-intl";
import { HeroVideo } from "./HeroVideo";
import { TripPlanner } from "./TripPlanner";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-deep text-paper">
      {/* Foto base: também é o que aparece no celular */}
      <Image
        src="/images/hero/hero-home.webp"
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-30 object-cover object-[60%_50%]"
      />

      {/* Vídeo em loop só no desktop (por cima da foto) */}
      <HeroVideo />

      {/* Degradê para garantir contraste do cabeçalho e do texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-deep/70 via-deep/35 to-deep/90"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-6 pt-28 sm:px-6 lg:gap-10 lg:px-8 lg:pb-12">
        <div className="max-w-4xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-sand">
            {t("eyebrow")}
          </p>
          <h1 className="text-(length:--text-display) font-extrabold text-paper">
            {t("title")}
          </h1>
          {/* Subtítulo e botão só a partir de 640px: no celular o planejador sobe na tela */}
          <p className="mt-4 hidden max-w-2xl text-lg text-paper/90 sm:block">
            {t("subtitle")}
          </p>
          <a
            href="#trips"
            className="mt-6 hidden min-h-12 items-center rounded-full border border-paper/60 px-6 font-semibold text-paper transition-colors hover:bg-paper hover:text-deep sm:inline-flex"
          >
            {t("cta")}
          </a>
        </div>

        <TripPlanner />
      </div>
    </section>
  );
}
