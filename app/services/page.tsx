"use client"

import Image from "next/image"
import { ChevronDown, Clock3, Grid2X2, Search } from "lucide-react"
import { useMemo, useState } from "react"

const categoryNames = [
  "All",
  "Haircut & Styling",
  "Hair Coloring",
  "Hair Treatment",
  "Facial & Skincare",
  "Makeup",
  "Manicure & Pedicure",
  "Spa & Massage",
]

const services = [
  {
    name: "Classic Haircut",
    category: "Haircut & Styling",
    description: "A consultation, clean scissor or clipper cut and style.",
    price: 12,
    duration: "40 min",
    image: "/categories/kids.jpg",
  },
  {
    name: "Haircut & Beard Combo",
    category: "Haircut & Styling",
    description: "A fresh cut with beard shaping in one visit.",
    price: 18,
    duration: "60 min",
    image: "/banner.png",
  },
  {
    name: "Beard Trim & Shape",
    category: "Haircut & Styling",
    description: "Sharp lines and an even length to suit your face.",
    price: 8,
    duration: "25 min",
    image: "/categories/beard.jpg",
  },
  {
    name: "Hot Towel Shave",
    category: "Hair Treatment",
    description: "Warm towels, rich lather and a close razor shave.",
    price: 10,
    duration: "30 min",
    image: "/categories/shave.jpg",
  },
  {
    name: "Wash & Style",
    category: "Haircut & Styling",
    description: "Hair wash, blow-dry and styling for any occasion.",
    price: 9,
    duration: "30 min",
    image: "/categories/hair-styling.jpg",
  },
  {
    name: "Groom Package",
    category: "Spa & Massage",
    description: "Haircut, shave, face care and styling for your big day.",
    price: 45,
    duration: "120 min",
    image: "/categories/packages.jpg",
  },
  {
    name: "Skin Care & Massage",
    category: "Facial & Skincare",
    description: "A calming facial cleanse and relaxing massage.",
    price: 22,
    duration: "50 min",
    image: "/categories/skincare.jpg",
  },
  {
    name: "Kids Haircut",
    category: "Haircut & Styling",
    description: "A gentle, comfortable haircut for younger guests.",
    price: 7,
    duration: "25 min",
    image: "/categories/haircut.jpg",
  },
]

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [category, setCategory] = useState("All")
  const [sort, setSort] = useState("featured")

  const visibleServices = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    const filtered = services.filter((service) => {
      const matchesSearch =
        !query ||
        service.name.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query)
      const matchesCategory =
        category === "All" || service.category === category
      return matchesSearch && matchesCategory
    })

    if (sort === "low") return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === "high") return [...filtered].sort((a, b) => b.price - a.price)
    return filtered
  }, [category, searchTerm, sort])

  return (
    <main className="min-h-svh bg-[#f7faf8]">
      <section className="border-b border-[#e6ece9] bg-white px-5 py-8 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-[1120px]">
          <h1 className="font-playfair text-[30px] leading-tight font-bold text-[#101828]">
            Browse salon services
          </h1>
          <p className="mt-2 text-[11px] text-[#667085]">
            Find the perfect grooming service for your next visit
          </p>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <label className="flex h-10 flex-1 items-center gap-2 rounded-full border border-[#dde5e2] bg-white px-4">
              <Search aria-hidden="true" className="size-3.5 text-[#98a2b3]" />
              <span className="sr-only">Search salon services</span>
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search services by name..."
                className="min-w-0 flex-1 bg-transparent text-[11px] text-[#344054] outline-none placeholder:text-[#98a2b3]"
              />
            </label>

            <label className="relative flex h-10 items-center rounded-full border border-[#dde5e2] bg-white px-4 sm:w-[160px]">
              <Grid2X2 aria-hidden="true" className="size-3.5 text-[#667085]" />
              <span className="sr-only">Filter by category</span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="min-w-0 flex-1 appearance-none bg-transparent px-2 text-[11px] text-[#344054] outline-none"
              >
                {categoryNames.map((name) => (
                  <option key={name} value={name}>
                    {name === "All" ? "All categories" : name}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="size-3.5 text-[#667085]" />
            </label>

            <label className="relative flex h-10 items-center rounded-full border border-[#dde5e2] bg-white px-4 sm:w-[140px]">
              <span className="sr-only">Sort services</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="min-w-0 flex-1 appearance-none bg-transparent text-[11px] text-[#344054] outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
              <ChevronDown aria-hidden="true" className="size-3.5 text-[#667085]" />
            </label>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {categoryNames.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setCategory(name)}
                className={`rounded-full px-3 py-1.5 text-[10px] font-medium transition-colors ${
                  category === name
                    ? "bg-[#006c61] text-white"
                    : "border border-[#dce5e2] bg-white text-[#667085] hover:border-[#78aaa3] hover:text-[#006c61]"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-[1120px]">
          <p className="mb-5 text-[10px] text-[#667085]">
            Showing {visibleServices.length} services
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <article
                key={service.name}
                className="overflow-hidden rounded-[11px] border border-[#e1e8e5] bg-white shadow-[0_2px_8px_rgba(16,24,40,0.04)]"
              >
                <div className="relative h-[176px] bg-[#e7efed]">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-3 py-3">
                  <span className="rounded-full bg-[#dff1ed] px-2 py-1 text-[9px] font-semibold text-[#26786d]">
                    {service.category}
                  </span>
                  <div className="mt-2 flex items-start justify-between gap-3">
                    <h2 className="text-[12px] font-semibold text-[#101828]">
                      {service.name}
                    </h2>
                    <span className="text-[13px] font-bold text-[#101828]">
                      ${service.price}
                    </span>
                  </div>
                  <p className="mt-2 min-h-8 text-[10px] leading-4 text-[#7a8595]">
                    {service.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-[#edf0ef] pt-2.5">
                    <span className="flex items-center gap-1.5 text-[9px] text-[#7a8595]">
                      <Clock3 aria-hidden="true" className="size-3 text-[#57958d]" />
                      {service.duration}
                    </span>
                    <button
                      type="button"
                      className="rounded-full border border-[#78aaa3] px-3 py-1.5 text-[9px] font-medium text-[#26786d] hover:bg-[#e7f3f1]"
                    >
                      View details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
