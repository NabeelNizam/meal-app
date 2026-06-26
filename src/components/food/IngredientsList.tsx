import type { RecipeIngredient } from "@/types/food";

type IngredientsListProps = {
  ingredients: RecipeIngredient[];
};

export default function IngredientsList({
  ingredients,
}: IngredientsListProps) {
  return (
    <section>
      <div className="mb-8 flex items-center justify-between">
        <h2 className="font-serif text-4xl text-[#2F241F]">
          Ingredients
        </h2>

        <span className="rounded-full bg-[#F5E7D6] px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[#A17858]">
          {ingredients.length} Items
        </span>
      </div>

      <div className="space-y-3">
        {ingredients.map((item) => (
          <div
            key={`${item.measure}-${item.ingredient}`}
            className="flex items-center justify-between rounded-2xl border border-[#DDB892] bg-white px-5 py-4 transition-all duration-300 hover:border-[#C86A3B]"
          >
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-[#C86A3B]" />

              <span className="font-medium text-[#2F241F]">
                {item.ingredient}
              </span>
            </div>

            <span className="rounded-lg border border-[#DDB892] bg-[#FFF9F3] px-3 py-1 text-sm font-medium text-[#7A6255]">
              {item.measure}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}