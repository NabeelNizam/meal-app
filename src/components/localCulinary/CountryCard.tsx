import Link from "next/link";
import type { Country } from "@/types/localCulinary";

type CountryCardProps = {
  country: Country;
};

function CountryCardContent({ country }: CountryCardProps) {
  return (
    <article className="flex h-full flex-col p-8">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-serif text-[2.6rem] leading-none text-[#2F241F] transition-colors duration-300 group-hover:text-[#C86A3B]">
          {country.name}
        </h3>

        <span className="shrink-0 rounded-full border border-[#DDB892] bg-[#F8F4EE] px-4 py-2 text-sm font-semibold text-[#C86A3B]">
          {country.mealCount} Recipes
        </span>
      </div>

      <p className="mt-10 max-w-[250px] text-lg leading-9 text-[#5B4A42]">
        Discover authentic traditional dishes from{" "}
        <span className="font-semibold text-[#2F241F]">
          {country.name}
        </span>.
      </p>

      <div className="mt-auto ">
        <span className="text-xl font-semibold text-[#C86A3B] transition-colors duration-300 group-hover:text-[#A34F28]">
          Browse recipes →
        </span>
      </div>
    </article>
  );
}

export default function CountryCard({ country }: CountryCardProps) {
  const cardClassName =
    "group flex h-full overflow-hidden rounded-[32px] border border-[#DDB892] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl";

  if (!country.hasMeals) {
    return (
      <div
        aria-disabled="true"
        className={`${cardClassName} cursor-not-allowed opacity-45`}
      >
        <CountryCardContent country={country} />
      </div>
    );
  }

  return (
    <Link
      href={`/localCulinary/${encodeURIComponent(country.name)}`}
      className={cardClassName}
    >
      <CountryCardContent country={country} />
    </Link>
  );
}