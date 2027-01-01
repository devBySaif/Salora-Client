import Link from "next/link"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { CalendarDays, CheckCircle2, Clock3 } from "lucide-react"

import { auth } from "@/lib/auth"

const serverUrl =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id } = await searchParams
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session || session.user.isBlocked) redirect("/sign-in")
  if (session.user.role !== "customer") redirect("/admin")
  if (!session_id) redirect("/customer/appointments")

  const response = await fetch(
    `${serverUrl}/api/payments/session/${encodeURIComponent(session_id)}`,
    {
      cache: "no-store",
      headers: {
        cookie: (await headers()).get("cookie") || "",
      },
    },
  )
  if (!response.ok) redirect("/customer/appointments")
  const payment = await response.json()
  if (payment.paymentStatus !== "paid") redirect("/customer/appointments")

  return (
    <main className="min-h-svh bg-[#f7faf8] px-5 py-10 sm:py-16">
      <section className="mx-auto max-w-[520px] rounded-3xl border border-[#e1e8e5] bg-white px-5 py-8 text-center shadow-[0_10px_35px_rgba(16,24,40,0.08)] sm:px-8">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#dff1ed] text-[#168477]">
          <CheckCircle2 className="size-8" />
        </span>
        <p className="mt-4 inline-flex rounded-full bg-[#e5f8e8] px-3 py-1 text-[10px] font-semibold text-[#15803d]">
          Payment Verified
        </p>
        <h1 className="mt-3 font-playfair text-[30px] leading-tight font-bold text-[#101828]">
          Payment successful
        </h1>
        <p className="mt-2 text-[11px] leading-5 text-[#667085]">
          Your confirmed appointment is now paid. We look forward to welcoming you.
        </p>

        <div className="mt-6 rounded-xl border border-[#edf0ef] bg-[#f8faf9] px-4 py-4 text-left">
          <div className="flex items-center justify-between gap-4 border-b border-[#edf0ef] pb-3">
            <span className="text-[10px] text-[#667085]">Service</span>
            <span className="text-[11px] font-semibold text-[#101828]">
              {payment.serviceName}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-[#edf0ef] py-3">
            <span className="flex items-center gap-1.5 text-[10px] text-[#667085]">
              <CalendarDays className="size-3.5" />
              Appointment
            </span>
            <span className="text-[10px] font-medium text-[#344054]">
              {payment.appointmentDate}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-[#edf0ef] py-3">
            <span className="flex items-center gap-1.5 text-[10px] text-[#667085]">
              <Clock3 className="size-3.5" />
              Time
            </span>
            <span className="text-[10px] font-medium text-[#344054]">
              {payment.timeSlot}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <span className="text-[10px] text-[#667085]">Stripe Session</span>
            <span className="max-w-[210px] truncate font-mono text-[9px] text-[#344054]">
              {payment.sessionId}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/customer/appointments"
            className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#006c61] text-[11px] font-semibold text-white"
          >
            View My Appointments
          </Link>
          <Link
            href="/services"
            className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-[#78aaa3] text-[11px] font-semibold text-[#26786d]"
          >
            Browse Services
          </Link>
        </div>
      </section>
    </main>
  )
}
