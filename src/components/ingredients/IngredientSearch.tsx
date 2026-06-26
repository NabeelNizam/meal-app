"use client";

import { useMemo, useState } from "react";
import type { Ingredient } from "@/types/ingredient";
import IngredientGrid from "./IngredientGrid";

type IngredientSearchProps = {
  ingredients: Ingredient[];
};

export default function IngredientSearch({
  ingredients,
}: IngredientSearchProps) {
  const [keyword, setKeyword] = useState("");

  const filteredIngredients = useMemo(() => {
    const value = keyword.trim().toLowerCase();

    if (!value) return ingredients;

    return ingredients.filter((ingredient) =>
      ingredient.strIngredient.toLowerCase().includes(value)
    );
  }, [ingredients, keyword]);

  return (
    <div className="space-y-8">
      <input
        type="search"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search ingredients, e.g. Chicken, Garlic, Tomato..."
        className="w-full rounded-xl border border-[#DDB892] bg-white px-5 py-4 shadow-sm outline-none transition focus:border-[#C86A3B] focus:ring-4 focus:ring-[#DDB892]/30"
      />

      <IngredientGrid ingredients={filteredIngredients} />
    </div>
  );
}