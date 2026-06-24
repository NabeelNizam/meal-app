type RecipeDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RecipeDetailPage({
  params,
}: RecipeDetailPageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen px-6 py-28 text-center">
      <h1 className="text-3xl font-bold">Recipe Detail</h1>
      <p className="mt-3 text-black/60">Recipe ID: {id}</p>
    </main>
  );
}
