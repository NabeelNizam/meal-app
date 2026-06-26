import Link from "next/link";

type CountryHeroProps = {
  country: string;
};

export default function CountryHero({ country }: CountryHeroProps) {
  return (
    <section className="mx-auto max-w-7xl px-8 pt-32">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-3 text-sm text-[#5B4A42]">
        <Link
          href="/"
          className="transition hover:text-[#C86A3B]"
        >
          Home
        </Link>

        <span>/</span>

        <Link
          href="/localCulinary"
          className="transition hover:text-[#C86A3B]"
        >
          Local Culinary
        </Link>

        <span>/</span>

        <span className="font-semibold text-[#2F241F]">
          {country}
        </span>
      </nav>

      {/* Hero */}
      <div className="mt-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <h1 className="font-serif text-6xl text-[#2F241F] md:text-7xl">
            {country} Culinary
          </h1>

          <p className="mt-6 max-w-xl text-xl leading-10 text-[#5B4A42]">
            Explore authentic{" "}
            <strong>{country}</strong> cuisine, discover traditional
            recipes, and experience the unique flavors that define this
            country's culinary heritage.
          </p>
        </div>
      </div>


      <div className="mt-12 h-px bg-[#DDB892]/50" />


      <div className="flex items-center justify-between py-7">
        <Link
          href="/localCulinary"
          className="font-semibold text-[#5B4A42] transition hover:text-[#C86A3B]"
        >
          ← Back to all countries
        </Link>
      </div>

      <div className="h-px bg-[#DDB892]/50" />
    </section>
  );
}