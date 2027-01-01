"use client"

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
import { authFetch } from "@/lib/auth-client"
import { useToast } from "@/components/toast-provider"

export function TransactionsTable() {
  const toast = useToast()
  const [transactions, setTransactions] = useState<Array<{
    id: string
    customer: string
    service: string
    appointmentDate: string
    amount: string
    sessionId: string
    status: "Paid" | "Failed"
    transactionDate: string
  }>>([])
  const [loading, setLoading] = useState(true)
  const serverUrl =
    process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"

  const fetchTransactions = useCallback(async () => {
    setLoading(true)
    try {
      const response = await authFetch(
        `${serverUrl}/api/transactions/admin/all`,
      )
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || "Failed to load")
      setTransactions(
        result.map((item: {
          _id: string
          customer?: { name?: string }
          service?: { serviceName?: string }
          appointmentDate?: string
          amount?: number
          stripeSessionId?: string
          status?: string
          paidAt?: string
        }) => ({
          id: String(item._id),
          customer: item.customer?.name || "Customer",
          service: item.service?.serviceName || "Service",
          appointmentDate: item.appointmentDate || "",
          amount: `$${Number(item.amount || 0).toFixed(2)}`,
          sessionId: item.stripeSessionId || "",
          status: item.status === "paid" ? "Paid" : "Failed",
          transactionDate: item.paidAt
            ? new Date(item.paidAt).toLocaleDateString()
            : "",
        })),
      )
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load")
    } finally {
      setLoading(false)
    }
  }, [serverUrl, toast])

  useEffect(() => {
    fetchTransactions()
  }, [fetchTransactions])

  return (
    <AdminTable>
      <AdminTableHeader>
        <AdminTableHead>Customer</AdminTableHead>
        <AdminTableHead>Related Service</AdminTableHead>
        <AdminTableHead>Appointment Date</AdminTableHead>
        <AdminTableHead>Amount</AdminTableHead>
        <AdminTableHead>Stripe Session ID</AdminTableHead>
        <AdminTableHead>Status</AdminTableHead>
        <AdminTableHead>Transaction Date</AdminTableHead>
      </AdminTableHeader>
      <AdminTableBody>
        {loading && (
          <AdminTableRow>
            <AdminTableCell>Loading transactions...</AdminTableCell>
          </AdminTableRow>
        )}
        {!loading && transactions.length === 0 && (
          <AdminTableRow>
            <AdminTableCell>No transactions.</AdminTableCell>
          </AdminTableRow>
        )}
        {transactions.map((txn) => (
          <AdminTableRow key={txn.id}>
            <AdminTableCell className="font-medium text-[#101828]">
              {txn.customer}
            </AdminTableCell>
            <AdminTableCell className="text-[#475467]">
              {txn.service}
            </AdminTableCell>
            <AdminTableCell className="text-xs text-[#667085] whitespace-nowrap">
              {txn.appointmentDate}
            </AdminTableCell>
            <AdminTableCell className="font-semibold text-[#101828]">
              {txn.amount}
            </AdminTableCell>
            <AdminTableCell className="font-mono text-xs text-[#475467]">
              {txn.sessionId}
            </AdminTableCell>
            <AdminTableCell>
              <StatusBadge
                variant={txn.status === "Paid" ? "success" : "danger"}
              >
                {txn.status}
              </StatusBadge>
            </AdminTableCell>
            <AdminTableCell className="text-xs text-[#667085] whitespace-nowrap">
              {txn.transactionDate}
            </AdminTableCell>
          </AdminTableRow>
        ))}
      </AdminTableBody>
    </AdminTable>
  )
}
