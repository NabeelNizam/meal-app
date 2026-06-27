import { CollectionPageSkeleton } from "@/components/skeleton/RouteSkeletons";

export default function FoodLoading() {
  return (
    <CollectionPageSkeleton
      eyebrow="Categories"
      title="Explore meals by category"
      description="Discover recipes from different food categories. Click a category to explore meals and cooking instructions."
      heroImage="/img/food.png"
      heroTitle={
        <>
          Every recipe starts with a
          <br />
          <span className="italic text-orange-300">great dish.</span>
        </>
      }
      heroDescription="Discover foods from around the globe, browse ingredients, and explore local culinary traditions all in one place."
      searchPlaceholder="Search category, e.g. Beef, Chicken, Dessert"
    />
  );
}
