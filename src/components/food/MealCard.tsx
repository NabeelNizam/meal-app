import Image from "next/image";
import Link from "next/link";
import type { MealSummary } from "@/types/food";

type MealCardProps = {
  category: string;
  meal: MealSummary;
};

export default function MealCard({ category, meal }: MealCardProps) {
  return (
    <Link
      href={`/food/${encodeURIComponent(category)}/${meal.idMeal}`}
      className="group block overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl"
    >
      <div className="relative aspect-square bg-zinc-100">
        <Image
          src={meal.strMealThumb}
          alt={meal.strMeal}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h2 className="text-base font-bold leading-6 text-zinc-950">
          {meal.strMeal}
        </h2>
      </div>
    </Link>
  );
}
