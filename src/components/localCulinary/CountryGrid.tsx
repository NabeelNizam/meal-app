import type { Country } from "@/types/localCulinary";
import CountryCard from "./CountryCard";

type CountryGridProps = {
  countries: Country[];
};

export default function CountryGrid({ countries }: CountryGridProps) {
  if (!countries.length) {
    return (
      <div className="rounded-[28px] border border-dashed border-[#DDB892] bg-white px-8 py-16 text-center">
        <h3 className="text-2xl font-bold text-[#2F241F]">
          No country found.
        </h3>

        <p className="mt-3 text-[#5B4A42]">
          Try another keyword.
        </p>
      </div>
    );
  }

  return (
    <div className="grid auto-rows-fr gap-8 sm:grid-cols-2 xl:grid-cols-3">
      {countries.map((country) => (
        <CountryCard
          key={country.name}
          country={country}
        />
      ))}
    </div>
  );
}