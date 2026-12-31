"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"

import { ActionPill } from "@/components/admin/action-pill"
import {
  AdminTable,
  AdminTableBody,
  AdminTableCell,
  AdminTableHead,
  AdminTableHeader,
  AdminTableRow,
} from "@/components/admin/data-table"
import { StatusBadge } from "@/components/admin/status-badge"
import {
  type PendingRequest,
} from "@/lib/admin-data"
import { useToast } from "@/components/toast-provider"

export function PendingRequestsTable() {
  const toast = useToast()
  const [requests, setRequests] = useState<PendingRequest[]>([])
  const [loading, setLoading] = useState(true)
  const serverUrl =
    process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"

  const fetchRequests = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch(`${serverUrl}/api/appointments/admin/all`, {
        credentials: "include",
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Failed to load")
      setRequests(
        result
          .filter((item: { status?: string }) => item.status === "pending")
          .map((item: {
            _id: string
            customer?: { name?: string }
            service?: { serviceName?: string }
            appointmentDate?: string
            timeSlot?: string
          }) => ({
            id: String(item._id),
            customer: item.customer?.name || "Customer",
            service: item.service?.serviceName || "Service",
            slot: `${item.appointmentDate || ""} · ${item.timeSlot || ""}`,
            status: "Pending",
          })),
      )
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load")
    } finally {
      setLoading(false)
    }
  }, [serverUrl, toast])

  useEffect(() => {
    fetchRequests()
  }, [fetchRequests])

  const handleConfirm = async (id: string) => {
    try {
      const response = await fetch(
        `${serverUrl}/api/appointments/${id}/admin-status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "confirmed" }),
        },
      )
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Confirm failed")
      toast.success("Appointment confirmed.")
      await fetchRequests()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Confirm failed")
    }
  }

  return (
    <section className="mt-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-playfair text-2xl font-bold tracking-tight text-[#101828]">
          Pending requests
        </h2>
        <Link
          href="/admin/appointments"
          className="text-xs font-medium text-[#475467] transition-colors hover:text-[#0F6258]"
        >
          Manage all
        </Link>
      </div>

      <AdminTable>
        <AdminTableHeader>
          <AdminTableHead>Customer</AdminTableHead>
          <AdminTableHead>Service</AdminTableHead>
          <AdminTableHead>Slot</AdminTableHead>
          <AdminTableHead>Status</AdminTableHead>
          <AdminTableHead className="text-right">Action</AdminTableHead>
        </AdminTableHeader>
        <AdminTableBody>
          {loading && (
            <AdminTableRow>
              <AdminTableCell>Loading requests...</AdminTableCell>
            </AdminTableRow>
          )}
          {!loading && requests.length === 0 && (
            <AdminTableRow>
              <AdminTableCell>No pending requests.</AdminTableCell>
            </AdminTableRow>
          )}
          {requests.map((request) => (
            <AdminTableRow key={request.id}>
              <AdminTableCell className="font-medium text-[#101828]">
                {request.customer}
              </AdminTableCell>
              <AdminTableCell className="text-[#475467]">
                {request.service}
              </AdminTableCell>
              <AdminTableCell className="text-xs text-[#667085] whitespace-nowrap">
                {request.slot}
              </AdminTableCell>
              <AdminTableCell>
                <StatusBadge
                  variant={
                    request.status === "Confirmed" ? "success" : "warning"
                  }
                >
                  {request.status}
                </StatusBadge>
              </AdminTableCell>
              <AdminTableCell className="text-right">
                {request.status === "Pending" ? (
                  <ActionPill onClick={() => handleConfirm(request.id)}>
                    Confirm
                  </ActionPill>
                ) : (
                  <span className="text-xs font-medium text-[#15803D]">
                    Confirmed
                  </span>
                )}
              </AdminTableCell>
            </AdminTableRow>
          ))}
        </AdminTableBody>
      </AdminTable>
    </section>
  )
}
