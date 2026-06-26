import type { Country } from "@/types/localCulinary";
import CountryCard from "./CountryCard";

type CountryGridProps = {
  countries: Country[];
};

export default function CountryGrid({ countries }: CountryGridProps) {
  if (!countries.length) {
    return (
      <div className="rounded-[28px] border border-dashed border-[#DDB892] bg-white px-5 py-12 text-center sm:px-8 sm:py-16">
        <h3 className="text-xl font-bold text-[#2F241F] sm:text-2xl">
          No country found.
        </h3>

        <p className="mt-3 text-[#5B4A42]">
          Try another keyword.
        </p>
      </div>
    );
  }

  return (
    <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:gap-8">
      {countries.map((country) => (
        <CountryCard
          key={country.name}
          country={country}
        />
      ))}
    </div>
  );
}
