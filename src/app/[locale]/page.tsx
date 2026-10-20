import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Trips } from "@/components/sections/Trips";
import { Stay } from "@/components/sections/Stay";
import { Trust } from "@/components/sections/Trust";
import { Destinations } from "@/components/sections/Destinations";
import { HowToBook } from "@/components/sections/HowToBook";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { RevealOnScroll } from "@/components/layout/RevealOnScroll";
import { Route } from "@/components/sections/Route";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Trust />
        <Trips />
        <Stay />
        <Destinations />
        <Route />
        <HowToBook />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <RevealOnScroll />
    </>
  );
}
