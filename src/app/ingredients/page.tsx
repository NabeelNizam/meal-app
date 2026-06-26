import Image from "next/image";
import IngredientSearch from "@/components/ingredients/IngredientSearch";
import { getIngredients } from "@/services/ingredient.service";

export default async function IngredientPage() {
  const ingredients = await getIngredients();

  return (
    <main className="min-h-screen mt-32 px-24">
      <section className="relative mt-12 h-[85vh] overflow-hidden rounded-[32px] text-white">
        <Image
          src="/img/ingredientshero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover scale-110"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 flex h-full items-center">
          <div className="max-w-2xl px-8 md:px-14 lg:px-20">
            <h1 className="font-serif text-5xl leading-[0.95] md:text-6xl lg:text-7xl">
              Great meals begin with
              <br />
              <span className="italic text-orange-300">
                great ingredients.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-200">
              Browse fresh ingredients, discover how they're used in recipes,
              and find new inspiration for your next homemade meal.
            </p>
          </div>
        </div>
      </section>

      <div className="my-16 h-px bg-black/20" />

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <div className="mb-8 flex flex-col items-center gap-2">

          <h2 className="text-3xl font-bold text-zinc-950">
            Explore ingredients
          </h2>

          <p className="max-w-2xl text-center text-zinc-600">
            Discover ingredients from around the world and explore recipes
            that feature them.
          </p>
        </div>

        <IngredientSearch ingredients={ingredients} />
      </section>
    </main>
  );
}