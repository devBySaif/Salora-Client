import Link from "next/link"
import { Plus } from "lucide-react"

import {
  AdminTable,
  AdminTableBody,
  AdminTableCell,
  AdminTableHead,
  AdminTableHeader,
  AdminTableRow,
} from "@/components/admin/data-table"
import { StatusBadge } from "@/components/admin/status-badge"

const appointments = [
  {
    service: "Haircut & Beard Combo",
    date: "Jan 06, 2027 · 02:00 PM",
    price: "$18.00",
    status: "Confirmed",
    payment: "Unpaid",
    requested: "Jan 02, 2027",
    action: "Pay",
  },
  {
    service: "Classic Haircut",
    date: "Jan 08, 2027 · 11:30 AM",
    price: "$12.00",
    status: "Pending",
    payment: "Unpaid",
    requested: "Jan 02, 2027",
    action: "Cancel",
  },
  {
    service: "Hot Towel Shave",
    date: "Dec 28, 2026 · 04:00 PM",
    price: "$10.00",
    status: "Confirmed",
    payment: "Paid",
    requested: "Dec 25, 2026",
    action: "View",
  },
  {
    service: "Groom Package",
    date: "Dec 20, 2026 · 12:30 PM",
    price: "$45.00",
    status: "Cancelled",
    payment: "Unpaid",
    requested: "Dec 15, 2026",
    action: "Rebook",
  },
]

export default function CustomerAppointmentsPage() {
  return (
    <>
      <header className="flex min-h-[56px] items-center justify-between border-b border-[#EAECF0] bg-white px-6 py-3 sm:px-8">
        <h1 className="text-base font-semibold tracking-tight text-[#101828]">
          My Appointments
        </h1>
        <Link
          href="/#categories"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0F6258] px-4 py-2 text-xs font-medium text-white hover:bg-[#0B4D45]"
        >
          <Plus className="h-3.5 w-3.5" />
          New Request
        </Link>
      </header>

      <div className="p-6 sm:p-8">
        <AdminTable>
          <AdminTableHeader>
            <AdminTableHead>Service</AdminTableHead>
            <AdminTableHead>Date &amp; Time</AdminTableHead>
            <AdminTableHead>Price</AdminTableHead>
            <AdminTableHead>Appointment</AdminTableHead>
            <AdminTableHead>Payment</AdminTableHead>
            <AdminTableHead>Requested</AdminTableHead>
            <AdminTableHead className="text-right">Action</AdminTableHead>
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
                <AdminTableCell className="font-medium text-[#101828]">
                  {appointment.price}
                </AdminTableCell>
                <AdminTableCell>
                  <StatusBadge
                    variant={
                      appointment.status === "Confirmed"
                        ? "success"
                        : appointment.status === "Pending"
                          ? "warning"
                          : "danger"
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
                <AdminTableCell className="text-xs text-[#667085]">
                  {appointment.requested}
                </AdminTableCell>
                <AdminTableCell className="text-right">
                  <button
                    type="button"
                    className="rounded-full bg-[#E6F4F1] px-3 py-1.5 text-[10px] font-medium text-[#0F6258]"
                  >
                    {appointment.action}
                  </button>
                </AdminTableCell>
              </AdminTableRow>
            ))}
          </AdminTableBody>
        </AdminTable>
      </div>
    </>
  )
}
