import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CountryMealGrid from "@/components/localCulinary/CountryMealGrid";
import { getMealsByCountry } from "@/services/localCulinary.service";

type CountryPageProps = {
  params: Promise<{
    country: string;
  }>;
};

export async function generateMetadata({
  params,
}: CountryPageProps): Promise<Metadata> {
  const { country: rawCountry } = await params;
  const country = decodeURIComponent(rawCountry);

  return {
    title: `${country} Culinary`,
    description: `Explore traditional ${country} dishes and recipes.`,
  };
}

export default async function CountryPage({
  params,
}: CountryPageProps) {
  const { country: rawCountry } = await params;
  const country = decodeURIComponent(rawCountry);

  const meals = await getMealsByCountry(country);

  if (meals.length === 0) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-32">
      <section className="mx-auto max-w-7xl px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-3 text-sm text-[#5B4A42]">
          <Link
            href="/"
            className="hover:text-[#C86A3B]"
          >
            Home
          </Link>

          <span>/</span>

          <Link
            href="/localCulinary"
            className="hover:text-[#C86A3B]"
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
              Discover authentic dishes from{" "}
              <strong>{country}</strong>. Explore traditional recipes,
              regional specialties, and timeless flavors that represent
              the country's rich culinary heritage.
            </p>

          </div>

        </div>

        {/* Divider */}
        <div className="mt-12 h-px bg-[#DDB892]/50" />

        {/* Back */}
        <div className="flex items-center justify-between py-7">

          <Link
            href="/localCulinary"
            className="font-semibold text-[#5B4A42] transition hover:text-[#C86A3B]"
          >
            ← Back to all countries
          </Link>

        </div>

        {/* Divider */}
        <div className="h-px bg-[#DDB892]/50" />

      </section>

      {/* Meals */}
      <section className="mx-auto max-w-7xl px-8 py-12">
        <CountryMealGrid meals={meals} />
      </section>
    </main>
  );
}