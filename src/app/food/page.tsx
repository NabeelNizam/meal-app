import type { Metadata } from "next";
import Image from "next/image";
import CategoryGrid from "@/components/food/CategoryGrid";
import { getFoodCategories } from "@/services/food.service";

export const metadata: Metadata = {
  title: "All Food Categories",
  description: "Browse all food categories from TheMealDB.",
};

export default async function FoodPage() {
  const categories = await getFoodCategories();

  return (
    <main className="min-h-screen">
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden text-center">
        <Image
          src="/img/bgfood.png"
          alt="Food Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/70" />

        <div className="relative z-10 max-w-4xl px-6">
          <h1 className="text-4xl font-extrabold text-white md:text-6xl">
            See all the foods
          </h1>

          <p className="mt-4 text-lg text-zinc-200 md:text-xl">
            Browse hundreds of delicious meals from various categories around
            the world.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <div className="mb-8 flex flex-col gap-2">
          <p className="text-sm font-bold uppercase tracking-wider text-red-500">
            Categories
          </p>

          <h2 className="text-3xl font-bold text-zinc-950">
            Explore meals by category
          </h2>

          <p className="max-w-2xl text-zinc-600">
            Discover recipes from different food categories. Click a category
            to explore meals and cooking instructions.
          </p>
        </div>
        <CategoryGrid categories={categories} />
      </section>
    </main>
  );
}