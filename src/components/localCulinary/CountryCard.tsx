import Link from "next/link";
import type { Country } from "@/types/localCulinary";

type CountryCardProps = {
  country: Country;
};

function CountryCardContent({ country }: CountryCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col p-6 sm:p-8">
      <div className="flex min-w-0 flex-col items-start gap-4 xl:flex-row xl:justify-between">
        <h3 className="break-words font-serif text-3xl leading-none text-[#2F241F] transition-colors duration-300 group-hover:text-[#C86A3B] sm:text-4xl xl:text-[2.6rem]">
          {country.name}
        </h3>

        <span className="shrink-0 rounded-full border border-[#DDB892] bg-[#F8F4EE] px-4 py-2 text-sm font-semibold text-[#C86A3B]">
          {country.mealCount} Recipes
        </span>
      </div>

      <p className="mt-8 max-w-none text-base leading-7 text-[#5B4A42] sm:mt-10 sm:text-lg sm:leading-9 xl:max-w-[250px]">
        Discover authentic traditional dishes from{" "}
        <span className="font-semibold text-[#2F241F]">
          {country.name}
        </span>.
      </p>

      <div className="mt-auto">
        <span className="text-base font-semibold text-[#C86A3B] transition-colors duration-300 group-hover:text-[#A34F28] sm:text-xl">
          Browse recipes →
        </span>
      </div>
    </article>
  );
}

export default function CountryCard({ country }: CountryCardProps) {
  const cardClassName =
    "group flex h-full min-w-0 overflow-hidden rounded-[32px] border border-[#DDB892] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl";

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
