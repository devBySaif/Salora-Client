import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

type LogoProps = {
  href?: string
  className?: string
  showWordmark?: boolean
}

export function Logo({ href = "/", className, showWordmark = true }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="Salora — home"
      className={cn("inline-flex shrink-0 items-center gap-2", className)}
    >
      <Image
        src="/logo.png"
        alt="Salora"
        width={768}
        height={768}
        priority
        sizes="48px"
        className="h-12 w-12 shrink-0 rounded-sm object-contain"
      />
      {showWordmark && (
        <span className="font-playfair text-2xl leading-none font-bold tracking-tight text-[#101828]">
          Salora
        </span>
      )}
    </Link>
  )
}
