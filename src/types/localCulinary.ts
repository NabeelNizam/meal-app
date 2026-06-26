import type { MealSummary } from "./food";

export type Country = {
  name: string;
  hasMeals: boolean;
  mealCount: number;
};

export type CountryMeal = MealSummary;
