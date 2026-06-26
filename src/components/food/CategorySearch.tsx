"use client";

import { useMemo, useState } from "react";
import type { MealCategory } from "@/types/food";
import CategoryGrid from "./CategoryGrid";

type CategorySearchProps = {
  categories: MealCategory[];
};

export default function CategorySearch({
  categories,
}: CategorySearchProps) {
  const [keyword, setKeyword] = useState("");

  const filteredCategories = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();

    if (!normalizedKeyword) {
      return categories;
    }

    return categories.filter((category) =>
      category.strCategory
        .toLowerCase()
        .includes(normalizedKeyword)
    );
  }, [categories, keyword]);

  return (
    <div className="space-y-6 sm:space-y-8">
      <label htmlFor="category-search" className="sr-only">
        Search Category
      </label>

      <input
        id="category-search"
        type="search"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="Search category, e.g. Beef, Chicken, Dessert"
        className="w-full min-w-0 rounded-lg border border-black/10 bg-white px-4 py-3 text-sm text-zinc-950 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-red-300 focus:ring-4 focus:ring-red-100 sm:px-5 sm:py-4 sm:text-base"
      />

      <CategoryGrid categories={filteredCategories} />
    </div>
  );
}
