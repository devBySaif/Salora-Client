"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import {
  CreditCard,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react"
import { useState, type FormEvent } from "react"

import { AuthHero } from "@/components/auth-hero"
import { useToast } from "@/components/toast-provider"
import { authClient } from "@/lib/auth-client"

export function SignInForm() {
  const router = useRouter()
  const toast = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFeedback("")
    setSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")
    const { error } = await authClient.signIn.email({
      email,
      password,
      rememberMe: true,
    })

    if (error) {
      setSubmitting(false)
      setFeedback(error.message || "Sign-in failed. Please try again.")
      toast.error(error.message || "Sign-in failed. Please try again.")
      return
    }

    const session = await authClient.getSession()
    const user = session.data?.user

    if (user?.isBlocked) {
      await authClient.signOut()
      setSubmitting(false)
      setFeedback("Your account is blocked. Contact the Salora administrator.")
      toast.error("Your account is blocked. Contact the Salora administrator.")
      return
    }

    setSubmitting(false)
    sessionStorage.setItem("salora_auth_message", "Welcome back.")
    router.push("/")
    router.refresh()
  }

  async function handleGoogleSignIn() {
    setFeedback("")
    const { data, error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
      errorCallbackURL: "/sign-in",
    })
    if (error) {
      setFeedback(error.message || "Google sign-in failed.")
      toast.error(error.message || "Google sign-in failed.")
    }
    if (data?.url) window.location.assign(data.url)
  }

  return (
    <main className="grid min-h-svh bg-white md:grid-cols-2">
      <AuthHero
        brand="Salora Grooming Studio"
        heading="Sharp cuts, calm mornings, zero wait."
        description="Sign in to track your upcoming visits, pay confirmed bookings via Stripe, and book your favorite barber in seconds."
        highlights={[
          { label: "Verified stylists", icon: ShieldCheck },
          { label: "Stripe checkout", icon: CreditCard },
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
            <h2 className="font-playfair text-[30px] leading-tight font-bold text-[#101828]">
              Welcome back
            </h2>
            <p className="mt-1 text-[12px] text-[#667085]">
              Sign in to manage your salon appointments
            </p>
          </header>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#e1e7e5] text-[12px] font-medium text-[#344054] transition-colors hover:bg-[#f8faf9]"
          >
            <Image
              src="/google-logo.svg"
              alt=""
              width={16}
              height={16}
              unoptimized
            />
            Continue with Google
          </button>

          <div className="my-4 flex items-center gap-3 text-[10px] text-[#98a2b3]">
            <span className="h-px flex-1 bg-[#e4e7ec]" />
            or sign in with email
            <span className="h-px flex-1 bg-[#e4e7ec]" />
          </div>

          <form className="space-y-3.5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-[10px] font-semibold text-[#344054]"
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
                  className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-[#344054] outline-none placeholder:text-[#98a2b3]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-[10px] font-semibold text-[#344054]"
              >
                Password
              </label>
              <div className="flex h-9 items-center gap-2.5 rounded-lg border border-[#dfe5e3] px-3 focus-within:border-[#168477] focus-within:ring-2 focus-within:ring-[#168477]/10">
                <LockKeyhole aria-hidden="true" className="size-3.5 text-[#667085]" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  className="h-full min-w-0 flex-1 bg-transparent text-[11px] text-[#344054] outline-none placeholder:text-[#98a2b3]"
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
            </div>

            {feedback && (
              <p role="status" className="text-[10px] text-[#667085]">
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="h-10 w-full rounded-full bg-[#006c61] text-[12px] font-semibold text-white transition-colors hover:bg-[#00544c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006c61]"
            >
              {submitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-4 text-center text-[10px] text-[#7a8595]">
            New to Salora?{" "}
            <Link
              href="/sign-up"
              className="font-semibold text-[#006c61] hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
