import type { Ingredient } from "@/types/ingredient";
import IngredientCard from "./IngredientCard";

type IngredientGridProps = {
  ingredients: Ingredient[];
};

export default function IngredientGrid({
  ingredients,
}: IngredientGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:gap-8">
      {ingredients.map((ingredient) => (
        <IngredientCard
          key={ingredient.idIngredient}
          ingredient={ingredient}
        />
      ))}
    </div>
  );
}
