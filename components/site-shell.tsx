"use client"

import { usePathname } from "next/navigation"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/reviews"

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up"
  const isAdminPage = pathname === "/admin" || pathname.startsWith("/admin/")
  const isCustomerPage =
    pathname === "/customer" || pathname.startsWith("/customer/")
  const hideChrome = isAuthPage || isAdminPage || isCustomerPage

  return (
    <>
      {!hideChrome && <Navbar />}
      {children}
      {!hideChrome && <Footer />}
    </>
  )
}
