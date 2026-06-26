import Image from "next/image";
import CountrySearch from "@/components/localCulinary/CountrySearch";
import { getCountries } from "@/services/localCulinary.service";

export default async function LocalCulinaryPage() {
  const countries = await getCountries();

  return (
    <main className="min-h-screen mt-24 px-4 sm:mt-28 sm:px-6 lg:mt-32 lg:px-24">
      {/* Hero */}
      <section className="relative mt-8 h-[64vh] min-h-[420px] overflow-hidden rounded-[32px] text-white sm:h-[70vh] lg:mt-12 lg:h-[85vh]">
        <Image
          src="/img/countryhero.png"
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
              Discover authentic
              <br />
              <span className="italic text-orange-300">
                local culinary.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-200 sm:mt-6 sm:text-base">
              Explore traditional dishes from countries around the world,
              learn about their culinary heritage, and discover recipes that
              represent each region's unique flavors.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="my-10 h-px bg-black/20 sm:my-12 lg:my-16" />

      {/* Countries */}
      <section className="mx-auto max-w-7xl px-0 py-10 sm:px-6 sm:py-14 md:px-10 md:py-20">
        <div className="mb-8 flex flex-col items-center gap-2">
          <h2 className="text-center text-2xl font-bold text-zinc-950 sm:text-3xl">
            Explore local culinary
          </h2>

          <p className="max-w-2xl text-center text-sm leading-6 text-zinc-600 sm:text-base sm:leading-normal">
            Browse countries from around the world and discover authentic
            traditional dishes that represent their unique culinary culture.
          </p>
        </div>

        <CountrySearch countries={countries} />
      </section>
    </main>
  );
}
