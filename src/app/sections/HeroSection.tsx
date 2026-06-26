import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative mt-12 h-[85vh] overflow-hidden rounded-[32px] text-white">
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
        <div className="max-w-2xl px-8 md:px-14 lg:px-20">
          <h1 className="font-serif text-5xl leading-[0.95] md:text-6xl lg:text-7xl">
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

          <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-200">
            Discover foods from around the globe, browse ingredients,
            and explore local culinary traditions all in one place.
          </p>

        </div>
      </div>
    </section>
  );
}