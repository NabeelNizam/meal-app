import type { Metadata } from "next";
import Image from "next/image";
import CategorySearch from "@/components/food/CategorySearch";
import { getFoodCategories } from "@/services/food.service";

export default async function FoodPage() {
  const categories = await getFoodCategories();

  return (
    <main className="min-h-screen px-24 mt-32">
      <section className="relative mt-12 h-[85vh] overflow-hidden rounded-[32px] text-white">
        <Image
          src="/img/food.png"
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
              Every recipe starts with a 
              <br />
              <span className="italic text-orange-300">great dish.</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-200">
              Discover foods from around the globe, browse ingredients,
              and explore local culinary traditions all in one place.
            </p>

          </div>
        </div>
      </section>

      <div className="my-16 h-px bg-black/20" />

      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <div className="mb-8 flex flex-col gap-2 items-center">
          <p className="text-sm font-bold uppercase tracking-wider text-[#C86A3B]">
            Categories
          </p>

          <h2 className="text-3xl font-bold text-zinc-950">
            Explore meals by category
          </h2>

          <p className="max-w-2xl text-zinc-600 text-center">
            Discover recipes from different food categories. Click a category
            <br />to explore meals and cooking instructions.
          </p>
        </div>
        
        <CategorySearch categories={categories} />
      </section>
    </main>
  );
}