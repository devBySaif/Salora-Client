import { AdminPageHeader } from "@/components/admin/admin-page-header"
import { AppointmentsTable } from "@/components/admin/appointments-table"

export default function AdminAppointmentsPage() {
  return (
    <>
      <AdminPageHeader title="Manage Appointments" />
      <div className="p-6 sm:p-8">
        <AppointmentsTable />
      </div>
    </>
  )
}
