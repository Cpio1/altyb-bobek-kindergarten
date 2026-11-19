import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Groups } from "@/components/Groups";
import { Nutrition } from "@/components/Nutrition";
import { ExtraClasses } from "@/components/ExtraClasses";
import { Gallery } from "@/components/Gallery";
import { Documents } from "@/components/Documents";
import { Contacts } from "@/components/Contacts";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Groups />
        <Nutrition />
        <ExtraClasses />
        <Gallery />
        <Documents />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
