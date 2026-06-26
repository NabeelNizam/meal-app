'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const MENU = [
  { label: 'Home', href: '/' },
  { label: 'Food', href: '/food' },
  { label: 'Ingredients', href: '/ingredients' },
  { label: 'Local Culinary', href: '/localCulinary' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
    <nav className="fixed top-0 z-50 w-full bg-white shadow-xl">
      <div className="mx-auto flex py-5 max-w-screen-2xl items-center justify-between px-6 md:px-12">

        <Link
          href="/"
          className="font-serif text-3xl font-bold tracking-tight text-neutral-900"
        >
          Meal<span className="italic text-orange-600">App</span>
        </Link>

        <div className=" ml-32 hidden md:flex items-center gap-8">
          {MENU.map((item) => {
            const active = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-lg transition-colors ${active
                    ? 'font-semibold text-black'
                    : 'text-neutral-700 hover:text-black'
                  }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        <Link
          href="/food"
          className="hidden md:flex items-center rounded-full bg-[#1D1715] px-8 py-2 text-base font-semibold text-white transition hover:opacity-90"
        >
          See All Food →
        </Link>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle menu"
        >
          {mobileMenu ? '✕' : '☰'}
        </button>
      </div>

      {mobileMenu && (
        <div className="md:hidden border-t bg-[#F5F2ED]">
          <div className="flex flex-col px-6 py-4">
            {MENU.map((item) => {
              const active = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  className={`py-3 ${active
                      ? 'font-semibold text-black'
                      : 'text-neutral-700'
                    }`}
                >
                  {item.label}
                </Link>
              )
            })}

            <Link
              href="/food"
              className="mt-4 rounded-full bg-[#1D1715] px-6 py-3 text-center font-semibold text-white"
            >
              See All Food →
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}