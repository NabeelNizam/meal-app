import { CollectionPageSkeleton } from "@/components/skeleton/RouteSkeletons";

export default function LocalCulinaryLoading() {
  return (
    <CollectionPageSkeleton
      title="Explore local culinary"
      description="Browse countries from around the world and discover authentic traditional dishes that represent their unique culinary culture."
      heroImage="/img/countryhero.png"
      heroTitle={
        <>
          Discover authentic
          <br />
          <span className="italic text-orange-300">local culinary.</span>
        </>
      }
      heroDescription="Explore traditional dishes from countries around the world, learn about their culinary heritage, and discover recipes that represent each region's unique flavors."
      searchPlaceholder="Search country, e.g. Japanese, Italian, Canadian"
      variant="text-card"
    />
  );
}
