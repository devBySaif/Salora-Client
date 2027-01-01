"use client"

import Link from "next/link"
import {
  Banknote,
  Calendar,
  CheckCircle2,
  Clock3,
  ListChecks,
  Plus,
} from "lucide-react"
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
  id: string
  service: string
  date: string
  status: string
  payment: string
  price: string
}

export default function CustomerOverviewPage() {
  const toast = useToast()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const serverUrl =
    process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"

  const fetchAppointments = useCallback(async () => {
    try {
      const response = await authFetch(`${serverUrl}/api/appointments/customer`)
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Failed to load")
      setAppointments(
        result.map((item: {
          _id: string
          appointmentDate: string
          timeSlot: string
          status: string
          paymentStatus: string
          servicePrice: number
          service?: { serviceName?: string }
        }) => ({
          id: item._id,
          service: item.service?.serviceName || "Service unavailable",
          date: `${item.appointmentDate} · ${item.timeSlot}`,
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
          price: `$${Number(item.servicePrice).toFixed(2)}`,
        })),
      )
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load")
    } finally {
      setLoading(false)
    }
  }, [serverUrl, toast])

  useEffect(() => {
    fetchAppointments()
  }, [fetchAppointments])

  const stats = [
    { label: "Total Requests", value: appointments.length, icon: ListChecks },
    {
      label: "Pending",
      value: appointments.filter((item) => item.status === "Pending").length,
      icon: Clock3,
    },
    {
      label: "Confirmed",
      value: appointments.filter((item) => item.status === "Confirmed").length,
      icon: CheckCircle2,
    },
    {
      label: "Cancelled",
      value: appointments.filter((item) => item.status === "Cancelled").length,
      icon: Calendar,
    },
  ]
  const unpaidConfirmed = appointments.find(
    (item) => item.status === "Confirmed" && item.payment === "Unpaid",
  )

  const payNow = async () => {
    if (!unpaidConfirmed) return
    try {
      const response = await authFetch(
        `${serverUrl}/api/payments/create-checkout-session`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ appointmentId: unpaidConfirmed.id }),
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
              className="interactive-card rounded-xl border border-[#EAECF0] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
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
            <p className="text-xs font-semibold text-[#101828]">
              {unpaidConfirmed
                ? `${unpaidConfirmed.service} awaits payment`
                : "Confirmed appointments awaiting payment will appear here."}
            </p>
          </div>
          <button
            type="button"
            onClick={payNow}
            disabled={!unpaidConfirmed}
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

          {loading && (
            <p className="mb-3 text-[11px] text-[#667085]">
              Loading appointments...
            </p>
          )}
          {!loading && appointments.length === 0 && (
            <p className="mb-3 text-[11px] text-[#667085]">
              No recent appointments.
            </p>
          )}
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
