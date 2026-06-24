const BASE_URL =
  "https://www.themealdb.com/api/json/v1/1";

export async function getRecipes() {
  const res = await fetch(
    `${BASE_URL}/search.php?s=`
  );

  const data = await res.json();

  return data.meals;
}