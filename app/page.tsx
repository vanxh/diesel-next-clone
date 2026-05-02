import Hero from "@/components/Hero";
import Carousel from "@/components/Carousel";
import CategoryTiles from "@/components/CategoryTiles";
import MostWanted from "@/components/MostWanted";
import SaleBanner from "@/components/SaleBanner";
import KidsBanner from "@/components/KidsBanner";
import Footer from "@/components/Footer";
import Overlays from "@/components/Overlays";

export default function Home() {
  return (
    <main>
      <Hero />
      <Carousel />
      <CategoryTiles />
      <SaleBanner />
      <KidsBanner />
      <MostWanted />
      <Footer />
      <Overlays />
    </main>
  );
}
