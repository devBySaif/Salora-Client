import {
  AdminTable,
  AdminTableBody,
  AdminTableCell,
  AdminTableHead,
  AdminTableHeader,
  AdminTableRow,
} from "@/components/admin/data-table"
import { StatusBadge } from "@/components/admin/status-badge"
import { INITIAL_TRANSACTIONS } from "@/lib/admin-data"

export function TransactionsTable() {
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
        {INITIAL_TRANSACTIONS.map((txn) => (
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
