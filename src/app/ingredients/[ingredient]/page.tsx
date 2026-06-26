import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    title: `${ingredient} Recipes`,
    description: `Browse delicious recipes made with ${ingredient}.`,
  };
}

export default async function IngredientPage({
  params,
}: IngredientPageProps) {
  const { ingredient: rawIngredient } = await params;
  const ingredient = decodeURIComponent(rawIngredient);

  const meals = await getMealsByIngredient(ingredient);

  if (meals.length === 0) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-32">
      <section className="mx-auto max-w-7xl px-8">

        <nav className="flex items-center gap-3 text-sm text-[#5B4A42]">
          <Link
            href="/"
            className="hover:text-[#C86A3B]"
          >
            Home
          </Link>

          <span>/</span>

          <Link
            href="/ingredients"
            className="hover:text-[#C86A3B]"
          >
            Ingredients
          </Link>

          <span>/</span>

          <span className="font-semibold text-[#2F241F]">
            {ingredient}
          </span>
        </nav>

        <div className="mt-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">

          <div className="max-w-2xl">

            <h1 className="font-serif text-6xl text-[#2F241F] md:text-7xl">
              {ingredient} Recipes
            </h1>

            <p className="mt-6 max-w-xl text-xl leading-10 text-[#5B4A42]">
              Explore delicious recipes made with{" "}
              <strong>{ingredient}</strong>. From comforting classics to
              creative new dishes, discover inspiring meals you can easily
              prepare at home.
            </p>

          </div>

        </div>

        <div className="mt-12 h-px bg-[#DDB892]/50" />

        <div className="flex items-center justify-between py-7">

          <Link
            href="/ingredients"
            className="font-semibold text-[#5B4A42] transition hover:text-[#C86A3B]"
          >
            ← Back to all ingredients
          </Link>

        </div>

        <div className="h-px bg-[#DDB892]/50" />

      </section>

      <section className="mx-auto max-w-7xl px-8 py-12">
        <IngredientRecipeGrid
          ingredient={ingredient}
          meals={meals}
        />
      </section>
    </main>
  );
}