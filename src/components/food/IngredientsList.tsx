import type { RecipeIngredient } from "@/types/food";

type IngredientsListProps = {
  ingredients: RecipeIngredient[];
};

export default function IngredientsList({ ingredients }: IngredientsListProps) {
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-bold text-zinc-950">Ingredients</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {ingredients.map((item) => (
          <li
            key={`${item.measure}-${item.ingredient}`}
            className="rounded-lg border border-black/10 bg-white p-4 text-sm leading-6 text-zinc-700"
          >
            <span className="font-semibold text-zinc-950">
              {item.measure}
            </span>{" "}
            {item.ingredient}
          </li>
        ))}
      </ul>
    </section>
  );
}
