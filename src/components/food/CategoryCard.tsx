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
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#DDB892] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-52 overflow-hidden border-b border-[#DDB892]/40 bg-[#F8F4EE]">
        <Image
          src={category.strCategoryThumb}
          alt={category.strCategory}
          fill
          sizes="(min-width:1280px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover scale-65"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-serif text-3xl text-[#2F241F]">
          {category.strCategory}
        </h2>

        <p className="mt-4 line-clamp-2 text-base leading-7 text-[#5B4A42]">
          {category.strCategoryDescription}
        </p>

        <span className="mt-auto pt-6 text-lg font-semibold text-[#C86A3B] transition-colors duration-300 group-hover:text-[#A34F28]">
          Browse Food →
        </span>
      </div>
    </Link>
  );
}