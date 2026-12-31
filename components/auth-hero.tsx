import Image from "next/image"
import { Scissors } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type AuthHeroProps = {
  brand: string
  heading: string
  description: string
  highlights: { label: string; icon: LucideIcon }[]
  imageSrc?: string
}

export function AuthHero({
  brand,
  heading,
  description,
  highlights,
  imageSrc = "/banner.png?auth=1",
}: AuthHeroProps) {
  return (
    <aside className="relative hidden min-h-svh items-end overflow-hidden px-6 py-8 md:flex md:px-7 md:py-9 lg:px-12 lg:py-12">
      <Image
        src={imageSrc}
        alt=""
        fill
        priority
        unoptimized
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#032c28]/55 via-[#062b28]/50 to-[#071c1b]/65" />

      <div className="absolute top-6 left-6 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm sm:left-10 md:left-7 lg:left-12">
        <Scissors aria-hidden="true" className="size-3" />
        {brand}
      </div>

      <div className="relative z-10 w-full text-white">
        <h1 className="max-w-[430px] font-playfair text-[28px] leading-[1.12] font-bold sm:text-[32px] md:text-[28px] lg:text-[36px]">
          {heading}
        </h1>
        <p className="mt-3 max-w-[390px] text-[12px] leading-relaxed text-white/90">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-medium text-white/95">
          {highlights.map(({ label, icon: Icon }) => (
            <span key={label} className="inline-flex items-center gap-1.5">
              <Icon aria-hidden="true" className="size-3.5" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </aside>
  )
}
