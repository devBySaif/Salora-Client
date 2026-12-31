"use client"

import { useEffect } from "react"

import { useToast } from "@/components/toast-provider"

export function AuthToast() {
  const toast = useToast()

  useEffect(() => {
    const message = sessionStorage.getItem("salora_auth_message")
    if (!message) return
    sessionStorage.removeItem("salora_auth_message")
    toast.success(message)
  }, [toast])

  return null
}
