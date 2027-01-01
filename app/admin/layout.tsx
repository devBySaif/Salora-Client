import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth, ensureMongoConnected } from "@/lib/auth"
import { AdminShell } from "@/components/admin/admin-shell"

export const metadata = {
  title: "Salora | Admin Dashboard",
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
}

export const dynamic = "force-dynamic"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  let session = null
  try {
    await ensureMongoConnected()
    session = await auth.api.getSession({ headers: await headers() })
  } catch (error) {
    console.error("[AdminLayout] Failed to get session:", error)
    redirect("/sign-in")
  }

  if (!session || session.user.isBlocked) redirect("/sign-in")
  if (session.user.role !== "admin") redirect("/customer")

  return <AdminShell>{children}</AdminShell>
}
