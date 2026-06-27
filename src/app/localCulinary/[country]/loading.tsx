import { ListingPageSkeleton } from "@/components/skeleton/RouteSkeletons";

export default function CountryMealsLoading() {
  return (
    <ListingPageSkeleton
      section="Local Culinary"
      title="Country Culinary"
      description="Discover authentic dishes from this country. Explore traditional recipes, regional specialties, and timeless flavors that represent its culinary heritage."
      backLabel="Back to all countries"
    />
  );
}
