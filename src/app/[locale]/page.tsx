import { useTranslations } from "next-intl";
import { Header } from "@/components/layout/Header";

export default function HomePage() {
  const t = useTranslations("Home");

  return (
    <>
      <Header />
      <main
        id="main"
        className="flex min-h-[200vh] flex-1 flex-col items-center gap-8 bg-deep px-4 pt-40 text-center text-paper"
      >
        <h1 className="text-(length:--text-h1) font-display font-extrabold">
          Four<span className="text-orange">-G</span>
        </h1>
        <p className="max-w-prose text-(length:--text-h3)">
          {t("placeholder")}
        </p>
      </main>
    </>
  );
}
