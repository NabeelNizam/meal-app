import type { Metadata } from "next";
import IngredientGrid from "@/components/ingredients/IngredientGrid";
import IngredientHero from "@/components/ingredients/IngredientHero";
import { getIngredients } from "@/services/ingredient.service";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Ingredients",
  description: "Discover recipes based on your favorite ingredients.",
};

export default async function IngredientsPage() {
  const ingredients = await getIngredients();

  return (
    <main className="min-h-screen bg-zinc-50">
      
      <IngredientHero
        title="Explore Ingredients"
        subtitle="Discover recipes based on your favorite ingredients."
      />

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
        
        <div className="mb-8 flex flex-col gap-2">
          <p className="text-sm font-bold uppercase text-red-500">
            Ingredients
          </p>
          <h2 className="text-3xl font-bold text-zinc-950">
            Browse meals by ingredient
          </h2>
        </div>
        <IngredientGrid ingredients={ingredients} />
      </section>
    </main>
  );
}
