import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth, ensureMongoConnected } from "@/lib/auth"
import { CustomerShell } from "@/components/customer/customer-shell"

export const metadata = {
  title: "Salora | Customer Dashboard",
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
}

export const dynamic = "force-dynamic"

export default async function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  let session = null
  try {
    await ensureMongoConnected()
    session = await auth.api.getSession({ headers: await headers() })
  } catch (error) {
    console.error("[CustomerLayout] Failed to get session:", error)
    redirect("/sign-in")
  }

  if (!session || session.user.isBlocked) redirect("/sign-in")
  if (session.user.role === "admin") redirect("/admin")

  return <CustomerShell>{children}</CustomerShell>
}
