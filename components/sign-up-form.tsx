"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import {
  CalendarClock,
  Camera,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  RotateCcw,
  UserRound,
} from "lucide-react"
import { useState } from "react"

import { AuthHero } from "@/components/auth-hero"
import { useToast } from "@/components/toast-provider"
import { authClient } from "@/lib/auth-client"

export function SignUpForm() {
  const router = useRouter()
  const toast = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState("")
  const [profileImageName, setProfileImageName] = useState("No file chosen")
  const [feedback, setFeedback] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const serverUrl =
    process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000"

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFeedback("")
    setSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("fullName") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const passwordValue = String(formData.get("password") ?? "")
    const profileFile = formData.get("profileImage")
    let imageUrl: string | undefined

    if (profileFile instanceof File && profileFile.size > 0) {
      const uploadData = new FormData()
      uploadData.append("file", profileFile)
      const uploadResponse = await fetch(`${serverUrl}/api/upload/image`, {
        method: "POST",
        body: uploadData,
      })
      const uploadResult = await uploadResponse.json()

      if (!uploadResponse.ok) {
        setSubmitting(false)
        toast.error(uploadResult.message || "Profile image upload failed.")
        return
      }

      imageUrl = uploadResult.url
    }

    const { error } = await authClient.signUp.email({
      name,
      email,
      password: passwordValue,
      image: imageUrl,
    })

    setSubmitting(false)

    if (error) {
      setFeedback(error.message || "Registration failed. Please try again.")
      toast.error(error.message || "Registration failed. Please try again.")
      return
    }

    sessionStorage.setItem(
      "salora_auth_message",
      "Account created. Please sign in.",
    )
    router.push("/sign-in")
    router.refresh()
  }

  async function handleGoogleSignUp() {
    setFeedback("")
    const { data, error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
      errorCallbackURL: "/sign-up",
    })
    if (error) {
      setFeedback(error.message || "Google sign-up failed.")
      toast.error(error.message || "Google sign-up failed.")
    }
    if (data?.url) window.location.assign(data.url)
  }

  return (
    <main className="grid min-h-svh bg-white md:grid-cols-2">
      <AuthHero
        brand="Salora Membership"
        heading="Your personal chair is one tap away."
        description="Create a free Salora account to request grooming slots, manage appointments, and enjoy tailored men’s care."
        highlights={[
          { label: "Flexible time slots", icon: CalendarClock },
          { label: "Easy rescheduling", icon: RotateCcw },
        ]}
      />

      <section className="relative flex items-center justify-center px-6 py-8 sm:px-10 md:px-6 md:py-6 lg:px-12">
        <Link
          href="/"
          className="absolute top-6 right-6 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#667085] transition-colors hover:text-[#006c61] sm:right-10 md:right-6 lg:right-12"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Back to Home
        </Link>
        <div className="w-full max-w-[400px]">
          <header className="mb-5">
            <h2 className="font-playfair text-[32px] leading-tight font-bold text-[#101828]">
              Create your account
            </h2>
            <p className="mt-1 text-[13px] text-[#667085]">
              Join Salora to request appointments and pay online
            </p>
          </header>

          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#e1e7e5] text-[13px] font-medium text-[#344054] transition-colors hover:bg-[#f8faf9]"
          >
            <Image
              src="/google-logo.svg"
              alt=""
              width={16}
              height={16}
              unoptimized
            />
            Sign up with Google
          </button>

          <div className="my-4 flex items-center gap-3 text-[11px] text-[#98a2b3]">
            <span className="h-px flex-1 bg-[#e4e7ec]" />
            or sign up with email
            <span className="h-px flex-1 bg-[#e4e7ec]" />
          </div>

          <form className="space-y-2.5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="fullName"
                className="mb-1 block text-[11px] font-semibold text-[#344054]"
              >
                Full name
              </label>
              <div className="flex h-9 items-center gap-2.5 rounded-lg border border-[#dfe5e3] px-3 focus-within:border-[#168477] focus-within:ring-2 focus-within:ring-[#168477]/10">
                <UserRound aria-hidden="true" className="size-3.5 text-[#667085]" />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  required
                  className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-[#344054] outline-none placeholder:text-[#98a2b3]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-[11px] font-semibold text-[#344054]"
              >
                Email
              </label>
              <div className="flex h-9 items-center gap-2.5 rounded-lg border border-[#dfe5e3] px-3 focus-within:border-[#168477] focus-within:ring-2 focus-within:ring-[#168477]/10">
                <Mail aria-hidden="true" className="size-3.5 text-[#667085]" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="h-full min-w-0 flex-1 bg-transparent text-[12px] text-[#344054] outline-none placeholder:text-[#98a2b3]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-[11px] font-semibold text-[#344054]"
              >
                Password
              </label>
              <div className="flex h-9 items-center gap-2.5 rounded-lg border border-[#dfe5e3] px-3 focus-within:border-[#168477] focus-within:ring-2 focus-within:ring-[#168477]/10">
                <LockKeyhole aria-hidden="true" className="size-3.5 text-[#667085]" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={6}
                  pattern="(?=.*[A-Z])(?=.*[a-z]).{6,}"
                  title="Use at least 6 characters, including one uppercase and one lowercase letter."
                  placeholder="Create a strong password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-full min-w-0 flex-1 bg-transparent text-[12px] text-[#344054] outline-none placeholder:text-[#98a2b3]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-[#667085] hover:text-[#344054]"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="size-3.5" />
                  ) : (
                    <Eye aria-hidden="true" className="size-3.5" />
                  )}
                </button>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {[
                  { label: "Min 6 characters", met: password.length >= 6 },
                  { label: "1 uppercase", met: /[A-Z]/.test(password) },
                  { label: "1 lowercase", met: /[a-z]/.test(password) },
                ].map((requirement) => (
                  <span
                    key={requirement.label}
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] leading-none ${
                      requirement.met
                        ? "bg-[#e1f2ed] text-[#18776c]"
                        : "bg-[#f2f4f7] text-[#667085]"
                    }`}
                  >
                    <Check aria-hidden="true" className="size-2.5" />
                    {requirement.label}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="profileImage"
                className="mb-1 block text-[11px] font-semibold text-[#344054]"
              >
                Profile image
              </label>
              <div className="flex h-11 items-center gap-2 rounded-lg bg-[#f5f9f7] px-2.5">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#dff1ed] text-[#168477]">
                  <Camera aria-hidden="true" className="size-3.5" />
                </span>
                <label
                  htmlFor="profileImage"
                  className="shrink-0 cursor-pointer rounded-full bg-[#006c61] px-2.5 py-1 text-[9px] font-semibold text-white hover:bg-[#00544c]"
                >
                  Choose File
                </label>
                <input
                  id="profileImage"
                  name="profileImage"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(event) =>
                    setProfileImageName(event.target.files?.[0]?.name ?? "No file chosen")
                  }
                />
                <span className="truncate text-[9px] text-[#7a8595]">
                  {profileImageName}
                </span>
              </div>
            </div>

            {feedback && (
              <p role="alert" className="text-[10px] text-[#b42318]">
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="h-10 w-full rounded-full bg-[#006c61] text-[13px] font-semibold text-white transition-colors hover:bg-[#00544c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006c61]"
            >
              {submitting ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-4 text-center text-[11px] text-[#7a8595]">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-semibold text-[#006c61] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
