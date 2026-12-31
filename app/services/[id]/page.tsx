import Image from "next/image"
import Link from "next/link"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Clock3, ShieldCheck } from "lucide-react"

import { auth } from "@/lib/auth"
import { ServiceBookingForm } from "@/components/service-booking-form"

type Service = {
  _id?: string
  serviceName?: string
  category?: string
  description?: string
  price?: number
  duration?: number
  image?: string
  status?: string
}

const serverUrl =
  process.env.SERVER_API_URL || "http://localhost:5000"

export default async function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session || session.user.isBlocked) redirect("/sign-in")

  const response = await fetch(`${serverUrl}/api/services/${id}`, {
    cache: "no-store",
  })
  if (response.status === 400 || response.status === 404) {
    return (
      <main className="min-h-svh bg-[#f7faf8] px-5 py-20 text-center">
        <h1 className="font-playfair text-2xl font-bold text-[#101828]">
          Service not found
        </h1>
        <p className="mt-2 text-sm text-[#667085]">
          This service ID is invalid or unavailable.
        </p>
        <Link
          href="/services"
          className="mt-5 inline-flex rounded-full bg-[#006c61] px-5 py-2 text-sm font-medium text-white"
        >
          Browse services
        </Link>
      </main>
    )
  }
  if (!response.ok) {
    throw new Error("Failed to load service")
  }

  const service: Service = await response.json()
  const serviceName = service.serviceName || "Salon service"

  return (
    <main className="min-h-svh bg-[#f7faf8] px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-[1120px]">
        <nav aria-label="Breadcrumb" className="mb-5 text-[10px] text-[#667085]">
          <Link href="/services" className="hover:text-[#006c61]">
            Browse Services
          </Link>
          <span className="mx-2">›</span>
          <span className="text-[#344054]">{serviceName}</span>
        </nav>

        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="relative h-[280px] overflow-hidden rounded-2xl bg-[#e7efed] sm:h-[360px] lg:h-[410px]">
              <Image
                src={service.image || "/logo.png"}
                alt={serviceName}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="rounded-full bg-[#dff1ed] px-3 py-1 text-[9px] font-semibold text-[#26786d]">
                  {service.category}
                </span>
                <span className="rounded-full bg-[#e8f5e9] px-3 py-1 text-[9px] font-semibold text-[#15803d]">
                  Active
                </span>
              </div>
              <span className="text-[24px] font-bold text-[#101828]">
                ${Number(service.price ?? 0).toFixed(2)}
              </span>
            </div>
            <h1 className="mt-4 font-playfair text-[28px] font-bold text-[#101828]">
              {serviceName}
            </h1>
            <div className="mt-3 flex flex-wrap gap-4 text-[10px] text-[#667085]">
              <span className="flex items-center gap-1.5">
                <Clock3 aria-hidden="true" className="size-3.5 text-[#57958d]" />
                {service.duration} min
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck aria-hidden="true" className="size-3.5 text-[#57958d]" />
                Pay online after confirmation
              </span>
            </div>
            <section className="mt-5 rounded-2xl border border-[#e1e8e5] bg-white p-5">
              <h2 className="text-[12px] font-semibold text-[#101828]">
                Service description
              </h2>
              <p className="mt-2 text-[11px] leading-5 text-[#667085]">
                {service.description}
              </p>
            </section>
          </div>

          <aside className="rounded-2xl border border-[#e1e8e5] bg-white p-5 sm:p-6">
            <h2 className="font-playfair text-[22px] font-bold text-[#101828]">
              Request appointment
            </h2>
            <p className="mt-1 text-[10px] text-[#667085]">
              Choose your preferred date and time slot.
            </p>
            <div className="mt-5">
              <ServiceBookingForm
                serviceId={id}
                price={Number(service.price ?? 0)}
              />
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
