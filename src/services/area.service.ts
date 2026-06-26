import { MealArea } from "@/types/food";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

async function fetchMealDb<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  return response.json() as Promise<T>;
}

import { MealSummary } from "@/types/food";

export async function getMealsByArea(area: string): Promise<MealSummary[]> {
  const data = await fetchMealDb<{
    meals: MealSummary[];
  }>(`/filter.php?a=${area}`);

  return data.meals ?? [];
}