"use client"

import { useState } from "react"

import { ActionPill } from "@/components/admin/action-pill"
import {
  AdminTable,
  AdminTableBody,
  AdminTableCell,
  AdminTableHead,
  AdminTableHeader,
  AdminTableRow,
} from "@/components/admin/data-table"
import {
  StatusBadge,
  type StatusBadgeVariant,
} from "@/components/admin/status-badge"
import {
  INITIAL_APPOINTMENTS,
  type AdminAppointment,
  type AppointmentStatus,
  type PaymentStatus,
} from "@/lib/admin-data"

const appointmentVariant: Record<AppointmentStatus, StatusBadgeVariant> = {
  Pending: "warning",
  Confirmed: "success",
  Cancelled: "danger",
}

const paymentVariant: Record<PaymentStatus, StatusBadgeVariant> = {
  Paid: "success",
  Unpaid: "neutral",
  Failed: "danger",
}

export function AppointmentsTable() {
  const [appointments, setAppointments] =
    useState<AdminAppointment[]>(INITIAL_APPOINTMENTS)

  const updateStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    )
  }

  return (
    <AdminTable>
      <AdminTableHeader>
        <AdminTableHead>Customer</AdminTableHead>
        <AdminTableHead>Service</AdminTableHead>
        <AdminTableHead>Date &amp; Time</AdminTableHead>
        <AdminTableHead>Note</AdminTableHead>
        <AdminTableHead>Status</AdminTableHead>
        <AdminTableHead>Payment</AdminTableHead>
        <AdminTableHead className="text-right">Actions</AdminTableHead>
      </AdminTableHeader>
      <AdminTableBody>
        {appointments.map((item) => (
          <AdminTableRow key={item.id}>
            <AdminTableCell>
              <p className="font-medium text-[#101828]">{item.customer}</p>
              <p className="text-xs text-[#667085]">{item.email}</p>
            </AdminTableCell>
            <AdminTableCell>
              <p className="font-medium text-[#101828]">{item.service}</p>
              <p className="text-xs text-[#667085]">
                ${item.price.toFixed(2)}
              </p>
            </AdminTableCell>
            <AdminTableCell className="max-w-[140px] text-xs leading-relaxed text-[#667085]">
              {item.dateTime}
            </AdminTableCell>
            <AdminTableCell className="max-w-[160px] text-xs leading-relaxed text-[#475467]">
              {item.note}
            </AdminTableCell>
            <AdminTableCell>
              <StatusBadge variant={appointmentVariant[item.status]}>
                {item.status}
              </StatusBadge>
            </AdminTableCell>
            <AdminTableCell>
              <StatusBadge variant={paymentVariant[item.payment]}>
                {item.payment}
              </StatusBadge>
            </AdminTableCell>
            <AdminTableCell>
              <div className="flex items-center justify-end gap-2">
                {item.status === "Pending" && (
                  <ActionPill
                    onClick={() => updateStatus(item.id, "Confirmed")}
                  >
                    Confirm
                  </ActionPill>
                )}
                {item.status !== "Cancelled" && (
                  <ActionPill
                    variant="danger"
                    onClick={() => updateStatus(item.id, "Cancelled")}
                  >
                    Cancel
                  </ActionPill>
                )}
              </div>
            </AdminTableCell>
          </AdminTableRow>
        ))}
      </AdminTableBody>
    </AdminTable>
  )
}
