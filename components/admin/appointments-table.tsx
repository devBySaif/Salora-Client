"use client"

import { useCallback, useEffect, useState } from "react"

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
  type AppointmentStatus,
  type PaymentStatus,
} from "@/lib/admin-data"
import { useToast } from "@/components/toast-provider"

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
  const toast = useToast()
  const [appointments, setAppointments] = useState<Array<{
    id: string
    customer: string
    email: string
    service: string
    price: number
    dateTime: string
    note: string
    status: AppointmentStatus
    payment: PaymentStatus
  }>>([])
  const [loading, setLoading] = useState(true)

  const fetchAppointments = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"}/api/appointments/admin/all`,
        { credentials: "include" },
      )
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Failed to load")
      setAppointments(
        result.map((item: {
          _id: string
          customer?: { name?: string; email?: string }
          service?: { serviceName?: string; price?: number }
          appointmentDate?: string
          timeSlot?: string
          message?: string
          status?: string
          paymentStatus?: string
        }) => ({
          id: String(item._id),
          customer: item.customer?.name || "Customer",
          email: item.customer?.email || "",
          service: item.service?.serviceName || "Service unavailable",
          price: Number(item.service?.price ?? 0),
          dateTime: `${item.appointmentDate || ""} · ${item.timeSlot || ""}`,
          note: item.message || "",
          status:
            item.status === "confirmed"
              ? "Confirmed"
              : item.status === "cancelled"
                ? "Cancelled"
                : "Pending",
          payment:
            item.paymentStatus === "paid"
              ? "Paid"
              : item.paymentStatus === "failed"
                ? "Failed"
                : "Unpaid",
        })),
      )
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load")
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => {
    fetchAppointments()
  }, [fetchAppointments])

  const updateStatus = async (id: string, status: AppointmentStatus) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"}/api/appointments/${id}/admin-status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: status.toLowerCase(),
          }),
        },
      )
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Update failed")
      toast.success(`Appointment ${status.toLowerCase()}.`)
      await fetchAppointments()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Update failed")
    }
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
        {loading && (
          <AdminTableRow>
            <AdminTableCell>Loading appointments...</AdminTableCell>
          </AdminTableRow>
        )}
        {!loading && appointments.length === 0 && (
          <AdminTableRow>
            <AdminTableCell>No appointments.</AdminTableCell>
          </AdminTableRow>
        )}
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
