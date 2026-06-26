import Link from "next/link";

type IngredientHeroProps = {
  title: string;
  subtitle?: string;
  ingredient?: string;
};

export default function IngredientHero({
  title,
  subtitle,
  ingredient,
}: IngredientHeroProps) {
  const isDetail = Boolean(ingredient);

  return (
    <section
      className={
        isDetail
          ? "bg-white px-6 py-10 md:px-10 md:py-14"
          : "flex min-h-[360px] items-center justify-center bg-gradient-to-br from-red-50 via-white to-amber-50 px-6 pt-28 text-center"
      }
    >
      <div
        className={
          isDetail
            ? "mx-auto max-w-7xl space-y-6"
            : "mx-auto max-w-3xl space-y-4"
        }
      >
        {ingredient ? (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-zinc-500"
          >
            <Link href="/" className="hover:text-red-500">
              Home
            </Link>
            <span>/</span>
            <Link href="/ingredients" className="hover:text-red-500">
              Ingredients
            </Link>
            <span>/</span>
            <span className="font-semibold text-zinc-950">{ingredient}</span>
          </nav>
        ) : null}

        <div className={isDetail ? "space-y-2" : "space-y-4"}>
          {isDetail ? (
            <p className="text-sm font-bold uppercase text-red-500">
              Ingredient
            </p>
          ) : null}
          <h1 className="text-4xl font-extrabold tracking-normal text-zinc-950 md:text-6xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mx-auto max-w-2xl text-base leading-7 text-zinc-600 md:text-lg">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
