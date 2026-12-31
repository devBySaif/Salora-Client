export type ServiceStatus = "Active" | "Inactive"
export type AppointmentStatus = "Pending" | "Confirmed" | "Cancelled"
export type PaymentStatus = "Paid" | "Unpaid" | "Failed"
export type UserStatus = "Active" | "Blocked"

export type AdminService = {
  id: string
  name: string
  category: string
  price: number
  duration: number
  description: string
  image: string
  status: ServiceStatus
}

export type PendingRequest = {
  id: string
  customer: string
  service: string
  slot: string
  status: AppointmentStatus
}

export type AdminAppointment = {
  id: string
  customer: string
  email: string
  service: string
  price: number
  dateTime: string
  note: string
  status: AppointmentStatus
  payment: PaymentStatus
}

export type AdminUser = {
  id: string
  initial: string
  name: string
  email: string
  role: string
  status: UserStatus
}

export type AdminTransaction = {
  id: string
  customer: string
  service: string
  appointmentDate: string
  amount: string
  sessionId: string
  status: Exclude<PaymentStatus, "Unpaid">
  transactionDate: string
}

export const ADMIN_PROFILE = {
  name: "Admin",
  role: "Admin",
  initial: "A",
}

export const SERVICE_CATEGORIES = [
  "Haircut & Styling",
  "Hair Coloring",
  "Hair Treatment",
  "Facial & Skincare",
  "Makeup",
  "Manicure & Pedicure",
  "Spa & Massage",
] as const

export const INITIAL_SERVICES: AdminService[] = []

export const INITIAL_PENDING_REQUESTS: PendingRequest[] = []

export const INITIAL_APPOINTMENTS: AdminAppointment[] = []

export const INITIAL_USERS: AdminUser[] = []

export const INITIAL_TRANSACTIONS: AdminTransaction[] = []
