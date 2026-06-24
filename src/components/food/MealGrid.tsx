import type { MealSummary } from "@/types/food";
import MealCard from "./MealCard";

type MealGridProps = {
  category: string;
  meals: MealSummary[];
};

export default function MealGrid({ category, meals }: MealGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {meals.map((meal) => (
        <MealCard key={meal.idMeal} category={category} meal={meal} />
      ))}
    </div>
  );
}
