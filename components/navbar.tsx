"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogOut, Menu, X } from "lucide-react"

import { Logo } from "@/components/logo"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type NavLinkItem = {
  label: string
  href: string
}

export type NavbarUser = {
  name: string
  email?: string
}

type NavbarProps = {
  /** Center navigation links. Defaults to the Salora links from the design. */
  links?: NavLinkItem[]
  /** Wrapped in a Link target for the logo. */
  logoHref?: string
  signInHref?: string
  signUpHref?: string
  /** When set, Sign In / Sign Up are replaced with the user chip + Sign out. */
  user?: NavbarUser | null
  /** Called from the Sign out button (authenticated state only). */
  onSignOut?: () => void
  className?: string
}

const defaultLinks: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/services" },
]

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

/**
 * Reusable site navbar (matches the Salora reference design):
 * logo left · links centered · Sign In / Sign Up right.
 * Drop `<Navbar />` into the root layout once and it appears on every page.
 */
export function Navbar({
  links = defaultLinks,
  logoHref = "/",
  signInHref = "/sign-in",
  signUpHref = "/sign-up",
  user = null,
  onSignOut,
  className,
}: NavbarProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeMobile = () => setMobileOpen(false)

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-[0_1px_3px_rgba(16,24,40,0.04)]",
        className,
      )}
    >
      <div className="grid h-14 w-full grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-8">
        {/* Left: logo */}
        <div className="flex items-center justify-start">
          <Logo href={logoHref} />
        </div>

        {/* Center: links */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = isActive(pathname, link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-14 items-center text-[15px] font-medium whitespace-nowrap transition-colors",
                  active ? "text-[#005f54]" : "text-[#667085] hover:text-[#101828]",
                )}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#005f54]"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right: auth actions */}
        <div className="flex items-center justify-end">
          {user ? (
            <div className="hidden items-center gap-4 md:flex">
              <span
                className="flex items-center gap-2.5 text-sm font-medium text-[#101828]"
                title={user.email}
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-[#005f54] text-sm font-semibold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-36 truncate">{user.name}</span>
              </span>
              <Button
                type="button"
                variant="ghost"
                onClick={onSignOut}
                className="gap-1.5 rounded-full text-[15px] font-medium text-gray-600 hover:text-[#005f54]"
              >
                <LogOut aria-hidden="true" />
                Sign Out
              </Button>
            </div>
          ) : (
            <div className="hidden items-center gap-6 md:flex">
              <Link
                href={signInHref}
                className="text-[15px] font-semibold whitespace-nowrap text-[#101828] transition-colors hover:text-[#005f54]"
              >
                Sign In
              </Link>
              <Link
                href={signUpHref}
                className="inline-flex h-9 items-center justify-center rounded-full bg-[#005f54] px-5 text-[15px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#01483f]"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-lg text-[#101828] transition-colors hover:bg-gray-100 md:hidden"
          >
            {mobileOpen ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-gray-100 bg-white px-5 pt-2 pb-5 md:hidden"
        >
          <div className="flex flex-col">
            {links.map((link) => {
              const active = isActive(pathname, link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "border-b border-gray-50 py-3 text-[15px] font-medium",
                    active ? "text-[#005f54]" : "text-gray-600",
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {user ? (
            <div className="mt-4 flex items-center justify-between gap-4">
              <span className="flex items-center gap-2.5 text-sm font-medium text-[#101828]">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#005f54] text-sm font-semibold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-44 truncate">{user.name}</span>
              </span>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  closeMobile()
                  onSignOut?.()
                }}
                className="gap-1.5 rounded-full font-medium text-gray-600"
              >
                <LogOut aria-hidden="true" />
                Sign Out
              </Button>
            </div>
          ) : (
            <div className="mt-4 flex items-center gap-3">
              <Link
                href={signInHref}
                onClick={closeMobile}
                className={buttonVariants({
                  variant: "outline",
                  className: "h-10 flex-1 rounded-full text-[15px] font-semibold",
                })}
              >
                Sign In
              </Link>
              <Link
                href={signUpHref}
                onClick={closeMobile}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#005f54] text-[15px] font-semibold text-white transition-colors hover:bg-[#01483f]"
              >
                Sign Up
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  )
}
