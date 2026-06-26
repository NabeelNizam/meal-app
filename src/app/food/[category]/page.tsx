import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MealGrid from "@/components/food/MealGrid";
import { getMealsByCategory } from "@/services/food.service";

type CategoryPageProps = {
  params: Promise<{
    category: string;
  }>;
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: rawCategory } = await params;
  const category = decodeURIComponent(rawCategory);

  return {
    title: `${category} Meals`,
    description: `Browse ${category} recipes from around the world.`,
  };
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { category: rawCategory } = await params;
  const category = decodeURIComponent(rawCategory);

  const meals = await getMealsByCategory(category);

  if (meals.length === 0) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-32">
      <section className="mx-auto max-w-7xl px-8">

        <nav className="flex items-center gap-3 text-sm text-[#5B4A42]">
          <Link href="/" className="hover:text-[#C86A3B]">
            Home
          </Link>

          <span>/</span>

          <Link href="/food" className="hover:text-[#C86A3B]">
            Foods
          </Link>

          <span>/</span>

          <span className="font-semibold text-[#2F241F]">
            {category}
          </span>
        </nav>

        <div className="mt-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">

          <div className="max-w-2xl">

            <h1 className="font-serif text-6xl text-[#2F241F] md:text-7xl">
              {category} Meals
            </h1>

            <p className="mt-6 max-w-xl text-xl leading-10 text-[#5B4A42]">
              Browse every recipe in the <strong>{category}</strong> category,
              from comforting classics to modern favorites that you can cook at
              home.
            </p>

          </div>

        </div>

        <div className="mt-12 h-px bg-[#DDB892]/50" />

        <div className="flex items-center justify-between py-7">

          <Link
            href="/food"
            className="font-semibold text-[#5B4A42] transition hover:text-[#C86A3B]"
          >
            ← Back to all categories
          </Link>
        </div>

        <div className="h-px bg-[#DDB892]/50" />

      </section>

      <section className="mx-auto max-w-7xl px-8 py-12">
        <MealGrid
          category={category}
          meals={meals}
        />
      </section>
    </main>
  );
}