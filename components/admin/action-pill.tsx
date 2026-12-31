import { cn } from "@/lib/utils"

export type ActionPillVariant =
  | "primary"
  | "danger"
  | "outline"
  | "outline-teal"

const variantClasses: Record<ActionPillVariant, string> = {
  primary:
    "bg-[#0F6258] text-white hover:bg-[#0B4D45] focus-visible:ring-[#0F6258]/30",
  danger:
    "bg-[#FEE4E2] text-[#B42318] hover:bg-[#FECDCA] focus-visible:ring-[#B42318]/20",
  outline:
    "border border-[#E4E7EC] bg-white text-[#344054] hover:bg-[#F9FAFB] focus-visible:ring-[#0F6258]/20",
  "outline-teal":
    "border border-[#0F6258] bg-white text-[#0F6258] hover:bg-[#E6F4F1] focus-visible:ring-[#0F6258]/25",
}

type ActionPillProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ActionPillVariant
  size?: "sm" | "md"
}

export function ActionPill({
  variant = "primary",
  size = "sm",
  type = "button",
  className,
  ...props
}: ActionPillProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        size === "sm" ? "px-3.5 py-1.5 text-xs" : "px-5 py-2.5 text-sm",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  )
}
