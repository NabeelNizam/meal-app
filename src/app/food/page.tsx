import type { Metadata } from "next";
import CategoryGrid from "@/components/food/CategoryGrid";
import { getFoodCategories } from "@/services/food.service";

export const metadata: Metadata = {
  title: "All Food Categories",
  description: "Browse all food categories from TheMealDB.",
};

export default async function FoodPage() {
  const categories = await getFoodCategories();

  return (
    <main className="min-h-screen bg-zinc-50">
      <section className="flex min-h-[360px] items-center justify-center bg-gradient-to-br from-red-50 via-white to-amber-50 px-6 pt-28 text-center">
        <h1 className="text-4xl font-extrabold tracking-normal text-zinc-950 md:text-6xl">
          See all the foods
        </h1>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <div className="mb-8 flex flex-col gap-2">
          <p className="text-sm font-bold uppercase text-red-500">
            Categories
          </p>
          <h2 className="text-3xl font-bold text-zinc-950">
            Explore meals by category
          </h2>
        </div>
        <CategoryGrid categories={categories} />
      </section>
    </main>
  );
}
