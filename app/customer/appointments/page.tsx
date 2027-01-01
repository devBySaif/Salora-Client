"use client"

import Link from "next/link"
import { Plus } from "lucide-react"
import { useCallback, useEffect, useState } from "react"

import {
  AdminTable,
  AdminTableBody,
  AdminTableCell,
  AdminTableHead,
  AdminTableHeader,
  AdminTableRow,
} from "@/components/admin/data-table"
import { StatusBadge } from "@/components/admin/status-badge"
import { useToast } from "@/components/toast-provider"
import { authFetch } from "@/lib/auth-client"

type Appointment = {
  _id: string
  appointmentDate: string
  timeSlot: string
  status: string
  paymentStatus: string
  servicePrice: number
  createdAt: string
  service?: { serviceName?: string; category?: string }
}

const serverUrl =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"

export default function CustomerAppointmentsPage() {
  const toast = useToast()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  const fetchAppointments = useCallback(async () => {
    setLoading(true)
    try {
      const response = await authFetch(`${serverUrl}/api/appointments/customer`)
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Failed to load")
      setAppointments(result)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load")
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => {
    fetchAppointments()
  }, [fetchAppointments])

  const cancelAppointment = async (id: string) => {
    try {
      const response = await authFetch(
        `${serverUrl}/api/appointments/${id}/customer-cancel`,
        { method: "PATCH" },
      )
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Cancel failed")
      toast.success("Appointment cancelled.")
      await fetchAppointments()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Cancel failed")
    }

  }

  const payAppointment = async (id: string) => {
    try {
      const response = await authFetch(
        `${serverUrl}/api/payments/create-checkout-session`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ appointmentId: id }),
        },
      )
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Checkout failed")
      window.location.assign(result.url)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Checkout failed")
    }
  }

  return (
    <>
      <header className="flex min-h-[56px] items-center justify-between border-b border-[#EAECF0] bg-white px-6 py-3 sm:px-8">
        <h1 className="text-base font-semibold tracking-tight text-[#101828]">
          My Appointments
        </h1>
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0F6258] px-4 py-2 text-xs font-medium text-white"
        >
          <Plus className="h-3.5 w-3.5" />
          New Request
        </Link>
      </header>

      <div className="p-6 sm:p-8">
        {loading && <p className="text-sm text-[#667085]">Loading appointments...</p>}
        {!loading && appointments.length === 0 && (
          <p className="text-sm text-[#667085]">No appointments.</p>
        )}
        {!loading && appointments.length > 0 && (
          <AdminTable>
            <AdminTableHeader>
              <AdminTableHead>Service</AdminTableHead>
              <AdminTableHead>Date &amp; Time</AdminTableHead>
              <AdminTableHead>Price</AdminTableHead>
              <AdminTableHead>Appointment</AdminTableHead>
              <AdminTableHead>Payment</AdminTableHead>
              <AdminTableHead>Pay</AdminTableHead>
              <AdminTableHead>Requested</AdminTableHead>
              <AdminTableHead className="text-right">Action</AdminTableHead>
            </AdminTableHeader>
            <AdminTableBody>
              {appointments.map((appointment) => (
                <AdminTableRow key={appointment._id}>
                  <AdminTableCell className="font-medium text-[#101828]">
                    {appointment.service?.serviceName || "Service unavailable"}
                  </AdminTableCell>
                  <AdminTableCell className="text-xs text-[#667085]">
                    {appointment.appointmentDate} · {appointment.timeSlot}
                  </AdminTableCell>
                  <AdminTableCell className="font-medium">
                    ${Number(appointment.servicePrice).toFixed(2)}
                  </AdminTableCell>
                  <AdminTableCell>
                    <StatusBadge
                      variant={
                        appointment.status === "confirmed"
                          ? "success"
                          : appointment.status === "pending"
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
                        appointment.paymentStatus === "paid"
                          ? "success"
                          : "warning"
                      }
                    >
                      {appointment.paymentStatus}
                    </StatusBadge>
                  </AdminTableCell>
                  <AdminTableCell className="text-center">
                    {appointment.status === "confirmed" &&
                    appointment.paymentStatus === "unpaid" ? (
                      <button
                        type="button"
                        onClick={() => payAppointment(appointment._id)}
                        className="cursor-pointer rounded-full bg-[#0F6258] px-3 py-1.5 text-[10px] font-medium text-white"
                      >
                        Pay Now
                      </button>
                    ) : (
                      <span className="text-[#98A2B3]">—</span>
                    )}
                  </AdminTableCell>
                  <AdminTableCell className="text-xs text-[#667085]">
                    {new Date(appointment.createdAt).toLocaleDateString()}
                  </AdminTableCell>
                  <AdminTableCell className="text-right">
                    {appointment.status === "pending" && (
                      <button
                        type="button"
                        onClick={() => cancelAppointment(appointment._id)}
                        className="rounded-full bg-[#FEE4E2] px-3 py-1.5 text-[10px] font-medium text-[#B42318]"
                      >
                        Cancel
                      </button>
                    )}
                  </AdminTableCell>
                </AdminTableRow>
              ))}
            </AdminTableBody>
          </AdminTable>
        )}
      </div>
    </>
  )
}
