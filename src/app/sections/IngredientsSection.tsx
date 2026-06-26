import Image from "next/image";
import Link from "next/link";

export default function IngredientsSection() {
  return (
    <section className="py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-0 sm:px-6 lg:px-12">
        <div className="max-w-3xl">
          
          <h2 className="font-serif text-3xl leading-tight text-[#151515] sm:text-4xl md:text-5xl lg:text-6xl">
            Don't know what to cook?
            <br />
            Start from what you{" "}
            <span className="italic text-[#D88352]">
              have.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-700 sm:mt-6 sm:text-lg">
            No single "browse all" list is going to feel right for everyone.
            Pick your own way in — by what's sitting in your fridge,
            or by the country whose food you're craving.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-2">
          <div className="group relative h-[360px] overflow-hidden rounded-[28px] transition duration-500 hover:scale-105 sm:h-[420px]">
            <Image
              src="/img/ingredients.png"
              alt="Ingredients"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
              <h3 className="font-serif text-3xl text-white sm:text-4xl">
                What's in your fridge?
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-200 sm:text-base">
                Search ingredients and discover recipes
                that use them — no more wasted produce.
              </p>

              <Link
                href="/ingredients"
                className="mt-5 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-105 sm:mt-6 sm:px-6 sm:text-base"
              >
                Browse Ingredients →
              </Link>
            </div>
          </div>

          <div className="group relative h-[360px] overflow-hidden rounded-[28px] transition duration-500 hover:scale-105 sm:h-[420px]">
            <Image
              src="/img/country.png"
              alt="Country"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
              <h3 className="font-serif text-3xl text-white sm:text-4xl">
                Craving a place,
                <br />
                not a dish?
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-200 sm:text-base">
                Explore recipes from around the world,
                from Italian classics to Indonesian favorites.
              </p>

              <Link
                href="/localCulinary"
                className="mt-5 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-105 sm:mt-6 sm:px-6 sm:text-base"
              >
                Browse Countries →
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
