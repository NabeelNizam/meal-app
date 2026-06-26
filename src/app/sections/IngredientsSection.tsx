import Image from "next/image";
import Link from "next/link";

export default function IngredientsSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="max-w-3xl">
          
          <h2 className="font-serif text-5xl leading-tight text-[#151515] lg:text-6xl">
            Don't know what to cook?
            <br />
            Start from what you{" "}
            <span className="italic text-[#D88352]">
              have.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-700">
            No single "browse all" list is going to feel right for everyone.
            Pick your own way in — by what's sitting in your fridge,
            or by the country whose food you're craving.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="group relative h-[420px] overflow-hidden rounded-[28px] transition duration-500 hover:scale-105">
            <Image
              src="/img/ingredients.png"
              alt="Ingredients"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">
              <h3 className="font-serif text-4xl text-white">
                What's in your fridge?
              </h3>

              <p className="mt-3 max-w-sm text-neutral-200">
                Search ingredients and discover recipes
                that use them — no more wasted produce.
              </p>

              <Link
                href="/ingredients"
                className="mt-6 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:scale-105"
              >
                Browse Ingredients →
              </Link>
            </div>
          </div>

          <div className="group relative h-[420px] overflow-hidden rounded-[28px] transition duration-500 hover:scale-105">
            <Image
              src="/img/country.png"
              alt="Country"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">
              <h3 className="font-serif text-4xl text-white">
                Craving a place,
                <br />
                not a dish?
              </h3>

              <p className="mt-3 max-w-sm text-neutral-200">
                Explore recipes from around the world,
                from Italian classics to Indonesian favorites.
              </p>

              <Link
                href="/localCulinary"
                className="mt-6 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:scale-105"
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