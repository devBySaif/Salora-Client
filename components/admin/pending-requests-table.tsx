"use client"

import { useState } from "react"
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
  INITIAL_PENDING_REQUESTS,
  type PendingRequest,
} from "@/lib/admin-data"

export function PendingRequestsTable() {
  const [requests, setRequests] = useState<PendingRequest[]>(
    INITIAL_PENDING_REQUESTS
  )

  const handleConfirm = (id: string) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Confirmed" } : item
      )
    )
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
