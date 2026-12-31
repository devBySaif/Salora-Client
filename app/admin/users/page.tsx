import { AdminPageHeader } from "@/components/admin/admin-page-header"
import { UsersTable } from "@/components/admin/users-table"

export default function AdminUsersPage() {
  return (
    <>
      <AdminPageHeader title="Manage Registered Customers" />
      <div className="p-6 sm:p-8">
        <UsersTable />
      </div>
    </>
  )
}
