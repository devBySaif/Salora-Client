"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ChevronDown, LayoutDashboard, LogOut, Menu, X } from "lucide-react"

import { Logo } from "@/components/logo"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button, buttonVariants } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

export type NavLinkItem = {
  label: string
  href: string
}

export type NavbarUser = {
  name: string
  email?: string
  image?: string | null
  role?: string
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
  { label: "Category", href: "/#categories" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "About Us", href: "/#about" },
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
  user,
  onSignOut,
  className,
}: NavbarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)
  const session = authClient.useSession()

  const closeMobile = () => setMobileOpen(false)
  const sessionUser = session.data?.user
  const resolvedUser =
    user === undefined
      ? sessionUser
        ? {
            name: sessionUser.name,
            email: sessionUser.email,
            image: sessionUser.image,
            role: sessionUser.role,
          }
        : null
      : user

  const handleSignOut = async () => {
    if (onSignOut) {
      onSignOut()
      return
    }
    await fetch("/api/auth/sign-out", {
      method: "POST",
      credentials: "include",
      headers: { Origin: window.location.origin },
    }).catch(() => undefined)
    setProfileOpen(false)
    sessionStorage.setItem("salora_auth_message", "Logged out.")
    router.push("/sign-in")
    window.location.assign("/sign-in")
  }

  useEffect(() => {
    if (!profileOpen) return

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false)
      }
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileOpen(false)
    }

    document.addEventListener("mousedown", closeOnOutsideClick)
    document.addEventListener("keydown", closeOnEscape)

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick)
      document.removeEventListener("keydown", closeOnEscape)
    }
  }, [profileOpen])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-[0_1px_3px_rgba(16,24,40,0.04)]",
        className,
      )}
    >
      <div className="grid h-14 w-full grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:px-8">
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
          {resolvedUser ? (
            <div
              ref={profileRef}
              className="relative hidden items-center gap-4 md:flex"
            >
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2.5 text-sm font-medium text-[#101828]"
                title={resolvedUser.email}
              >
                <Avatar>
                  {resolvedUser.image && (
                    <AvatarImage src={resolvedUser.image} alt="" />
                  )}
                  <AvatarFallback>
                    {resolvedUser.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="max-w-36 truncate">{resolvedUser.name}</span>
                <ChevronDown aria-hidden="true" className="size-4 text-[#667085]" />
              </button>

              {profileOpen && (
                <div
                  role="menu"
                  className="profile-menu absolute top-12 right-0 w-44 rounded-xl border border-[#e4e7ec] bg-white p-1.5 shadow-lg"
                >
                  <Link
                    href={resolvedUser.role === "admin" ? "/admin" : "/customer"}
                    role="menuitem"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#344054] hover:bg-[#f4f7f6]"
                  >
                    <LayoutDashboard aria-hidden="true" className="size-4" />
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#b42318] hover:bg-[#fef3f2]"
                  >
                    <LogOut aria-hidden="true" className="size-4" />
                    Logout
                  </button>
                </div>
              )}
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

          {resolvedUser ? (
            <div className="mt-4 flex flex-col gap-3">
              <span className="flex items-center gap-2.5 text-sm font-medium text-[#101828]">
                <Avatar>
                  {resolvedUser.image && (
                    <AvatarImage src={resolvedUser.image} alt="" />
                  )}
                  <AvatarFallback>
                    {resolvedUser.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="max-w-44 truncate">{resolvedUser.name}</span>
              </span>
              <div className="flex items-center gap-3">
                <Link
                  href={resolvedUser.role === "admin" ? "/admin" : "/customer"}
                  onClick={closeMobile}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full border border-[#dfe5e3] text-sm font-medium text-[#344054]"
                >
                  <LayoutDashboard aria-hidden="true" className="size-4" />
                  Dashboard
                </Link>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    closeMobile()
                    handleSignOut()
                  }}
                  className="h-10 flex-1 gap-2 rounded-full font-medium text-[#b42318]"
                >
                  <LogOut aria-hidden="true" />
                  Logout
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex items-center gap-3">
              <Link
                href={signInHref}
                onClick={closeMobile}
                className={buttonVariants({
                  variant: "outline",
                  className: "h-10 flex-1 rounded-full border-[#dfe5e3] bg-white text-[15px] font-semibold text-[#101828] hover:bg-gray-50",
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
