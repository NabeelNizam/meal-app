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
    ingredient.strDescription?.trim() || "Explore meals made with this ingredient.";

  return (
    <Link
      href={`/ingredients/${encodeURIComponent(name)}`}
      className="group block overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] bg-red-50">
        <Image
          src={getIngredientImageUrl(name)}
          alt={name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-6 transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-5">
        <h2 className="text-xl font-bold text-zinc-950">{name}</h2>
        <p className="line-clamp-3 text-sm leading-6 text-zinc-600">
          {description}
        </p>
      </div>
    </Link>
  );
}
