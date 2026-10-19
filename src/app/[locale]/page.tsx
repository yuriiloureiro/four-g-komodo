import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Trips } from "@/components/sections/Trips";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Trips />
        {/* próximas seções entram aqui */}
      </main>
    </>
  );
}
