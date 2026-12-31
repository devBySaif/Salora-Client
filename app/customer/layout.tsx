import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"
import { CustomerShell } from "@/components/customer/customer-shell"

export default async function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session || session.user.isBlocked) redirect("/sign-in")
  if (session.user.role === "admin") redirect("/admin")

  return <CustomerShell>{children}</CustomerShell>
}
