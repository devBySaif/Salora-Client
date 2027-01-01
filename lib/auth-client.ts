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

export async function authFetch(input: string, init: RequestInit = {}) {
    const token = await getJwtToken().catch(() => null)
    const headers = new Headers(init.headers)
    if (token && !headers.has("Authorization")) {
        headers.set("Authorization", `Bearer ${token}`)
    }
    return fetch(input, {
        ...init,
        credentials: "include",
        headers,
    })
}
