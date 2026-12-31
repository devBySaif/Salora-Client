"use client"

import Link from "next/link"
import {
  Banknote,
  Calendar,
  Clock3,
  ListChecks,
} from "lucide-react"
import { useEffect, useState } from "react"

import { AdminPageHeader } from "@/components/admin/admin-page-header"
import { PendingRequestsTable } from "@/components/admin/pending-requests-table"
import { StatCard } from "@/components/admin/stat-card"

export default function AdminOverviewPage() {
  const [stats, setStats] = useState({
    pending: 0,
    today: 0,
    total: 0,
    revenue: 0,
  })
  const serverUrl =
    process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"

  useEffect(() => {
    const load = async () => {
      try {
        const [appointmentsResponse, servicesResponse] = await Promise.all([
          fetch(`${serverUrl}/api/appointments/admin/all`, {
            credentials: "include",
          }),
          fetch(`${serverUrl}/api/services/admin/all`, {
            credentials: "include",
          }),
        ])
        const appointments = await appointmentsResponse.json()
        const services = await servicesResponse.json()
        if (!appointmentsResponse.ok || !servicesResponse.ok) return
        const today = new Date().toISOString().slice(0, 10)
        setStats({
          pending: appointments.filter(
            (item: { status?: string }) => item.status === "pending",
          ).length,
          today: appointments.filter(
            (item: { appointmentDate?: string }) =>
              item.appointmentDate === today,
          ).length,
          total: appointments.length,
          revenue: appointments
            .filter(
              (item: { paymentStatus?: string }) =>
                item.paymentStatus === "paid",
            )
            .reduce(
              (sum: number, item: { servicePrice?: number }) =>
                sum + Number(item.servicePrice ?? 0),
              0,
            ),
        })
      } catch {
        setStats({ pending: 0, today: 0, total: 0, revenue: 0 })
      }
    }
    load()
  }, [serverUrl])

  const overviewStats = [
    {
      label: "Pending requests",
      value: stats.pending,
      icon: ListChecks,
      iconClassName: "text-[#0F6258]",
    },
    {
      label: "Today’s bookings",
      value: stats.today,
      icon: Clock3,
      iconClassName: "text-[#D97706]",
    },
    {
      label: "Total bookings",
      value: stats.total,
      icon: Calendar,
      iconClassName: "text-[#344054]",
    },
    {
      label: "Revenue",
      value: `$${stats.revenue.toFixed(2)}`,
      icon: Banknote,
      iconClassName: "text-[#15803D]",
    },
  ]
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
          {overviewStats.map((stat) => (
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
