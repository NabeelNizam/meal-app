import { CollectionPageSkeleton } from "@/components/skeleton/RouteSkeletons";

export default function IngredientsLoading() {
  return (
    <CollectionPageSkeleton
      title="Explore ingredients"
      description="Discover ingredients from around the world and explore recipes that feature them."
      heroImage="/img/ingredientshero.png"
      heroTitle={
        <>
          Great meals begin with
          <br />
          <span className="italic text-orange-300">great ingredients.</span>
        </>
      }
      heroDescription="Browse fresh ingredients, discover how they're used in recipes, and find new inspiration for your next homemade meal."
      searchPlaceholder="Search ingredients, e.g. Chicken, Garlic, Tomato..."
    />
  );
}
