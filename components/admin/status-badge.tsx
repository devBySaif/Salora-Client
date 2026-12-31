import { cn } from "@/lib/utils"

export type StatusBadgeVariant =
  | "success"
  | "warning"
  | "danger"
  | "neutral"
  | "teal"

const variantClasses: Record<StatusBadgeVariant, string> = {
  success: "bg-[#DCFCE7] text-[#15803D]",
  warning: "bg-[#FEF3C7] text-[#B45309]",
  danger: "bg-[#FEE4E2] text-[#B42318]",
  neutral: "bg-[#F2F4F7] text-[#475467]",
  teal: "bg-[#E6F4F1] text-[#0F6258]",
}

type StatusBadgeProps = {
  children: React.ReactNode
  variant?: StatusBadgeVariant
  className?: string
}

export function StatusBadge({
  children,
  variant = "neutral",
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
