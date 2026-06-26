import type { Ingredient } from "@/types/ingredient";
import IngredientCard from "./IngredientCard";

type IngredientGridProps = {
  ingredients: Ingredient[];
};

export default function IngredientGrid({ ingredients }: IngredientGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {ingredients.map((ingredient) => (
        <IngredientCard
          key={ingredient.idIngredient}
          ingredient={ingredient}
        />
      ))}
    </div>
  );
}
