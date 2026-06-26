import Image from "next/image";

export default function LocalCulinaryHero() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6 text-center">
      <Image
        src="/images/herbg.png"
        alt="Traditional dishes from different culinary cultures"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/55 to-black/80" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <h1 className="text-4xl font-extrabold text-white md:text-6xl">
          Explore Local Culinary
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-zinc-100 md:text-xl">
          Discover traditional dishes from different countries and culinary
          cultures around the world.
        </p>
        <a
          href="#countries"
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-red-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-200 focus:ring-offset-2 focus:ring-offset-black"
        >
          Browse Countries
        </a>
      </div>
    </section>
  );
}
