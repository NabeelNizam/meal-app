import type { Metadata } from "next";
import Image from "next/image";
import CategorySearch from "@/components/food/CategorySearch";
import { getFoodCategories } from "@/services/food.service";

export default async function FoodPage() {
  const categories = await getFoodCategories();

  return (
    <main className="min-h-screen px-4 mt-24 sm:px-6 sm:mt-28 lg:px-24 lg:mt-32">
      <section className="relative mt-8 h-[64vh] min-h-[420px] overflow-hidden rounded-[32px] text-white sm:h-[70vh] lg:mt-12 lg:h-[85vh]">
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
          <div className="max-w-2xl px-6 sm:px-8 md:px-14 lg:px-20">

            <h1 className="font-serif text-4xl leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl">
              Every recipe starts with a 
              <br />
              <span className="italic text-orange-300">great dish.</span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-200 sm:mt-6 sm:text-base">
              Discover foods from around the globe, browse ingredients,
              and explore local culinary traditions all in one place.
            </p>

          </div>
        </div>
      </section>

      <div className="my-10 h-px bg-black/20 sm:my-12 lg:my-16" />

      <section className="mx-auto max-w-7xl px-0 py-10 sm:px-6 sm:py-14 md:px-10 md:py-20">
        <div className="mb-8 flex flex-col gap-2 items-center">
          <p className="text-sm font-bold uppercase tracking-wider text-[#C86A3B]">
            Categories
          </p>

          <h2 className="text-center text-2xl font-bold text-zinc-950 sm:text-3xl">
            Explore meals by category
          </h2>

          <p className="max-w-2xl text-zinc-600 text-center text-sm leading-6 sm:text-base sm:leading-normal">
            Discover recipes from different food categories. Click a category
            <br />to explore meals and cooking instructions.
          </p>
        </div>
        
        <CategorySearch categories={categories} />
      </section>
    </main>
  );
}
