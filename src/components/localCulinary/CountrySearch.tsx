"use client";

import { useMemo, useState } from "react";
import type { Country } from "@/types/localCulinary";
import CountryGrid from "./CountryGrid";

type CountrySearchProps = {
  countries: Country[];
};

export default function CountrySearch({ countries }: CountrySearchProps) {
  const [keyword, setKeyword] = useState("");

  const filteredCountries = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();

    if (!normalizedKeyword) {
      return countries;
    }

    return countries.filter((country) =>
      country.name.toLowerCase().includes(normalizedKeyword)
    );
  }, [countries, keyword]);

  return (
    <div className="space-y-8">
      <label htmlFor="country-search" className="sr-only">
        Search country
      </label>
      <input
        id="country-search"
        type="search"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        placeholder="Search country, e.g. Japanese, Italian, Canadian"
        className="w-full rounded-lg border border-black/10 bg-white px-5 py-4 text-base text-zinc-950 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-red-300 focus:ring-4 focus:ring-red-100"
      />

      <CountryGrid countries={filteredCountries} />
    </div>
  );
}
