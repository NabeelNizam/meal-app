import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative mt-8 h-[64vh] min-h-[420px] overflow-hidden rounded-[32px] text-white sm:h-[70vh] lg:mt-12 lg:h-[85vh]">
      <Image
        src="/img/hero.png"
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
            Explore the
            <br />
            <span className="italic text-orange-300">
              World
            </span>
            , one
            <br />
            dish at a
            <br />
            time.
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-200 sm:mt-6 sm:text-base">
            Discover foods from around the globe, browse ingredients,
            and explore local culinary traditions all in one place.
          </p>

        </div>
      </div>
    </section>
  );
}
