import type { Ingredient, IngredientMeal } from "@/types/ingredient";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

async function fetchMealDb<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch ingredient data");
  }

  return response.json() as Promise<T>;
}

export async function getIngredients(): Promise<Ingredient[]> {
  const data = await fetchMealDb<{ meals: Ingredient[] | null }>(
    "/list.php?i=list"
  );

  return data.meals ?? [];
}

export async function getMealsByIngredient(
  ingredient: string
): Promise<IngredientMeal[]> {
  const encodedIngredient = encodeURIComponent(ingredient);
  const data = await fetchMealDb<{ meals: IngredientMeal[] | null }>(
    `/filter.php?i=${encodedIngredient}`
  );

  return data.meals ?? [];
}

export function getIngredientImageUrl(ingredient: string) {
  return `https://www.themealdb.com/images/ingredients/${encodeURIComponent(
    ingredient
  )}.png`;
}
