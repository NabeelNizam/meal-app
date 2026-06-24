import Image from "next/image";
import Link from "next/link";
import type { MealCategory } from "@/types/food";

type CategoryCardProps = {
  category: MealCategory;
};

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/food/${encodeURIComponent(category.strCategory)}`}
      className="group block overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] bg-red-50">
        <Image
          src={category.strCategoryThumb}
          alt={category.strCategory}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
          className="object-contain p-6 transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-5">
        <h2 className="text-xl font-bold text-zinc-950">
          {category.strCategory}
        </h2>
        <p className="line-clamp-3 text-sm leading-6 text-zinc-600">
          {category.strCategoryDescription}
        </p>
      </div>
    </Link>
  );
}
