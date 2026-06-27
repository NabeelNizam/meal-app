import { ListingPageSkeleton } from "@/components/skeleton/RouteSkeletons";

export default function IngredientRecipesLoading() {
  return (
    <ListingPageSkeleton
      section="Ingredients"
      title="Ingredient Recipes"
      description="Explore delicious recipes made with this ingredient. From comforting classics to creative new dishes, discover inspiring meals you can prepare at home."
      backLabel="Back to all ingredients"
    />
  );
}
