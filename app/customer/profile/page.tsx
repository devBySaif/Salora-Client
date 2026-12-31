"use client"

import { useState } from "react"
import { useToast } from "@/components/toast-provider"

export default function CustomerProfilePage() {
  const toast = useToast()
  const [saved, setSaved] = useState(false)

  return (
    <>
      <header className="flex min-h-[56px] items-center border-b border-[#EAECF0] bg-white px-6 py-3 sm:px-8">
        <h1 className="text-base font-semibold tracking-tight text-[#101828]">
          My Profile
        </h1>
      </header>

      <div className="p-6 sm:p-8">
        <section className="mx-auto max-w-[740px] rounded-2xl border border-[#EAECF0] bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-7">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F4F1] text-lg font-semibold text-[#0F6258]">
              C
            </div>
            <div>
              <h2 className="font-playfair text-xl font-bold text-[#101828]">
                Customer
              </h2>
              <p className="mt-1 text-xs text-[#667085]">
                Customer
              </p>
            </div>
          </div>

          <form
            className="mt-7 space-y-5"
            onSubmit={(event) => {
              event.preventDefault()
              setSaved(true)
              toast.success("Profile saved.")
            }}
          >
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#344054]">
                Full name
              </span>
              <input
                type="text"
                defaultValue=""
                placeholder="Full name"
                className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#344054]">
                Email address
              </span>
              <input
                type="email"
                defaultValue=""
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#344054]">
                Phone number
              </span>
              <input
                type="tel"
                defaultValue=""
                placeholder="Phone number"
                className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:bg-white focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-between gap-4 pt-2">
              <p
                role="status"
                className="text-xs font-medium text-[#15803D]"
              >
                {saved ? "Profile saved." : ""}
              </p>
              <button
                type="submit"
                className="rounded-full bg-[#0F6258] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B4D45]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  )
}
