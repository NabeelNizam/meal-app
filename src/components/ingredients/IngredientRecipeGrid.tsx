import Image from "next/image";
import Link from "next/link";
import type { IngredientMeal } from "@/types/ingredient";

type IngredientRecipeGridProps = {
  ingredient: string;
  meals: IngredientMeal[];
};

export default function IngredientRecipeGrid({
  ingredient,
  meals,
}: IngredientRecipeGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {meals.map((meal) => (
        <Link
          key={meal.idMeal}
          href={`/food/${encodeURIComponent(ingredient)}/${meal.idMeal}`}
          className="group block overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl"
        >
          <div className="relative aspect-square bg-zinc-100">
            <Image
              src={meal.strMealThumb}
              alt={meal.strMeal}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
          <div className="p-4">
            <h2 className="text-base font-bold leading-6 text-zinc-950">
              {meal.strMeal}
            </h2>
          </div>
        </Link>
      ))}
    </div>
  );
}
