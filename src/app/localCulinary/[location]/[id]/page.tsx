import { getMealById } from "@/services/recipe.service";

type Props = {
  params: Promise<{
    location: string;
    id: string;
  }>;
};

export default async function RecipePage({
  params,
}: Props) {
  const { id, location } = await params;

  const meal = await getMealById(id);

  return (
    <main className="container mx-auto px-6 py-12">
      <p className="mb-4 text-sm text-gray-500">
        Local Culinary / {location}
      </p>

      <h1 className="mb-6 text-4xl font-bold">
        {meal.strMeal}
      </h1>

      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="mb-8 rounded-xl"
      />

      <div>
        <h2 className="mb-4 text-2xl font-semibold">
          Instructions
        </h2>

        <p>{meal.strInstructions}</p>
      </div>
    </main>
  );
}