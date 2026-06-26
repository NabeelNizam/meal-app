import Image from "next/image";
import CountrySearch from "@/components/localCulinary/CountrySearch";
import { getCountries } from "@/services/localCulinary.service";

export default async function LocalCulinaryPage() {
  const countries = await getCountries();

  return (
    <main className="min-h-screen mt-32 px-24">
      {/* Hero */}
      <section className="relative mt-12 h-[85vh] overflow-hidden rounded-[32px] text-white">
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
          <div className="max-w-2xl px-8 md:px-14 lg:px-20">
            <h1 className="font-serif text-5xl leading-[0.95] md:text-6xl lg:text-7xl">
              Discover authentic
              <br />
              <span className="italic text-orange-300">
                local culinary.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-200">
              Explore traditional dishes from countries around the world,
              learn about their culinary heritage, and discover recipes that
              represent each region's unique flavors.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="my-16 h-px bg-black/20" />

      {/* Countries */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
        <div className="mb-8 flex flex-col items-center gap-2">
          <h2 className="text-3xl font-bold text-zinc-950">
            Explore local culinary
          </h2>

          <p className="max-w-2xl text-center text-zinc-600">
            Browse countries from around the world and discover authentic
            traditional dishes that represent their unique culinary culture.
          </p>
        </div>

        <CountrySearch countries={countries} />
      </section>
    </main>
  );
}