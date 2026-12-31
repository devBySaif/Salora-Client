"use client"

import { createAuthClient } from "better-auth/react"
import {
    inferAdditionalFields,
    jwtClient,
} from "better-auth/client/plugins"

import type { auth } from "@/lib/auth"

export const authClient = createAuthClient({
    plugins: [inferAdditionalFields<typeof auth>(), jwtClient()],
})

export async function getJwtToken() {
    const response = await authClient.$fetch("/token", {
        method: "GET",
        credentials: "include",
    })
    if (response.error) return null
    return (response.data as { token?: string } | null)?.token ?? null
}
