import MealCard from "@/components/food/MealCard";
import type { CountryMeal } from "@/types/localCulinary";

type CountryMealGridProps = {
  meals: CountryMeal[];
};

export default function CountryMealGrid({ meals }: CountryMealGridProps) {
  if (!meals.length) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-zinc-950">
          No recipes available for this country.
        </h2>
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
      {meals.map((meal) => (
        <MealCard key={meal.idMeal} meal={meal} href={`/recipe/${meal.idMeal}`} />
      ))}
    </div>
  );
}
