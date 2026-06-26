import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import IngredientHero from "@/components/ingredients/IngredientHero";
import IngredientRecipeGrid from "@/components/ingredients/IngredientRecipeGrid";
import { getMealsByIngredient } from "@/services/ingredient.service";

type IngredientPageProps = {
  params: Promise<{
    ingredient: string;
  }>;
};

export async function generateMetadata({
  params,
}: IngredientPageProps): Promise<Metadata> {
  const { ingredient: rawIngredient } = await params;
  const ingredient = decodeURIComponent(rawIngredient);

  return {
    title: `Recipes with ${ingredient}`,
    description: `Browse recipes that use ${ingredient} from TheMealDB.`,
  };
}

export default async function IngredientPage({ params }: IngredientPageProps) {
  const { ingredient: rawIngredient } = await params;
  const ingredient = decodeURIComponent(rawIngredient);
  const meals = await getMealsByIngredient(ingredient);

  if (meals.length === 0) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-zinc-50 pt-28">
      <IngredientHero
        title={`Recipes with ${ingredient}`}
        ingredient={ingredient}
      />

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-bold uppercase text-red-500">
              Recipes
            </p>
            <h2 className="text-3xl font-bold text-zinc-950">
              Meals that use {ingredient}
            </h2>
          </div>
          <Link
            href="/ingredients"
            className="inline-flex w-fit items-center justify-center rounded-lg border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:border-red-200 hover:text-red-500"
          >
            Back to ingredients
          </Link>
        </div>
        <IngredientRecipeGrid ingredient={ingredient} meals={meals} />
      </section>
    </main>
  );
}
