"use client"

import { usePathname } from "next/navigation"
import Navbar from "../components/layouts/Navbar"
import Footer from "../components/layouts/Footer"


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
      <div>{children}</div>
      {!isDisabled && <Footer />}
    </>
  )
}
