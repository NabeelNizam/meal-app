import type {
  MealCategory,
  MealDetail,
  MealSummary,
  RecipeIngredient,
} from "@/types/food";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

async function fetchMealDb<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch meal data");
  }

  return response.json() as Promise<T>;
}

export async function getFoodCategories(): Promise<MealCategory[]> {
  const data = await fetchMealDb<{ categories: MealCategory[] }>("/categories.php");

  return data.categories ?? [];
}

export async function getMealsByCategory(
  category: string
): Promise<MealSummary[]> {
  const encodedCategory = encodeURIComponent(category);

  const data = await fetchMealDb<{ meals: MealSummary[] | null }>(
    `/filter.php?c=${encodedCategory}`
  );

  if (!data.meals) {
    return [];
  }

  const meals = await Promise.all(
    data.meals.map(async (meal) => {
      const detail = await getMealById(meal.idMeal);

      return {
        ...meal,
        strCategory: detail?.strCategory,
        strArea: detail?.strArea,
      };
    })
  );

  return meals;
}

export async function getMealById(id: string): Promise<MealDetail | null> {
  const encodedId = encodeURIComponent(id);
  const data = await fetchMealDb<{ meals: MealDetail[] | null }>(
    `/lookup.php?i=${encodedId}`
  );

  return data.meals?.[0] ?? null;
}

export function getRecipeIngredients(meal: MealDetail): RecipeIngredient[] {
  return Array.from({ length: 20 }, (_, index) => {
    const itemNumber = index + 1;
    const ingredient = meal[`strIngredient${itemNumber}`]?.trim() ?? "";
    const measure = meal[`strMeasure${itemNumber}`]?.trim() ?? "";

    if (!ingredient) {
      return null;
    }

    return { ingredient, measure };
  }).filter((item): item is RecipeIngredient => item !== null);
}
