import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-24 text-white sm:px-8 lg:px-16"
    >
      <Image
        src="/img/herobg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <h1
          id="hero-heading"
          className="max-w-4xl text-balance text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl"
        >
          Frontend page that displayed a foods each category and local culinary
        </h1>

        <Link
          href="/food"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 text-base font-semibold text-black shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-red-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black/50"
        >
          See All Food
        </Link>
      </div>
    </section>
  );
}
