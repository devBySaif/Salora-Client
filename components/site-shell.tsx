"use client"

import { usePathname } from "next/navigation"

import { Footer } from "@/components/reviews"
import { Navbar } from "@/components/navbar"

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up"

  return (
    <>
      {!isAuthPage && <Navbar />}
      {children}
      {!isAuthPage && <Footer />}
    </>
  )
}
