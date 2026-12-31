import Image from "next/image"
import { CreditCard, Scissors, ShieldCheck } from "lucide-react"

type AuthHeroProps = {
  description: string
}

export function AuthHero({ description }: AuthHeroProps) {
  return (
    <aside className="relative flex min-h-[300px] items-end overflow-hidden px-6 py-8 sm:min-h-[360px] sm:px-10 md:min-h-svh md:px-7 md:py-9 lg:px-12 lg:py-12">
      <Image
        src="/banner.png"
        alt=""
        fill
        priority
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#032c28]/55 via-[#062b28]/50 to-[#071c1b]/65" />

      <div className="absolute top-6 left-6 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm sm:left-10 md:left-7 lg:left-12">
        <Scissors aria-hidden="true" className="size-3" />
        Salora Grooming Studio
      </div>

      <div className="relative z-10 w-full text-white">
        <h1 className="max-w-[430px] font-playfair text-[28px] leading-[1.12] font-bold sm:text-[32px] md:text-[28px] lg:text-[36px]">
          Sharp cuts, calm mornings, zero wait.
        </h1>
        <p className="mt-3 max-w-[390px] text-[12px] leading-relaxed text-white/90">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-medium text-white/95">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck aria-hidden="true" className="size-3.5" />
            Verified stylists
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CreditCard aria-hidden="true" className="size-3.5" />
            Stripe checkout
          </span>
        </div>
      </div>
    </aside>
  )
}
