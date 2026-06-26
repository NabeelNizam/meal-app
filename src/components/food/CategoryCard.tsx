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
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[28px] border border-[#DDB892] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-44 overflow-hidden border-b border-[#DDB892]/40 bg-[#F8F4EE] sm:h-52">
        <Image
          src={category.strCategoryThumb}
          alt={category.strCategory}
          fill
          sizes="(min-width:1280px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover scale-65"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="break-words font-serif text-2xl text-[#2F241F] lg:text-3xl">
          {category.strCategory}
        </h2>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#5B4A42] sm:mt-4 sm:text-base sm:leading-7">
          {category.strCategoryDescription}
        </p>

        <span className="mt-auto pt-5 text-base font-semibold text-[#C86A3B] transition-colors duration-300 group-hover:text-[#A34F28] sm:pt-6 sm:text-lg">
          Browse Food →
        </span>
      </div>
    </Link>
  );
}
