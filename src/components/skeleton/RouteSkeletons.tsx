import Image from "next/image";
import PhantomSkeleton from "./PhantomSkeleton";

type CollectionSkeletonProps = {
  eyebrow?: string;
  title: string;
  description: string;
  heroImage: string;
  heroTitle: React.ReactNode;
  heroDescription: string;
  searchPlaceholder: string;
  variant?: "image-card" | "text-card";
};

type ListingSkeletonProps = {
  section: string;
  title: string;
  description: string;
  backLabel: string;
  variant?: "meal" | "country";
};

const cardDescriptions = {
  meal:
    "Explore this delicious recipe complete with ingredients, cooking instructions, and everything you need to recreate it at home.",
  ingredient:
    "Explore delicious recipes that use this ingredient and discover new cooking inspiration.",
};

function ImageCardTemplate({
  title,
  image,
  description = cardDescriptions.meal,
}: {
  title: string;
  image: string;
  description?: string;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#DDB892] bg-white">
      <div
        className="relative h-52 overflow-hidden border-b border-[#DDB892]/40 bg-[#F8F4EE]"
        data-shimmer-no-children="true"
      >
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width:1280px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-serif text-3xl text-[#2F241F] line-clamp-2">
          {title}
        </h2>

        <p className="mt-4 line-clamp-2 text-base leading-7 text-[#5B4A42]">
          {description}
        </p>

        <span className="mt-auto pt-6 text-lg font-semibold text-[#C86A3B]">
          View recipe
        </span>
      </div>
    </article>
  );
}

function CountryCardTemplate() {
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-[32px] border border-[#DDB892] bg-white p-6 sm:p-8">
      <div className="flex min-w-0 flex-col items-start gap-4 xl:flex-row xl:justify-between">
        <h3 className="break-words font-serif text-3xl leading-none text-[#2F241F] sm:text-4xl xl:text-[2.6rem]">
          Mediterranean
        </h3>

        <span className="shrink-0 rounded-full border border-[#DDB892] bg-[#F8F4EE] px-4 py-2 text-sm font-semibold text-[#C86A3B]">
          18 Recipes
        </span>
      </div>

      <p className="mt-8 max-w-none text-base leading-7 text-[#5B4A42] sm:mt-10 sm:text-lg sm:leading-9 xl:max-w-[250px]">
        Discover authentic traditional dishes from this destination.
      </p>

      <div className="mt-auto">
        <span className="text-base font-semibold text-[#C86A3B] sm:text-xl">
          Browse recipes
        </span>
      </div>
    </article>
  );
}

function CollectionCards({ variant }: { variant: "image-card" | "text-card" }) {
  if (variant === "text-card") {
    return (
      <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:gap-8">
        {Array.from({ length: 6 }).map((_, index) => (
          <PhantomSkeleton key={index} label="Loading countries">
            <CountryCardTemplate />
          </PhantomSkeleton>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:gap-8">
      {Array.from({ length: 6 }).map((_, index) => (
        <PhantomSkeleton key={index} label="Loading cards">
          <ImageCardTemplate
            title={index % 2 === 0 ? "Fresh Chicken Bowl" : "Golden Pasta"}
            image={index % 2 === 0 ? "/img/food.png" : "/img/ingredients.png"}
            description={cardDescriptions.ingredient}
          />
        </PhantomSkeleton>
      ))}
    </div>
  );
}

export function CollectionPageSkeleton({
  eyebrow,
  title,
  description,
  heroImage,
  heroTitle,
  heroDescription,
  searchPlaceholder,
  variant = "image-card",
}: CollectionSkeletonProps) {
  return (
    <main className="min-h-screen mt-24 px-4 sm:mt-28 sm:px-6 lg:mt-32 lg:px-24">
      <PhantomSkeleton label="Loading hero">
        <section className="relative mt-8 h-[64vh] min-h-[420px] overflow-hidden rounded-[32px] bg-[#2F241F] text-white sm:h-[70vh] lg:mt-12 lg:h-[85vh]">
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover scale-110"
          />

          <div className="absolute inset-0 bg-black/55" />

          <div className="relative z-10 flex h-full items-center">
            <div className="max-w-2xl px-6 sm:px-8 md:px-14 lg:px-20">
              <h1 className="font-serif text-4xl leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl">
                {heroTitle}
              </h1>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-200 sm:mt-6 sm:text-base">
                {heroDescription}
              </p>
            </div>
          </div>
        </section>
      </PhantomSkeleton>

      <div className="my-10 h-px bg-black/20 sm:my-12 lg:my-16" />

      <section className="mx-auto max-w-7xl px-0 py-10 sm:px-6 sm:py-14 md:px-10 md:py-20">
        <div className="mb-8 flex flex-col items-center gap-2">
          {eyebrow ? (
            <p className="text-sm font-bold uppercase tracking-wider text-[#C86A3B]">
              {eyebrow}
            </p>
          ) : null}

          <PhantomSkeleton label="Loading heading">
            <h2 className="text-center text-2xl font-bold text-zinc-950 sm:text-3xl">
              {title}
            </h2>

            <p className="max-w-2xl text-center text-sm leading-6 text-zinc-600 sm:text-base sm:leading-normal">
              {description}
            </p>
          </PhantomSkeleton>
        </div>

        <div className="space-y-6 sm:space-y-8">
          <PhantomSkeleton label="Loading search">
            <div className="w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-sm text-zinc-950 shadow-sm sm:px-5 sm:py-4 sm:text-base">
              {searchPlaceholder}
            </div>
          </PhantomSkeleton>

          <CollectionCards variant={variant} />
        </div>
      </section>
    </main>
  );
}

export function ListingPageSkeleton({
  section,
  title,
  description,
  backLabel,
  variant = "meal",
}: ListingSkeletonProps) {
  return (
    <main className="min-h-screen pt-32">
      <section className="mx-auto max-w-7xl px-8">
        <PhantomSkeleton label="Loading breadcrumb">
          <nav className="flex items-center gap-3 text-sm text-[#5B4A42]">
            <span>Home</span>
            <span>/</span>
            <span>{section}</span>
            <span>/</span>
            <span className="font-semibold text-[#2F241F]">{title}</span>
          </nav>
        </PhantomSkeleton>

        <div className="mt-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <PhantomSkeleton label="Loading page title">
            <div className="max-w-2xl">
              <h1 className="font-serif text-6xl text-[#2F241F] md:text-7xl">
                {title}
              </h1>

              <p className="mt-6 max-w-xl text-xl leading-10 text-[#5B4A42]">
                {description}
              </p>
            </div>
          </PhantomSkeleton>
        </div>

        <div className="mt-12 h-px bg-[#DDB892]/50" />

        <div className="flex items-center justify-between py-7">
          <PhantomSkeleton label="Loading back link">
            <span className="font-semibold text-[#5B4A42]">{backLabel}</span>
          </PhantomSkeleton>
        </div>

        <div className="h-px bg-[#DDB892]/50" />
      </section>

      <section className="mx-auto max-w-7xl px-8 py-12">
        {variant === "country" ? (
          <CollectionCards variant="text-card" />
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <PhantomSkeleton key={index} label="Loading recipes">
                <ImageCardTemplate
                  title={index % 2 === 0 ? "Classic Meal" : "Family Recipe"}
                  image={index % 2 === 0 ? "/img/food.png" : "/img/pasta.png"}
                />
              </PhantomSkeleton>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export function RecipePageSkeleton() {
  return (
    <main className="min-h-screen bg-zinc-50 pt-28">
      <section className="mx-auto max-w-7xl space-y-8 px-6 py-10 md:px-10">
        <PhantomSkeleton label="Loading breadcrumb">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-zinc-500">
            <span>Home</span>
            <span>/</span>
            <span>Foods</span>
            <span>/</span>
            <span>Category</span>
            <span>/</span>
            <span className="font-semibold text-zinc-950">Recipe name</span>
          </nav>
        </PhantomSkeleton>

        <PhantomSkeleton label="Loading recipe hero">
          <section className="grid gap-14 lg:grid-cols-[1fr_0.95fr] lg:items-center">
            <div className="relative overflow-hidden rounded-[30px] border border-[#DDB892] bg-[#F8F4EE]">
              <div
                className="relative aspect-[4/3]"
                data-shimmer-no-children="true"
              >
                <Image
                  src="/img/food.png"
                  alt=""
                  fill
                  priority
                  sizes="(min-width:1024px) 50vw,100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#C86A3B]">
                Recipe
              </p>

              <h1 className="mt-3 font-serif text-5xl leading-none text-[#2F241F] md:text-6xl">
                Creamy Golden Pasta
              </h1>

              <p className="mt-6 text-lg leading-8 text-[#5B4A42]">
                Enjoy this delicious recipe from a favorite region. Follow the
                ingredients and cooking instructions below to recreate it at
                home.
              </p>

              <div className="mt-10">
                <span className="inline-flex items-center gap-3 rounded-full bg-[#1D1715] px-7 py-4 text-base font-semibold text-white">
                  Watch Tutorial
                </span>
              </div>
            </div>
          </section>
        </PhantomSkeleton>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
        <PhantomSkeleton label="Loading ingredients">
          <section>
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-serif text-4xl text-[#2F241F]">
                Ingredients
              </h2>

              <span className="rounded-full bg-[#F5E7D6] px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[#A17858]">
                12 Items
              </span>
            </div>

            <div className="space-y-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-2xl border border-[#DDB892] bg-white px-5 py-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-[#C86A3B]" />
                    <span className="font-medium text-[#2F241F]">
                      Fresh ingredient
                    </span>
                  </div>

                  <span className="rounded-lg border border-[#DDB892] bg-[#FFF9F3] px-3 py-1 text-sm font-medium text-[#7A6255]">
                    1 cup
                  </span>
                </div>
              ))}
            </div>
          </section>
        </PhantomSkeleton>

        <PhantomSkeleton label="Loading instructions">
          <section>
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-serif text-4xl text-[#2F241F]">
                Instructions
              </h2>

              <span className="rounded-full bg-[#F5E7D6] px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[#A17858]">
                5 Steps
              </span>
            </div>

            <div className="space-y-8">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex gap-6 border-b border-dashed border-[#DDB892] pb-8 last:border-none"
                >
                  <div className="min-w-[60px]">
                    <span className="font-serif text-4xl italic text-[#C86A3B]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="leading-8 text-[#5B4A42]">
                    Prepare the ingredients, cook gently, and finish the dish
                    with seasoning before serving warm at the table.
                  </p>
                </div>
              ))}
            </div>
          </section>
        </PhantomSkeleton>
      </section>
    </main>
  );
}
