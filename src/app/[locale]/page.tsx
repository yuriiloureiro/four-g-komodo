import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <Hero />

        {/* Marcador temporário: as próximas seções entram aqui */}
        <section id="trips" className="min-h-[70vh] bg-paper px-4 py-24">
          <p className="mx-auto max-w-7xl text-center">Trips (em breve)</p>
        </section>
      </main>
    </>
  );
}
