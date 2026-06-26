import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#DDB892] text-[#1A1A1A]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          <div>
            <h2 className="font-serif text-4xl font-bold">
              Meal <span className="italic text-[#C86B37]">App</span>
            </h2>

            <p className="mt-4 max-w-xs text-base leading-relaxed text-black/75">
              A frontend project for browsing recipes,
              ingredients, and cooking videos from
              kitchens around the world.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.3em]">
              Explore
            </h3>

            <ul className="space-y-3">
              <li>
                <Link href="/food" className="hover:underline">
                  All Recipes
                </Link>
              </li>


              <li>
                <Link href="/Ingredients" className="hover:underline">
                  Ingredients
                </Link>
              </li>

              <li>
                <Link href="/localCulinary" className="hover:underline">
                  Local Culinary
                </Link>
              </li>

            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.3em]">
              Project
            </h3>

            <ul className="space-y-3">
              <li>
                <Link href="/" className="hover:underline">
                  About
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:underline">
                  Source Code
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:underline">
                  Tech Stack
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.3em]">
              Connect
            </h3>

            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:underline">
                  GitHub
                </a>
              </li>

              <li>
                <a href="#" className="hover:underline">
                  Instagram
                </a>
              </li>

              <li>
                <a href="#" className="hover:underline">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="my-16 h-px bg-black/15" />

        <div className="flex justify-center">
          <h1 className="select-none font-serif text-7xl font-bold text-white/20 md:text-8xl lg:text-9xl">
            MealApp
          </h1>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 text-sm text-black/70 md:flex-row">
          <p>© 2026 MealApp — built by Nabeel Nizam</p>

          <p>Made with care, served with curiosity</p>
        </div>
      </div>
    </footer>
  );
}