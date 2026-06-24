import Image from "next/image";
import type { MealDetail } from "@/types/food";

type RecipeHeroProps = {
  meal: MealDetail;
};

export default function RecipeHero({ meal }: RecipeHeroProps) {
  return (
    <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-zinc-100 shadow-sm">
        <Image
          src={meal.strMealThumb}
          alt={meal.strMeal}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="space-y-5">
        <p className="text-sm font-bold uppercase text-red-500">
          {meal.strCategory}
        </p>
        <h1 className="text-4xl font-extrabold leading-tight text-zinc-950 md:text-5xl">
          {meal.strMeal}
        </h1>
        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-lg border border-black/10 bg-white p-4">
            <p className="font-semibold text-zinc-950">Category</p>
            <p className="mt-1 text-zinc-600">{meal.strCategory}</p>
          </div>
          <div className="rounded-lg border border-black/10 bg-white p-4">
            <p className="font-semibold text-zinc-950">Origin</p>
            <p className="mt-1 text-zinc-600">{meal.strArea || "Unknown"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
