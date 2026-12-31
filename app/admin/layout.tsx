import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"
import { AdminShell } from "@/components/admin/admin-shell"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session || session.user.isBlocked) redirect("/sign-in")
  if (session.user.role !== "admin") redirect("/customer")

  return <AdminShell>{children}</AdminShell>
}
