import Link from "next/link"
import {
  Banknote,
  Calendar,
  Clock3,
  ListChecks,
} from "lucide-react"

import { AdminPageHeader } from "@/components/admin/admin-page-header"
import { PendingRequestsTable } from "@/components/admin/pending-requests-table"
import { StatCard } from "@/components/admin/stat-card"

const OVERVIEW_STATS = [
  {
    label: "Pending requests",
    value: 142,
    icon: ListChecks,
    iconClassName: "text-[#0F6258]",
  },
  {
    label: "Today’s bookings",
    value: 9,
    icon: Clock3,
    iconClassName: "text-[#D97706]",
  },
  {
    label: "Total bookings",
    value: 64,
    icon: Calendar,
    iconClassName: "text-[#344054]",
  },
  {
    label: "Revenue",
    value: "$1,180",
    icon: Banknote,
    iconClassName: "text-[#15803D]",
  },
]

export default function AdminOverviewPage() {
  return (
    <>
      <AdminPageHeader
        title="Admin Dashboard — Overview"
        action={
          <Link
            href="/admin/profile"
            className="inline-flex items-center rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-medium text-[#0F6258]"
          >
            Admin
          </Link>
        }
      />

      <div className="p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {OVERVIEW_STATS.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              icon={stat.icon}
              iconClassName={stat.iconClassName}
            />
          ))}
        </div>

        <PendingRequestsTable />
      </div>
    </>
  )
}
