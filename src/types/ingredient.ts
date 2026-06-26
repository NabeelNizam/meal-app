import type { MealSummary } from "./food";

export type Ingredient = {
  idIngredient: string;
  strIngredient: string;
  strDescription: string | null;
  strType: string | null;
};

export type IngredientMeal = MealSummary;
