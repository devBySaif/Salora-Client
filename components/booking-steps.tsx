"use client"

import Image from "next/image"
import { Scissors, Sparkles } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const steps = [
  {
    title: "Request a time",
    description: "Pick a service, date and time slot that suits you.",
    status: "Pending, Unpaid",
    image: "/categories/kids.jpg",
    alt: "Barber cutting a client's hair",
  },
  {
    title: "Salon confirms",
    description: "We review your request and confirm your slot.",
    status: "Confirmed, Unpaid",
    image: "/categories/haircut.jpg",
    alt: "Barber tools ready for an appointment",
  },
  {
    title: "Pay securely",
    description: "Pay for your confirmed visit through Stripe.",
    status: "Confirmed, Paid",
    image: "/categories/beard.jpg",
    alt: "Barber shaping a client's beard",
  },
  {
    title: "Enjoy your fresh look",
    description: "Arrive on time, sit back and leave sharp.",
    status: "See you soon",
    image: "/categories/skincare.jpg",
    alt: "A relaxing salon treatment",
  },
]

export function BookingSteps() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const markerRefs = useRef<Array<HTMLSpanElement | null>>([])
  const [activeStep, setActiveStep] = useState(0)
  const [ballTop, setBallTop] = useState(0)

  useEffect(() => {
    let frame = 0

    const updateActiveStep = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const viewportCenter = window.innerHeight / 2
        let nearestStep = -1
        let nearestDistance = Number.POSITIVE_INFINITY

        cardRefs.current.forEach((card, index) => {
          if (!card) return
          const rect = card.getBoundingClientRect()
          if (rect.bottom <= 0 || rect.top >= window.innerHeight) return

          const distance = Math.abs(rect.top + rect.height / 2 - viewportCenter)
          if (distance < nearestDistance) {
            nearestDistance = distance
            nearestStep = index
          }
        })

        if (nearestStep >= 0) setActiveStep(nearestStep)
      })
    }

    window.addEventListener("scroll", updateActiveStep, { passive: true })
    window.addEventListener("resize", updateActiveStep)
    updateActiveStep()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", updateActiveStep)
      window.removeEventListener("resize", updateActiveStep)
    }
  }, [])

  useEffect(() => {
    const timeline = timelineRef.current
    const marker = markerRefs.current[activeStep]
    if (!timeline || !marker) return

    const updateBallPosition = () => {
      const timelineRect = timeline.getBoundingClientRect()
      const markerRect = marker.getBoundingClientRect()
      setBallTop(markerRect.top - timelineRect.top + markerRect.height / 2 - 14)
    }

    updateBallPosition()
    const resizeObserver = new ResizeObserver(updateBallPosition)
    resizeObserver.observe(timeline)

    return () => resizeObserver.disconnect()
  }, [activeStep])

  return (
    <section
      id="how-it-works"
      className="scroll-mt-14 bg-[#e7efed] px-5 py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[760px]">
        <header className="text-center">
          <h2 className="font-playfair text-[28px] leading-tight font-bold text-[#101828]">
            How booking works
          </h2>
          <p className="mt-2 text-[11px] text-[#667085]">
            Follow the line from your request to the chair
          </p>
        </header>

        <div ref={timelineRef} className="relative mx-auto mt-8 max-w-[620px]">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l border-dashed border-[#75aaa2]"
          />

          <span
            aria-hidden="true"
            className="absolute top-0 left-1/2 z-10 flex size-7 -translate-x-1/2 items-center justify-center rounded-full border border-[#d6e4e1] bg-white text-[#006c61]"
          >
            <Scissors className="size-3.5" />
          </span>

          <ol className="relative pt-9">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0
              const isActive = index === activeStep

              return (
                <li
                  key={step.title}
                  className="grid min-h-[116px] grid-cols-[minmax(0,1fr)_42px_minmax(0,1fr)] items-center gap-1 sm:min-h-[104px] sm:gap-2"
                >
                  <article
                    ref={(element) => {
                      cardRefs.current[index] = element
                    }}
                    className={`interactive-card relative col-span-1 row-start-1 flex min-w-0 items-center gap-2 rounded-full bg-white p-2.5 transition-all duration-500 motion-reduce:transition-none sm:gap-3 sm:p-3 ${
                      isLeft ? "col-start-1" : "col-start-3"
                    } ${
                      isActive
                        ? "z-10 scale-[1.025] ring-2 ring-[#66a99e] shadow-[0_0_26px_rgba(0,108,97,0.25)]"
                        : "shadow-[0_2px_5px_rgba(16,24,40,0.12)]"
                    }`}
                  >
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-white bg-[#dce9e5] sm:size-16">
                      <Image
                        src={step.image}
                        alt={step.alt}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 py-1 pr-5">
                      <h3 className="text-[10px] leading-tight font-semibold text-[#101828] sm:text-[12px]">
                        {step.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[8px] leading-[1.4] text-[#7a8595] sm:text-[10px]">
                        {step.description}
                      </p>
                      <span className="mt-1.5 inline-flex rounded-full bg-[#dff1ed] px-2 py-0.5 text-[8px] leading-none font-medium text-[#26786d] sm:text-[9px]">
                        {step.status}
                      </span>
                    </div>
                    {isActive && (
                      <Sparkles
                        aria-hidden="true"
                        className="absolute top-3 right-3 size-3.5 animate-pulse text-[#c69a32] drop-shadow-[0_0_5px_rgba(198,154,50,0.55)] motion-reduce:animate-none sm:size-4"
                      />
                    )}
                  </article>

                  <span
                    ref={(element) => {
                      markerRefs.current[index] = element
                    }}
                    aria-hidden="true"
                    className="relative z-10 col-start-2 row-start-1 mx-auto flex size-7 items-center justify-center rounded-full border border-[#cfe0dc] bg-white text-[9px] font-semibold text-[#006c61]"
                  >
                    {index + 1}
                  </span>
                </li>
              )
            })}
          </ol>

          <span
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#006c61]"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 z-20 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-[#006c61] text-[9px] font-bold text-white shadow-[0_0_0_4px_rgba(231,239,237,0.95)] transition-[top] duration-500 ease-out motion-reduce:transition-none"
            style={{ top: ballTop }}
          >
            {activeStep + 1}
          </span>
        </div>
      </div>
    </section>
  )
}
