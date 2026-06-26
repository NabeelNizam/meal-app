import HeroSection from "./sections/HeroSection";
import FoodSection from "./sections/FoodSection"
import IngredientsSection from "./sections/IngredientsSection";

export default function Home() {
  return (
    <main className="pt-24 px-4 sm:px-6 lg:px-12">
      <HeroSection />
      <FoodSection />
      <IngredientsSection />
    </main>
  );
}
