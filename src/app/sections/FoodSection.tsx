import Image from "next/image";
import Link from "next/link";

export default function FoodSection() {
  return (
    <section className="py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-0 sm:px-6 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

          <div>
            <div className="overflow-hidden rounded-[32px]">
              <Image
                src="/img/pasta.png"
                alt="Curry"
                width={800}
                height={600}
                className="h-[280px] w-full object-cover sm:h-[360px] lg:h-[420px]"
              />
            </div>

            <div className="mt-6 grid gap-4 sm:mt-10 sm:grid-cols-2">
              <div className="group relative overflow-hidden rounded-[24px]">
                <Image
                  src="/img/steak.png"
                  alt="Pasta"
                  width={500}
                  height={350}
                  className="h-[150px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[180px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <p className="absolute bottom-4 left-4 right-4 font-semibold text-white sm:bottom-5 sm:left-5 sm:right-5">
                  Slow-cooked, fast to learn
                </p>
              </div>

              <div className="group relative overflow-hidden rounded-[24px]">
                <Image
                  src="/img/curry.png"
                  alt="Steak"
                  width={500}
                  height={350}
                  className="h-[150px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[180px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <p className="absolute bottom-4 left-4 right-4 font-semibold text-white sm:bottom-5 sm:left-5 sm:right-5">
                  Spice notes included
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="max-w-xl">

              <h2 className="font-serif text-3xl leading-tight text-[#151515] sm:text-4xl md:text-5xl lg:text-6xl">
                Ingredients you
                <br />
                can find, steps
                <br />
                you can{" "}
                <span className="italic text-[#D88352]">
                  trust.
                </span>
              </h2>

              <p className="mt-5 text-base leading-relaxed text-neutral-700 sm:mt-8 sm:text-lg">
                No mystery measurements. Every recipe lists exact
                ingredients, the country it comes from, and a short
                video for the one step that's hard to explain in text.
              </p>

              <Link
                href="/food"
                className="mt-6 inline-flex rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:scale-105 sm:px-6 sm:text-base"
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
