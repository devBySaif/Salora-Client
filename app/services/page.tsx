import { Suspense } from "react"

import { ServicesBrowser } from "@/components/services-browser"

export const dynamic = "force-dynamic"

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

async function ServicesData() {
  const response = await fetch(`${serverUrl}/api/services`, {
    cache: "no-store",
  })
  if (!response.ok) {
    throw new Error("Failed to load services")
  }
  const services: Service[] = await response.json()
  return <ServicesBrowser initialServices={services} />
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-svh bg-[#f7faf8] px-5 py-20 text-center text-[11px] text-[#667085]">
          Loading services...
        </main>
      }
    >
      <ServicesData />
    </Suspense>
  )
}
