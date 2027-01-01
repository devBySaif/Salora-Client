import { Geist, Geist_Mono, Playfair_Display } from "next/font/google"

import "./globals.css"
import { SiteShell } from "@/components/site-shell"
import { ThemeProvider } from "@/components/theme-provider"
import { AuthToast } from "@/components/auth-toast"
import { ToastProvider } from "@/components/toast-provider"
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Salora | SalonBook",
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
}

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["700", "800"],
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, playfair.variable, "font-sans", geist.variable)}
    >
      <body>
        <ToastProvider>
          <ThemeProvider>
            <AuthToast />
            <SiteShell>{children}</SiteShell>
          </ThemeProvider>
        </ToastProvider>
      </body>
    </html>
  )
}
