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
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
      {meals.map((meal) => (
        <Link
          key={meal.idMeal}
          href={`/food/${encodeURIComponent(ingredient)}/${meal.idMeal}`}
          className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#DDB892] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* Image */}
          <div className="relative h-52 overflow-hidden border-b border-[#DDB892]/40 bg-[#F8F4EE]">
            <Image
              src={meal.strMealThumb}
              alt={meal.strMeal}
              fill
              sizes="(min-width:1280px) 33vw, (min-width:768px) 50vw, 100vw"
              className="object-cover scale-100"
            />
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col p-6">
            <h2 className="font-serif text-3xl text-[#2F241F] line-clamp-2">
              {meal.strMeal}
            </h2>

            <p className="mt-4 line-clamp-2 text-base leading-7 text-[#5B4A42]">
              Explore this delicious recipe complete with ingredients,
              cooking instructions, and everything you need to recreate it
              at home.
            </p>

            <span className="mt-auto pt-6 text-lg font-semibold text-[#C86A3B] transition-colors duration-300 group-hover:text-[#A34F28]">
              View recipe →
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}