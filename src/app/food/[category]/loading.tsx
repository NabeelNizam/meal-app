import { ListingPageSkeleton } from "@/components/skeleton/RouteSkeletons";

export default function CategoryLoading() {
  return (
    <ListingPageSkeleton
      section="Foods"
      title="Category Meals"
      description="Browse every recipe in this category, from comforting classics to modern favorites that you can cook at home."
      backLabel="Back to all categories"
    />
  );
}
