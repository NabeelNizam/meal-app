import Image from "next/image";
import Link from "next/link";

export default function FoodSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-2">

          <div>
            <div className="overflow-hidden rounded-[32px]">
              <Image
                src="/img/pasta.png"
                alt="Curry"
                width={800}
                height={600}
                className="h-[420px] w-full object-cover"
              />
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="group relative overflow-hidden rounded-[24px]">
                <Image
                  src="/img/steak.png"
                  alt="Pasta"
                  width={500}
                  height={350}
                  className="h-[180px] w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <p className="absolute bottom-5 left-5 font-semibold text-white">
                  Slow-cooked, fast to learn
                </p>
              </div>

              <div className="group relative overflow-hidden rounded-[24px]">
                <Image
                  src="/img/curry.png"
                  alt="Steak"
                  width={500}
                  height={350}
                  className="h-[180px] w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <p className="absolute bottom-5 left-5 font-semibold text-white">
                  Spice notes included
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="max-w-xl">

              <h2 className="font-serif text-5xl leading-tight text-[#151515] lg:text-6xl">
                Ingredients you
                <br />
                can find, steps
                <br />
                you can{" "}
                <span className="italic text-[#D88352]">
                  trust.
                </span>
              </h2>

              <p className="mt-8 text-lg leading-relaxed text-neutral-700">
                No mystery measurements. Every recipe lists exact
                ingredients, the country it comes from, and a short
                video for the one step that's hard to explain in text.
              </p>

              <Link
                href="/food"
                className="mt-6 inline-flex rounded-full bg-black px-6 py-3 font-semibold text-white transition hover:scale-105"
              >
                See a recipe →
              </Link>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}