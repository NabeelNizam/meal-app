import type { MealCategory } from "@/types/food";
import CategoryCard from "./CategoryCard";

type CategoryGridProps = {
  categories: MealCategory[];
};

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
      {categories.map((category) => (
        <CategoryCard
          key={category.idCategory}
          category={category}
        />
      ))}
    </div>
  );
}