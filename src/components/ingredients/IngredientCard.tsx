import Image from "next/image";
import Link from "next/link";
import { getIngredientImageUrl } from "@/services/ingredient.service";
import type { Ingredient } from "@/types/ingredient";

type IngredientCardProps = {
  ingredient: Ingredient;
};

export default function IngredientCard({ ingredient }: IngredientCardProps) {
  const name = ingredient.strIngredient;

  const description =
    ingredient.strDescription?.trim() ||
    "Explore delicious recipes that use this ingredient and discover new cooking inspiration.";

  return (
    <Link
      href={`/ingredients/${encodeURIComponent(name)}`}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[28px] border border-[#DDB892] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden border-b border-[#DDB892]/40 bg-[#F8F4EE] sm:h-52">
        <Image
          src={getIngredientImageUrl(name)}
          alt={name}
          fill
          sizes="(min-width:1280px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-contain scale-75 transition-transform duration-300 group-hover:scale-80"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="break-words font-serif text-2xl text-[#2F241F] lg:text-3xl">
          {name}
        </h2>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#5B4A42] sm:mt-4 sm:text-base sm:leading-7">
          {description}
        </p>

        <span className="mt-auto pt-5 text-base font-semibold text-[#C86A3B] transition-colors duration-300 group-hover:text-[#A34F28] sm:pt-6 sm:text-lg">
          View recipes →
        </span>
      </div>
    </Link>
  );
}
