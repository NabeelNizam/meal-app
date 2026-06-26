import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import IngredientsList from "@/components/food/IngredientsList";
import InstructionsSection from "@/components/food/InstructionsSection";
import RecipeHero from "@/components/food/RecipeHero";
import VideoTutorial from "@/components/food/VideoTutorial";
import { getMealById, getRecipeIngredients } from "@/services/food.service";

type RecipePageProps = {
  params: Promise<{
    category: string;
    id: string;
  }>;
};

export async function generateMetadata({
  params,
}: RecipePageProps): Promise<Metadata> {
  const { id } = await params;
  const meal = await getMealById(id);

  if (!meal) {
    return {
      title: "Recipe Not Found",
    };
  }

  return {
    title: `${meal.strMeal} Recipe`,
    description: `Cook ${meal.strMeal}, a ${meal.strCategory} meal from ${meal.strArea}.`,
  };
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { category: rawCategory, id } = await params;
  const category = decodeURIComponent(rawCategory);
  const meal = await getMealById(id);

  if (!meal) {
    notFound();
  }

  const ingredients = getRecipeIngredients(meal);

  return (
    <main className="min-h-screen bg-zinc-50 pt-28">
      <section className="mx-auto max-w-7xl space-y-8 px-6 py-10 md:px-10">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm text-zinc-500"
        >
          <Link href="/" className="hover:text-red-500">
            Home
          </Link>
          <span>/</span>
          <Link href="/food" className="hover:text-red-500">
            Foods
          </Link>
          <span>/</span>
          <Link
            href={`/food/${encodeURIComponent(category)}`}
            className="hover:text-red-500"
          >
            {category}
          </Link>
          <span>/</span>
          <span className="font-semibold text-zinc-950">{meal.strMeal}</span>
        </nav>

        <RecipeHero meal={meal} />
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-10">
          <IngredientsList ingredients={ingredients} />
          <VideoTutorial youtubeUrl={meal.strYoutube} />
        </div>
        <InstructionsSection instructions={meal.strInstructions} />
      </section>
    </main>
  );
}
