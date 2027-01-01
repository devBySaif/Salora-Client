"use client"

import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import { CalendarDays, Clock3, MessageSquareText } from "lucide-react"

import { authClient, authFetch } from "@/lib/auth-client"
import { useToast } from "@/components/toast-provider"

const timeSlots = [
  "10:00 AM",
  "11:30 AM",
  "01:00 PM",
  "02:30 PM",
  "04:00 PM",
  "05:30 PM",
  "07:00 PM",
]

export function ServiceBookingForm({
  serviceId,
  price,
}: {
  serviceId: string
  price: number
}) {
  const router = useRouter()
  const toast = useToast()
  const session = authClient.useSession()
  const [date, setDate] = useState("")
  const [timeSlot, setTimeSlot] = useState("")
  const [message, setMessage] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const today = new Date().toISOString().slice(0, 10)
  const isAdmin = session.data?.user?.role === "admin"
  const isBlocked = session.data?.user?.isBlocked

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!session.data?.user) {
      router.push("/sign-in")
      return
    }
    if (isAdmin || isBlocked) {
      toast.error(
        isAdmin
          ? "Admin accounts cannot submit customer appointments."
          : "Your account is blocked.",
      )
      return
    }
    if (!date || !timeSlot) {
      toast.error("Choose an appointment date and time slot.")
      return
    }

    setSubmitting(true)
    try {
      const response = await authFetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"}/api/appointments`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            serviceId,
            appointmentDate: date,
            timeSlot,
            message,
          }),
        },
      )
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message || "Failed to request appointment")
      }
      toast.success("Appointment request submitted.")
      setDate("")
      setTimeSlot("")
      setMessage("")
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to request appointment",
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="appointment-date"
          className="mb-1.5 block text-[10px] font-semibold text-[#344054]"
        >
          Appointment Date
        </label>
        <div className="flex h-10 items-center gap-2 rounded-lg border border-[#dfe5e3] px-3">
          <CalendarDays aria-hidden="true" className="size-3.5 text-[#667085]" />
          <input
            id="appointment-date"
            type="date"
            min={today}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
            className="appointment-date-input min-w-0 flex-1 bg-transparent text-[12px] text-[#344054] outline-none"
          />
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-[10px] font-semibold text-[#344054]">
          Available Time Slot
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setTimeSlot(slot)}
              className={`rounded-lg border px-2 py-2 text-[9px] font-medium ${
                timeSlot === slot
                  ? "border-[#168477] bg-[#e5f3f0] text-[#0f6258]"
                  : "border-[#dfe5e3] bg-white text-[#667085]"
              }`}
            >
              <Clock3 aria-hidden="true" className="mr-1 inline size-3" />
              {slot}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label
          htmlFor="appointment-message"
          className="mb-1.5 block text-[10px] font-semibold text-[#344054]"
        >
          Additional Message (Optional)
        </label>
        <div className="flex items-start gap-2 rounded-lg border border-[#dfe5e3] px-3 py-2">
          <MessageSquareText
            aria-hidden="true"
            className="mt-0.5 size-3.5 text-[#667085]"
          />
          <textarea
            id="appointment-message"
            rows={3}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Any preference or note..."
            className="min-w-0 flex-1 resize-none bg-transparent text-[11px] text-[#344054] outline-none placeholder:text-[#98a2b3]"
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#edf0ef] pt-4">
        <span className="text-[10px] text-[#667085]">Estimated total</span>
        <span className="text-[15px] font-bold text-[#101828]">
          ${Number(price).toFixed(2)}
        </span>
      </div>

      <button
        type="submit"
        disabled={submitting || isAdmin || isBlocked}
        className="h-11 w-full rounded-full bg-[#006c61] text-[12px] font-semibold text-white hover:bg-[#00544c] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "Requesting..." : "Request Appointment"}
      </button>
      <p className="text-center text-[9px] text-[#667085]">
        Saved as Pending · Unpaid until confirmed.
      </p>
    </form>
  )
}
