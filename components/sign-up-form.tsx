"use client"

import Link from "next/link"
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react"
import { useState, type FormEvent } from "react"

import { AuthHero } from "@/components/auth-hero"

export function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [feedbackIsError, setFeedbackIsError] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFeedbackIsError(false)

    const formData = new FormData(event.currentTarget)
    if (formData.get("password") !== formData.get("confirmPassword")) {
      setFeedback("Passwords do not match. Please check and try again.")
      setFeedbackIsError(true)
      return
    }

    setFeedback("Account registration is not connected yet.")
  }

  return (
    <main className="grid min-h-svh bg-white md:grid-cols-2">
      <AuthHero description="Create your account to book your next visit, pay securely, and keep every appointment in one place." />

      <section className="flex items-center justify-center px-6 py-8 sm:px-10 md:px-6 md:py-6 lg:px-12">
        <div className="w-full max-w-[400px]">
          <header className="mb-5">
            <h2 className="font-playfair text-[30px] leading-tight font-bold text-[#101828]">
              Create your account
            </h2>
            <p className="mt-1 text-[12px] text-[#667085]">
              Sign up to manage your salon appointments
            </p>
          </header>

          <button
            type="button"
            onClick={() => {
              setFeedback("Google sign-up is not configured yet.")
              setFeedbackIsError(false)
            }}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#e1e7e5] text-[12px] font-medium text-[#344054] transition-colors hover:bg-[#f8faf9]"
          >
            <span
              aria-hidden="true"
              className="flex size-5 items-center justify-center rounded-full bg-[#e5f3f0] text-[11px] font-bold text-[#168477]"
            >
              G
            </span>
            Continue with Google
          </button>

          <div className="my-4 flex items-center gap-3 text-[10px] text-[#98a2b3]">
            <span className="h-px flex-1 bg-[#e4e7ec]" />
            or sign up with email
            <span className="h-px flex-1 bg-[#e4e7ec]" />
          </div>

          <form className="space-y-2.5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="fullName"
                className="mb-1 block text-[10px] font-semibold text-[#344054]"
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
                  placeholder="Your full name"
                  required
                  className="h-full min-w-0 flex-1 bg-transparent text-[11px] text-[#344054] outline-none placeholder:text-[#98a2b3]"
                />
              </div>
            </div>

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
                  className="h-full min-w-0 flex-1 bg-transparent text-[11px] text-[#344054] outline-none placeholder:text-[#98a2b3]"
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
                  autoComplete="new-password"
                  minLength={8}
                  placeholder="Create a password"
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
              <p className="mt-0.5 text-[9px] text-[#98a2b3]">
                Use at least 8 characters.
              </p>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1 block text-[10px] font-semibold text-[#344054]"
              >
                Confirm password
              </label>
              <div className="flex h-9 items-center gap-2.5 rounded-lg border border-[#dfe5e3] px-3 focus-within:border-[#168477] focus-within:ring-2 focus-within:ring-[#168477]/10">
                <LockKeyhole aria-hidden="true" className="size-3.5 text-[#667085]" />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={8}
                  placeholder="Re-enter your password"
                  required
                  className="h-full min-w-0 flex-1 bg-transparent text-[11px] text-[#344054] outline-none placeholder:text-[#98a2b3]"
                />
              </div>
            </div>

            {feedback && (
              <p
                role={feedbackIsError ? "alert" : "status"}
                className={`text-[10px] ${
                  feedbackIsError ? "text-[#b42318]" : "text-[#667085]"
                }`}
              >
                {feedback}
              </p>
            )}

            <button
              type="submit"
              className="h-10 w-full rounded-full bg-[#006c61] text-[12px] font-semibold text-white transition-colors hover:bg-[#00544c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006c61]"
            >
              Create account
            </button>
          </form>

          <p className="mt-4 text-center text-[10px] text-[#7a8595]">
            Already on Salora?{" "}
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
