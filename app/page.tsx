import Image from "next/image"
import { ChevronDown, Clock3, Grid2X2, Search } from "lucide-react"
import { BookingSteps } from "@/components/booking-steps"
import { Reviews } from "@/components/reviews"

const categories = [
  { name: "Haircut & Styling", image: "/categories/haircut.jpg" },
  { name: "Hair Coloring", image: "/categories/hair-styling.jpg" },
  { name: "Hair Treatment", image: "/categories/beard.jpg" },
  { name: "Facial & Skincare", image: "/categories/skincare.jpg" },
  { name: "Makeup", image: "/categories/packages.jpg" },
  { name: "Manicure & Pedicure", image: "/categories/shave.jpg" },
  { name: "Spa & Massage", image: "/categories/packages.jpg" },
]

const quickSearches = ["Haircut", "Beard Trim", "Shave", "Hair Styling", "Groom Packages"]

const featuredServices = [
  {
    category: "Haircut",
    name: "Classic Haircut",
    description: "A consultation, clean scissor or clipper cut and style.",
    price: "$12",
    duration: "40 min",
    image: "/categories/kids.jpg",
  },
  {
    category: "Haircut",
    name: "Haircut & Beard Combo",
    description: "A fresh cut with beard shaping in one visit.",
    price: "$18",
    duration: "60 min",
    image: "/banner.png",
  },
  {
    category: "Beard Trim",
    name: "Beard Trim & Shape",
    description: "Sharp lines and an even length to suit your face.",
    price: "$8",
    duration: "25 min",
    image: "/categories/beard.jpg",
  },
  {
    category: "Shave",
    name: "Hot Towel Shave",
    description: "Warm towels, rich lather and a close razor shave.",
    price: "$10",
    duration: "30 min",
    image: "/categories/shave.jpg",
  },
  {
    category: "Hair Styling",
    name: "Wash & Style",
    description: "Hair wash, blow-dry and styling for any occasion.",
    price: "$9",
    duration: "30 min",
    image: "/categories/hair-styling.jpg",
  },
  {
    category: "Groom Packages",
    name: "Groom Package",
    description: "Haircut, shave, face care and styling for your big day.",
    price: "$45",
    duration: "120 min",
    image: "/categories/packages.jpg",
  },
]

export default function Page() {
  return (
    <main className="min-h-svh bg-white">
      <section className="relative flex min-h-[500px] items-center justify-center overflow-hidden px-5 text-center sm:min-h-[550px]">
        <Image
          src="/banner.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071b38]/55 via-[#09264c]/50 to-[#071b38]/65" />

        <div className="relative z-10 mx-auto flex w-full max-w-[610px] flex-col items-center">
          <h1 className="font-playfair text-[38px] leading-tight font-bold text-white sm:text-[42px]">
            Book your next fresh look
          </h1>
          <p className="mt-3 text-[13px] text-white/90">
            Haircuts, shaves and grooming for men, requested online in a few taps.
          </p>

          <form className="mt-5 flex h-[44px] w-full items-center rounded-full bg-white p-1 shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
            <label className="flex h-full min-w-0 flex-1 items-center gap-2 px-4">
              <Search aria-hidden="true" className="size-[15px] shrink-0 text-[#9aa4b2]" />
              <span className="sr-only">Search services by name</span>
              <input
                type="search"
                placeholder="Search services by name"
                className="min-w-0 flex-1 text-[12px] text-[#344054] outline-none placeholder:text-[#667085]"
              />
            </label>

            <button
              type="button"
              className="hidden h-full items-center gap-2 border-l border-[#e4e7ec] px-4 text-[12px] text-[#344054] sm:flex"
            >
              <Grid2X2 aria-hidden="true" className="size-[13px] text-[#667085]" />
              All categories
              <ChevronDown aria-hidden="true" className="size-[13px] text-[#667085]" />
            </button>

            <button
              type="submit"
              className="h-[36px] rounded-full bg-[#006c61] px-7 text-[12px] font-semibold text-white transition-colors hover:bg-[#00544c]"
            >
              Search
            </button>
          </form>

          <div className="mt-5 flex max-w-full flex-wrap items-center justify-center gap-2">
            {quickSearches.map((item) => (
              <button
                key={item}
                type="button"
                className="rounded-full border border-white/20 bg-[#091b32]/45 px-3 py-1.5 text-[10px] font-medium text-white shadow-sm backdrop-blur-sm transition-colors hover:border-white/40 hover:bg-[#091b32]/70"
              >
                {item}
              </button>
            ))}
          </div>

          <a
            href="#categories"
            className="mt-5 text-[11px] font-semibold text-white/90 underline-offset-4 hover:underline"
          >
            Explore Salon Services
          </a>
        </div>
      </section>

      <section
        id="categories"
        className="relative z-20 mx-2 -mt-8 rounded-t-[32px] border border-[#dce8ef] bg-[#e7efed] px-5 py-11 text-center shadow-[0_-1px_0_rgba(255,255,255,0.8)] sm:mx-0"
      >
        <h2 className="font-playfair text-[31px] leading-tight font-bold text-[#101828]">
          Explore by category
        </h2>
        <p className="mt-2 text-[11px] text-[#667085]">
          Choose a category to see its services
        </p>

        <div className="mx-auto mt-8 grid max-w-[760px] grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4 lg:grid-cols-7 lg:gap-x-4">
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              className="group flex min-w-0 flex-col items-center"
            >
              <span className="relative block h-[118px] w-full max-w-[112px] overflow-hidden rounded-t-[58px] rounded-b-[8px] bg-[#e7ecef] shadow-[0_2px_8px_rgba(16,24,40,0.08)]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="112px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <span className="mt-3 text-[11px] font-semibold text-[#101828]">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-[#f7faf8] px-5 py-12 sm:py-14">
        <div className="mx-auto max-w-[1120px]">
          <div className="text-center">
            <h2 className="font-playfair text-[28px] leading-tight font-bold text-[#101828]">
              Featured salon services
            </h2>
            <p className="mt-2 text-[11px] text-[#667085]">
              Favourites our guests book again and again
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <article
                key={service.name}
                className="overflow-hidden rounded-[11px] border border-[#e1e8e5] bg-white shadow-[0_2px_8px_rgba(16,24,40,0.04)]"
              >
                <div className="relative h-[176px] w-full bg-[#e7efed]">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="px-3 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#dff1ed] px-2 py-1 text-[9px] leading-none font-semibold text-[#26786d]">
                      {service.category}
                    </span>
                    <span className="text-[13px] leading-none font-bold text-[#101828]">
                      {service.price}
                    </span>
                  </div>

                  <h3 className="mt-2 text-[12px] leading-tight font-semibold text-[#101828]">
                    {service.name}
                  </h3>
                  <p className="mt-2 min-h-4 text-[10px] leading-4 text-[#7a8595]">
                    {service.description}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-[#edf0ef] pt-2.5">
                    <span className="flex items-center gap-1.5 text-[9px] text-[#7a8595]">
                      <Clock3 aria-hidden="true" className="size-3 text-[#57958d]" />
                      {service.duration}
                    </span>
                    <button
                      type="button"
                      className="rounded-full border border-[#78aaa3] px-3 py-1.5 text-[9px] leading-none font-medium text-[#26786d] transition-colors hover:bg-[#e7f3f1]"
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

      <BookingSteps />
      <Reviews />
    </main>
  )
}
