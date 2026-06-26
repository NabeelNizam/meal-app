import type { Country, CountryMeal } from "@/types/localCulinary";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

type CountryListItem = {
  strArea: string | null;
};

type MealDbResponse<T> = {
  meals: T[] | null;
};

async function fetchMealDb<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch local culinary data");
  }

  return response.json() as Promise<T>;
}

function sortCountries(countries: Country[]) {
  return [...countries].sort((firstCountry, secondCountry) => {
    if (firstCountry.hasMeals !== secondCountry.hasMeals) {
      return firstCountry.hasMeals ? -1 : 1;
    }

    return firstCountry.name.localeCompare(secondCountry.name);
  });
}

export async function getMealsByCountry(
  country: string
): Promise<CountryMeal[]> {
  const encodedCountry = encodeURIComponent(country);
  const data = await fetchMealDb<MealDbResponse<CountryMeal>>(
    `/filter.php?a=${encodedCountry}`
  );

  return (data.meals ?? []).filter(
    (meal) => meal.idMeal && meal.strMeal && meal.strMealThumb
  );
}

export async function getCountries(): Promise<Country[]> {
  const data = await fetchMealDb<MealDbResponse<CountryListItem>>(
    "/list.php?a=list"
  );

  const countryNames = Array.from(
    new Set(
      (data.meals ?? [])
        .map((country) => country.strArea?.trim())
        .filter((country): country is string => Boolean(country))
    )
  );

  const countries = await Promise.all(
    countryNames.map(async (name) => {
      const meals = await getMealsByCountry(name);

      return {
        name,
        hasMeals: meals.length > 0,
        mealCount: meals.length,
      };
    })
  );

  return sortCountries(countries);
}
