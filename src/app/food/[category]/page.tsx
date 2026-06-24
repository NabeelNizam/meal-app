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
    description: `Browse ${category} meals from TheMealDB.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: rawCategory } = await params;
  const category = decodeURIComponent(rawCategory);
  const meals = await getMealsByCategory(category);

  if (meals.length === 0) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-zinc-50 pt-28">
      <section className="bg-white px-6 py-10 md:px-10 md:py-14">
        <div className="mx-auto max-w-7xl space-y-6">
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
            <span className="font-semibold text-zinc-950">{category}</span>
          </nav>

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-red-500">
                Category
              </p>
              <h1 className="mt-2 text-4xl font-extrabold text-zinc-950 md:text-5xl">
                {category} Meals
              </h1>
            </div>
            <Link
              href="/food"
              className="inline-flex w-fit items-center justify-center rounded-lg border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:border-red-200 hover:text-red-500"
            >
              Back to all foods
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <MealGrid category={category} meals={meals} />
      </section>
    </main>
  );
}
