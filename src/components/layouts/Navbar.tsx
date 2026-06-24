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
    <nav className="fixed top-0 z-50 w-full bg-white shadow-xl rounded-b-lg">
      <div className="flex items-center justify-between px-6 py-5 md:px-16">
  
        <Link href="/" className="text-xl font-bold">
          meal.app
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {MENU.map((item) => {
            const active = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-all duration-200 ${
                  active
                    ? 'font-bold text-red-500'
                    : 'font-medium text-black/50 hover:text-red-500'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle menu"
        >
          {mobileMenu ? '✕' : '☰'}
        </button>
      </div>

      {mobileMenu && (
        <div className="md:hidden border-t bg-white">
          <div className="flex flex-col px-6 py-4">
            {MENU.map((item) => {
              const active = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  className={`py-3 transition-all duration-200 ${
                    active
                      ? 'font-bold text-red-500'
                      : 'font-medium text-black/50 hover:text-red-500'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </nav>
  )
}