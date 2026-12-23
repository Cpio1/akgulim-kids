import { LanguageProvider } from "@/components/LanguageProvider";
import { RevealObserver } from "@/components/RevealObserver";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Groups } from "@/components/sections/Groups";
import { Nutrition } from "@/components/sections/Nutrition";
import { Clubs } from "@/components/sections/Clubs";
import { ParentsSection } from "@/components/sections/ParentsSection";
import { Gallery } from "@/components/sections/Gallery";
import { Documents } from "@/components/sections/Documents";
import { Contacts } from "@/components/sections/Contacts";
import { getGalleryPhotos } from "@/lib/gallery";

export default function Home() {
  // Фото из public/images/gallery считываются во время сборки
  const photos = getGalleryPhotos();

  return (
    <LanguageProvider>
      <Header />
      <main id="main" style={{ paddingTop: "var(--header-h)" }}>
        <Hero />
        <About />
        <Groups />
        <Nutrition />
        <Clubs />
        <ParentsSection />
        <Gallery photos={photos} />
        <Documents />
        <Contacts />
      </main>
      <Footer />
      <RevealObserver />
    </LanguageProvider>
  );
}
