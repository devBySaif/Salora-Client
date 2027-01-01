import Image from "next/image"
import Link from "next/link"
import {
  Camera,
  Link as LinkIcon,
  MessageCircle,
  Star,
} from "lucide-react"

const reviews: Array<{
  name: string
  service: string
  quote: string
  initial: string
}> = [
  {
    name: "Rahim Uddin",
    service: "Classic Haircut",
    quote: "Booking was easy and my cut started right on time. Clean fade, exactly what I asked for.",
    initial: "R",
  },
  {
    name: "Tanvir Ahmed",
    service: "Hot Towel Shave",
    quote: "The hot towel shave was relaxing and very neat. I will book this again.",
    initial: "T",
  },
  {
    name: "Arif Chowdhury",
    service: "Groom Package",
    quote: "I booked before my wedding. The team was patient and the styling lasted all day.",
    initial: "A",
  },
  {
    name: "Kamal Hossain",
    service: "Beard Trim",
    quote: "The shape was sharp and the appointment was smooth from booking to finish.",
    initial: "K",
  },
  {
    name: "Sajid Rahman",
    service: "Hair Styling",
    quote: "Great styling and friendly service. I left the salon feeling ready for my event.",
    initial: "S",
  },
]

function ReviewCards({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden ? true : undefined}
      className="flex shrink-0 gap-4 pr-4"
    >
      {reviews.map((review, index) => (
        <article
          key={review.name}
          className={`interactive-card flex w-[236px] shrink-0 flex-col rounded-xl border bg-white px-4 py-3 sm:w-[236px] ${
            index === 1
              ? "border-[#168477] shadow-[0_2px_5px_rgba(0,108,97,0.12)]"
              : "border-[#e1e8e5]"
          }`}
        >
          <div
            aria-label="5 out of 5 stars"
            className="flex gap-0.5 text-[#e8a600]"
          >
            {Array.from({ length: 5 }, (_, star) => (
              <Star
                key={star}
                aria-hidden="true"
                className="size-[11px] fill-current stroke-current"
              />
            ))}
          </div>
          <p className="mt-2 min-h-[40px] text-[10px] leading-[1.5] text-[#475467]">
            {review.quote}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-[#0b1a18] text-[9px] font-semibold text-white">
              {review.initial}
            </span>
            <span className="flex flex-col text-left">
              <span className="text-[9px] leading-tight font-semibold text-[#101828]">
                {review.name}
              </span>
              <span className="mt-0.5 text-[8px] leading-tight text-[#7a8595]">
                {review.service}
              </span>
            </span>
          </div>
        </article>
      ))}
    </div>
  )
}

export function Reviews() {
  return (
    <section
      aria-labelledby="reviews-title"
      className="overflow-hidden bg-[#f7faf8] px-4 py-10 sm:py-11"
    >
      <div className="mx-auto max-w-[1120px]">
        <header className="mb-6 text-center">
          <h2
            id="reviews-title"
            className="font-playfair text-[26px] leading-tight font-bold text-[#101828]"
          >
            What our clients say
          </h2>
          <p className="mt-1 text-[10px] text-[#667085]">
            Verified feedback from recent Salora guests
          </p>
        </header>

        <div
          aria-label="Customer reviews"
          className="review-marquee overflow-hidden"
        >
          <div className="review-marquee-track flex w-max">
            <ReviewCards />
            <ReviewCards hidden />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer id="about" className="scroll-mt-14 bg-[#071a17] text-white">
      <div className="mx-auto grid max-w-[1120px] gap-8 px-5 py-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1.2fr_1.2fr] lg:gap-10">
        <div>
          <Link href="/" aria-label="Salora — home" className="inline-flex items-center gap-2">
            <Image
              src="/logo.png"
              alt=""
              width={768}
              height={768}
              sizes="32px"
              className="size-8 rounded-sm object-contain"
            />
            <span className="font-playfair text-lg font-bold text-white">Salora</span>
          </Link>
          <p className="mt-2 max-w-[210px] text-[9px] leading-relaxed text-white/65">
            Men&apos;s grooming made easy to discover, book and pay online.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col items-start gap-1.5 text-[9px]">
          <h2 className="mb-1 text-[10px] font-semibold text-white">Quick links</h2>
          <Link className="text-white/70 transition-colors hover:text-white" href="/">
            Home
          </Link>
          <Link
            className="text-white/70 transition-colors hover:text-white"
            href="/services"
          >
            Browse Services
          </Link>
          <Link
            className="text-white/70 transition-colors hover:text-white"
            href="/sign-in"
          >
            Sign In
          </Link>
          <Link
            className="text-white/70 transition-colors hover:text-white"
            href="/sign-up"
          >
            Sign Up
          </Link>
        </nav>

        <div className="text-[9px] leading-relaxed text-white/70">
          <h2 className="mb-2 text-[10px] font-semibold text-white">Contact</h2>
          <p>Contact information will appear here.</p>
          <h3 className="mt-3 mb-1 text-[10px] font-semibold text-white">Follow us</h3>
          <div className="mt-1 flex items-center gap-3 text-white/75">
            <span aria-label="Facebook" title="Facebook">
              <MessageCircle className="size-4" />
            </span>
            <span aria-label="Instagram" title="Instagram">
              <Camera className="size-4" />
            </span>
            <span aria-label="LinkedIn" title="LinkedIn">
              <LinkIcon className="size-4" />
            </span>
          </div>
        </div>

        <div className="text-[9px] leading-relaxed text-white/70">
          <h2 className="mb-2 text-[10px] font-semibold text-white">Visit us</h2>
          <p>House 21, Road 8, Dhanmondi, Dhaka 1209, Bangladesh</p>
          <h3 className="mt-3 mb-1 text-[10px] font-semibold text-white">Opening hours</h3>
          <p>Opening hours will appear here.</p>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-3 text-center text-[8px] text-white/55">
        © 2026 Salora. All rights reserved.
      </div>
    </footer>
  )
}
