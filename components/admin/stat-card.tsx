import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type StatCardProps = {
  label: string
  value: string | number
  icon: LucideIcon
  iconClassName?: string
}

export function StatCard({
  label,
  value,
  icon: Icon,
  iconClassName = "text-[#0F6258]",
}: StatCardProps) {
  return (
    <div className="interactive-card rounded-xl border border-[#EAECF0] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[10px] font-medium text-[#667085]">{label}</p>
        <Icon className={cn("h-4 w-4 shrink-0", iconClassName)} strokeWidth={1.8} />
      </div>
      <p className="font-playfair mt-2 text-[24px] leading-none font-bold tracking-tight text-[#101828]">
        {value}
      </p>
    </div>
  )
}
