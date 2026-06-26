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
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#DDB892] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden border-b border-[#DDB892]/40 bg-[#F8F4EE]">
        <Image
          src={getIngredientImageUrl(name)}
          alt={name}
          fill
          sizes="(min-width:1280px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-contain scale-75 transition-transform duration-300 group-hover:scale-80"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-serif text-3xl text-[#2F241F]">
          {name}
        </h2>

        <p className="mt-4 line-clamp-2 text-base leading-7 text-[#5B4A42]">
          {description}
        </p>

        <span className="mt-auto pt-6 text-lg font-semibold text-[#C86A3B] transition-colors duration-300 group-hover:text-[#A34F28]">
          View recipes →
        </span>
      </div>
    </Link>
  );
}