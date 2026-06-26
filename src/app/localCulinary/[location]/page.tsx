import { getMealsByArea } from "@/services/area.service";

type Props = {
  params: Promise<{
    location: string;
  }>;
};

export default async function LocationPage({
  params,
}: Props) {
  const { location } = await params;

  const meals = await getMealsByArea(location);

  return (
    <main className="container mx-auto px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold">
        {location} Culinary
      </h1>

      <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
        {meals.map((meal) => (
          <a
            key={meal.idMeal}
            href={`/localCulinary/${location}/${meal.idMeal}`}
            className="overflow-hidden rounded-xl border"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="h-52 w-full object-cover"
            />

            <div className="p-4">
              <h2 className="font-semibold">
                {meal.strMeal}
              </h2>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}