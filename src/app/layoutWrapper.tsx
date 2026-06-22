"use client"

import { usePathname } from "next/navigation"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"


export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname() || ""

  const disableRoutes = ["/404"]

  const isDisabled = disableRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  )

  return (
    <>
      {!isDisabled && <Navbar />}
      <main>{children}</main>
      {!isDisabled && <Footer />}
    </>
  )
}
