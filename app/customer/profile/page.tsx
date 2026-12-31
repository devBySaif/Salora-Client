"use client"

import { useEffect, useState } from "react"
import { useToast } from "@/components/toast-provider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { authClient } from "@/lib/auth-client"

export default function CustomerProfilePage() {
  const toast = useToast()
  const [saved, setSaved] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [image, setImage] = useState("")
  const [saving, setSaving] = useState(false)
  const session = authClient.useSession()
  const serverUrl =
    process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch(`${serverUrl}/api/profile`, {
          credentials: "include",
        })
        const result = await response.json()
        if (!response.ok) throw new Error(result.message || "Failed to load")
        setName(result.name || "")
        setEmail(result.email || "")
        setPhone(result.phone || "")
        setImage(result.image || "")
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to load")
      }
    }
    loadProfile()
  }, [serverUrl, toast])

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
            <Avatar className="size-14">
              {image && <AvatarImage src={image} alt="" />}
              <AvatarFallback className="bg-[#E6F4F1] text-lg text-[#0F6258]">
                {(name || "C").charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="font-playfair text-xl font-bold text-[#101828]">
                {name || (session.data?.user?.role === "admin" ? "Admin" : "Customer")}
              </h2>
              <p className="mt-1 text-xs text-[#667085]">
                {session.data?.user?.role === "admin" ? "Admin" : "Customer"}
              </p>
            </div>
          </div>

          <form
            className="mt-7 space-y-5"
            onSubmit={async (event) => {
              event.preventDefault()
              setSaving(true)
              try {
                const file = (event.currentTarget.elements.namedItem(
                  "profile-image",
                ) as HTMLInputElement)?.files?.[0]
                let imageUrl = image
                if (file) {
                  const data = new FormData()
                  data.append("file", file)
                  const upload = await fetch(`${serverUrl}/api/upload/image`, {
                    method: "POST",
                    body: data,
                  })
                  const uploadResult = await upload.json()
                  if (!upload.ok) {
                    throw new Error(uploadResult.message || "Image upload failed")
                  }
                  imageUrl = uploadResult.url
                }
                const response = await fetch(`${serverUrl}/api/profile`, {
                  method: "PATCH",
                  credentials: "include",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ name, phone, image: imageUrl }),
                })
                const result = await response.json()
                if (!response.ok) {
                  throw new Error(result.message || "Profile update failed")
                }
                const sessionUpdate = await authClient.updateUser({
                  name,
                  image: imageUrl,
                })
                if (sessionUpdate.error) {
                  throw new Error(
                    sessionUpdate.error.message || "Session update failed",
                  )
                }
                await session.refetch()
                window.dispatchEvent(new Event("salora-profile-updated"))
                setSaved(true)
                setImage(imageUrl)
                toast.success("Profile saved.")
              } catch (error) {
                toast.error(
                  error instanceof Error ? error.message : "Profile update failed",
                )
              } finally {
                setSaving(false)
              }
            }}
          >
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#344054]">
                Full name
              </span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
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
                value={email}
                disabled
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
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Phone number"
                className="w-full rounded-xl border border-[#EAECF0] bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#101828] focus:border-[#0F6258] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="block text-xs font-semibold text-[#344054]">
              Profile image (optional)
              <input
                name="profile-image"
                type="file"
                accept="image/*"
                className="mt-2 block text-xs"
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
                disabled={saving}
                className="rounded-full bg-[#0F6258] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B4D45] disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  )
}
