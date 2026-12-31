import Link from "next/link"
import {
  Banknote,
  Calendar,
  CheckCircle2,
  Clock3,
  ListChecks,
  Plus,
} from "lucide-react"

import {
  AdminTable,
  AdminTableBody,
  AdminTableCell,
  AdminTableHead,
  AdminTableHeader,
  AdminTableRow,
} from "@/components/admin/data-table"
import { StatusBadge } from "@/components/admin/status-badge"

const stats = [
  { label: "Total Requests", value: 6, icon: ListChecks },
  { label: "Pending", value: 2, icon: Clock3 },
  { label: "Confirmed", value: 3, icon: CheckCircle2 },
  { label: "Cancelled", value: 1, icon: Calendar },
]

const appointments = [
  {
    service: "Haircut & Beard Combo",
    date: "Jan 06, 2027 · 02:00 PM",
    status: "Confirmed",
    payment: "Unpaid",
    price: "$18.00",
  },
  {
    service: "Classic Haircut",
    date: "Jan 08, 2027 · 11:30 AM",
    status: "Pending",
    payment: "Unpaid",
    price: "$12.00",
  },
  {
    service: "Hot Towel Shave",
    date: "Dec 28, 2026 · 04:00 PM",
    status: "Confirmed",
    payment: "Paid",
    price: "$10.00",
  },
]

export default function CustomerOverviewPage() {
  return (
    <>
      <header className="flex min-h-[56px] items-center justify-between border-b border-[#EAECF0] bg-white px-6 py-3 sm:px-8">
        <h1 className="text-base font-semibold tracking-tight text-[#101828]">
          Customer Overview
        </h1>
        <Link
          href="/#categories"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0F6258] px-4 py-2 text-xs font-medium text-white hover:bg-[#0B4D45]"
        >
          <Plus className="h-3.5 w-3.5" />
          Book New Service
        </Link>
      </header>

      <div className="p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="rounded-xl border border-[#EAECF0] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
            >
              <div className="flex items-start justify-between">
                <p className="text-[10px] font-medium text-[#667085]">{label}</p>
                <Icon className="h-4 w-4 text-[#0F6258]" strokeWidth={1.8} />
              </div>
              <p className="font-playfair mt-2 text-[24px] font-bold text-[#101828]">
                {value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-[#D8EDE9] bg-[#E8F5F2] px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0F6258] text-white">
              <Banknote className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#101828]">
                1 confirmed appointment awaits payment
              </p>
              <p className="mt-0.5 text-[10px] text-[#667085]">
                Haircut &amp; Beard Combo · Jan 06, 2027 · 02:00 PM
              </p>
            </div>
          </div>
          <button
            type="button"
            className="rounded-full bg-[#0F6258] px-4 py-2 text-[10px] font-medium text-white hover:bg-[#0B4D45]"
          >
            Pay Now
          </button>
        </div>

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-playfair text-xl font-bold text-[#101828]">
              Recent appointments
            </h2>
            <Link
              href="/customer/appointments"
              className="text-xs font-medium text-[#0F6258]"
            >
              View all
            </Link>
          </div>

          <AdminTable>
            <AdminTableHeader>
              <AdminTableHead>Service</AdminTableHead>
              <AdminTableHead>Date &amp; Time</AdminTableHead>
              <AdminTableHead>Status</AdminTableHead>
              <AdminTableHead>Payment</AdminTableHead>
              <AdminTableHead className="text-right">Price</AdminTableHead>
            </AdminTableHeader>
            <AdminTableBody>
              {appointments.map((appointment) => (
                <AdminTableRow key={appointment.service}>
                  <AdminTableCell className="font-medium text-[#101828]">
                    {appointment.service}
                  </AdminTableCell>
                  <AdminTableCell className="text-xs text-[#667085]">
                    {appointment.date}
                  </AdminTableCell>
                  <AdminTableCell>
                    <StatusBadge
                      variant={
                        appointment.status === "Confirmed"
                          ? "success"
                          : "warning"
                      }
                    >
                      {appointment.status}
                    </StatusBadge>
                  </AdminTableCell>
                  <AdminTableCell>
                    <StatusBadge
                      variant={
                        appointment.payment === "Paid" ? "success" : "warning"
                      }
                    >
                      {appointment.payment}
                    </StatusBadge>
                  </AdminTableCell>
                  <AdminTableCell className="text-right font-medium text-[#101828]">
                    {appointment.price}
                  </AdminTableCell>
                </AdminTableRow>
              ))}
            </AdminTableBody>
          </AdminTable>
        </section>
      </div>
    </>
  )
}
