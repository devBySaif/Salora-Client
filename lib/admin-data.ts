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
  name: "Tariq Hasan",
  role: "Admin",
  initial: "A",
}

export const SERVICE_CATEGORIES = [
  "Haircut",
  "Shave",
  "Beard",
  "Groom Packages",
  "Skincare",
  "Hair Styling",
  "Kids",
] as const

export const INITIAL_SERVICES: AdminService[] = [
  {
    id: "srv-1",
    name: "Classic Haircut",
    category: "Haircut",
    price: 12,
    duration: 40,
    description:
      "Precision scissor and clipper cut tailored to your face shape, finished with a clean neck shave.",
    image: "/categories/haircut.jpg",
    status: "Active",
  },
  {
    id: "srv-2",
    name: "Hot Towel Shave",
    category: "Shave",
    price: 10,
    duration: 30,
    description:
      "Traditional straight-razor shave with soothing hot towels, rich lather, and cooling aftershave balm.",
    image: "/categories/shave.jpg",
    status: "Active",
  },
  {
    id: "srv-3",
    name: "Royal Groom Package",
    category: "Groom Packages",
    price: 45,
    duration: 120,
    description:
      "Complete grooming session including haircut, beard styling, hot towel facial, and scalp massage.",
    image: "/categories/packages.jpg",
    status: "Inactive",
  },
]

export const INITIAL_PENDING_REQUESTS: PendingRequest[] = [
  {
    id: "req-1",
    customer: "Rahim Uddin",
    service: "Classic Haircut",
    slot: "Jan 08, 2027 · 11:30 AM",
    status: "Pending",
  },
  {
    id: "req-2",
    customer: "Tanvir Ahmed",
    service: "Beard Trim",
    slot: "Jan 08, 2027 · 12:00 PM",
    status: "Pending",
  },
  {
    id: "req-3",
    customer: "Arif Hasan",
    service: "Groom Package",
    slot: "Jan 09, 2027 · 10:00 AM",
    status: "Pending",
  },
]

export const INITIAL_APPOINTMENTS: AdminAppointment[] = [
  {
    id: "apt-1",
    customer: "Rahim Uddin",
    email: "rahim@salora.example",
    service: "Classic Haircut",
    price: 12,
    dateTime: "Jan 08, 2027 · 11:30 AM",
    note: "Low taper on the sides",
    status: "Pending",
    payment: "Unpaid",
  },
  {
    id: "apt-2",
    customer: "Arif Chowdhury",
    email: "arif@salora.example",
    service: "Groom Package",
    price: 45,
    dateTime: "Jan 10, 2027 · 02:00 PM",
    note: "Wedding reception prep",
    status: "Confirmed",
    payment: "Paid",
  },
]

export const INITIAL_USERS: AdminUser[] = [
  {
    id: "usr-1",
    initial: "R",
    name: "Rahim Uddin",
    email: "rahim@salora.example",
    role: "Customer",
    status: "Active",
  },
  {
    id: "usr-2",
    initial: "T",
    name: "Tanvir Ahmed",
    email: "tanvir@salora.example",
    role: "Customer",
    status: "Active",
  },
  {
    id: "usr-3",
    initial: "K",
    name: "Kamal Hossain",
    email: "kamal@salora.example",
    role: "Customer",
    status: "Blocked",
  },
]

export const INITIAL_TRANSACTIONS: AdminTransaction[] = [
  {
    id: "txn-1",
    customer: "Rahim Uddin",
    service: "Hot Towel Shave",
    appointmentDate: "Dec 28, 2026",
    amount: "$10.00 USD",
    sessionId: "cs_test_a1B9kL2xP8",
    status: "Paid",
    transactionDate: "Dec 27, 2026",
  },
  {
    id: "txn-2",
    customer: "Arif Chowdhury",
    service: "Groom Package",
    appointmentDate: "Jan 10, 2027",
    amount: "$45.00 USD",
    sessionId: "cs_test_m9Q4rT7vZ2",
    status: "Paid",
    transactionDate: "Jan 02, 2027",
  },
  {
    id: "txn-3",
    customer: "Tanvir Ahmed",
    service: "Beard Trim & Shape",
    appointmentDate: "Dec 22, 2026",
    amount: "$8.00 USD",
    sessionId: "cs_test_f4K8wN1cY5",
    status: "Failed",
    transactionDate: "Dec 21, 2026",
  },
]
