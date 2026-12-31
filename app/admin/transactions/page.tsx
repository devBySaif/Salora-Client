import { AdminPageHeader } from "@/components/admin/admin-page-header"
import { TransactionsTable } from "@/components/admin/transactions-table"

export default function AdminTransactionsPage() {
  return (
    <>
      <AdminPageHeader
        title="Stripe Payment Transactions"
        action={
          <p className="text-xs text-[#667085]">
            Updated automatically via verified Stripe webhooks
          </p>
        }
      />
      <div className="p-6 sm:p-8">
        <TransactionsTable />
      </div>
    </>
  )
}
