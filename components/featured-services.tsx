import Image from "next/image"
import Link from "next/link"
import { Clock3 } from "lucide-react"

type Service = {
  _id?: string
  id?: string
  serviceName?: string
  name?: string
  category?: string
  description?: string
  price?: number
  duration?: number
  image?: string
  status?: string
}

const serverUrl =
  process.env.SERVER_API_URL || "http://localhost:5000"

async function getActiveServices(): Promise<Service[]> {
  const response = await fetch(`${serverUrl}/api/services`, {
    cache: "no-store",
  })
  if (!response.ok) {
    throw new Error("Failed to load featured services")
  }
  return response.json()
}

export async function FeaturedServices() {
  const services = await getActiveServices()

  if (services.length === 0) {
    return (
      <p className="col-span-full rounded-xl border border-[#e1e8e5] bg-white px-5 py-8 text-center text-[11px] text-[#667085]">
        Featured services will appear here.
      </p>
    )
  }

  return (
    <>
      {services.slice(0, 6).map((service) => (
        <article
          key={String(service._id ?? service.id ?? service.serviceName)}
          className="interactive-card overflow-hidden rounded-[11px] border border-[#e1e8e5] bg-white shadow-[0_2px_8px_rgba(16,24,40,0.04)]"
        >
          <Link
            href={`/services/${String(service._id ?? service.id ?? "")}`}
            className="relative block h-[176px] bg-[#e7efed]"
          >
            <Image
              src={service.image || "/logo.png"}
              alt={service.serviceName ?? service.name ?? "Salon service"}
              fill
              sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </Link>
          <div className="px-3 py-3">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-[#dff1ed] px-2 py-1 text-[9px] font-semibold text-[#26786d]">
                {service.category}
              </span>
              <span className="text-[13px] font-bold text-[#101828]">
                ${Number(service.price ?? 0)}
              </span>
            </div>
            <h3 className="mt-2 text-[12px] font-semibold text-[#101828]">
              {service.serviceName ?? service.name}
            </h3>
            <p className="mt-2 min-h-4 text-[10px] leading-4 text-[#7a8595]">
              {service.description}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-[#edf0ef] pt-2.5">
              <span className="flex items-center gap-1.5 text-[9px] text-[#7a8595]">
                <Clock3 aria-hidden="true" className="size-3 text-[#57958d]" />
                {service.duration} min
              </span>
              <Link
                href={`/services/${String(service._id ?? service.id ?? "")}`}
                className="rounded-full border border-[#78aaa3] px-3 py-1.5 text-[9px] font-medium text-[#26786d] hover:bg-[#e7f3f1]"
              >
                View details
              </Link>
            </div>
          </div>
        </article>
      ))}
    </>
  )
}
