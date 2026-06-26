import Image from "next/image";
import type { MealDetail } from "@/types/food";
import Link from "next/link";

type RecipeHeroProps = {
  meal: MealDetail;
};

export default function RecipeHero({ meal }: RecipeHeroProps) {
  return (
    <section className="grid gap-14 lg:grid-cols-[1fr_0.95fr] lg:items-center">
      <div className="relative overflow-hidden rounded-[30px] border border-[#DDB892] bg-[#F8F4EE]">
        <div className="relative aspect-[4/3]">
          <Image
            src={meal.strMealThumb}
            alt={meal.strMeal}
            fill
            priority
            sizes="(min-width:1024px) 50vw,100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-[#C86A3B]">
          Recipe
        </p>

        <h1 className="mt-3 font-serif text-5xl leading-none text-[#2F241F] md:text-6xl">
          {meal.strMeal}
        </h1>

        <p className="mt-6 text-lg leading-8 text-[#5B4A42]">
          Enjoy this delicious{" "}
          <span className="font-semibold">{meal.strCategory}</span> recipe from{" "}
          <span className="font-semibold">{meal.strArea}</span>. Follow the
          ingredients and cooking instructions below to recreate it at home.
        </p>

        <div className="mt-10">
          {meal.strYoutube ? (
            <Link
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#1D1715] px-7 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2B211E] hover:shadow-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M8 5v14l11-7z" />
              </svg>

              Watch Tutorial
            </Link>
          ) : (
            <span className="text-sm text-[#8A7B72]">
              Tutorial not available
            </span>
          )}
        </div>
      </div>
    </section>
  );
}