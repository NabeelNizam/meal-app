import type { MealCategory } from "@/types/food";
import CategoryCard from "./CategoryCard";

type CategoryGridProps = {
  categories: MealCategory[];
};

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:gap-8">
      {categories.map((category) => (
        <CategoryCard
          key={category.idCategory}
          category={category}
        />
      ))}
    </div>
  );
}
