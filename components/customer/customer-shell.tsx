"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Calendar,
  LayoutGrid,
  LogOut,
  Menu,
  Scissors,
  User,
  X,
} from "lucide-react"

import { Logo } from "@/components/logo"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/customer", label: "Overview", icon: LayoutGrid, exact: true },
  {
    href: "/customer/appointments",
    label: "My Appointments",
    icon: Calendar,
  },
  { href: "/customer/profile", label: "My Profile", icon: User },
]

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const session = authClient.useSession()
  useEffect(() => {
    const refreshProfile = () => session.refetch()
    window.addEventListener("salora-profile-updated", refreshProfile)
    return () =>
      window.removeEventListener("salora-profile-updated", refreshProfile)
  }, [session])
  const user = session.data?.user
  const profileName = user?.name || "Customer"
  const profileInitial = profileName.charAt(0).toUpperCase()

  const handleLogout = async () => {
    await fetch("/api/auth/sign-out", {
      method: "POST",
      credentials: "include",
      headers: { Origin: window.location.origin },
    }).catch(() => undefined)
    onNavigate?.()
    window.location.assign("/sign-in")
  }

  return (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        <div className="flex h-[68px] items-center justify-between px-5">
          <Logo href="/customer" />
          {onNavigate && (
            <button
              type="button"
              onClick={onNavigate}
              aria-label="Close menu"
              className="rounded-lg p-1.5 text-[#475467] hover:bg-[#F4F7F6] lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <nav className="mt-2 space-y-1 px-3" aria-label="Customer navigation">
          {navItems.map(({ href, label, icon: Icon, exact }) => {
            const active = exact
              ? pathname === href
              : pathname === href || pathname.startsWith(`${href}/`)

            return (
              <Link
                key={href}
                href={href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm leading-snug transition-colors",
                  active
                    ? "bg-[#E6F4F1] font-medium text-[#0F6258]"
                    : "text-[#475467] hover:bg-[#F4F7F6] hover:text-[#101828]",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                <span>{label}</span>
              </Link>
            )
          })}

          <Link
            href="/#categories"
            onClick={onNavigate}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#475467] transition-colors hover:bg-[#F4F7F6] hover:text-[#101828]"
          >
            <Scissors className="h-4 w-4 shrink-0" strokeWidth={1.8} />
            <span>Browse Services</span>
          </Link>
        </nav>
      </div>

      <div className="border-t border-[#EAECF0] p-4">
        <div className="flex items-center gap-3 px-1">
          <Avatar className="size-9">
            {user?.image && <AvatarImage src={user.image} alt="" />}
            <AvatarFallback className="bg-[#e5f3f0] text-xs text-[#168477]">
              {profileInitial}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#101828]">
              {profileName}
            </p>
            <p className="truncate text-xs text-[#667085]">Customer</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-4 flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-[#B42318] transition-colors hover:bg-[#FEF3F2]"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.8} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}

export function CustomerShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-[#F7FAF9] text-[#101828]">
      <aside className="sticky top-0 hidden h-screen w-[190px] shrink-0 border-r border-[#EAECF0] bg-white lg:block">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#101828]/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-[260px] max-w-[82vw] border-r border-[#EAECF0] bg-white shadow-xl">
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 items-center justify-between border-b border-[#EAECF0] bg-white px-4 lg:hidden">
          <Logo href="/customer" />
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="rounded-lg p-2 text-[#475467] hover:bg-[#F4F7F6]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
