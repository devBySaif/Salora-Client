import { cn } from "@/lib/utils"

export function AdminTable({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-[#EAECF0] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]",
        className
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          {children}
        </table>
      </div>
    </div>
  )
}

export function AdminTableHeader({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <thead className="border-b border-[#EAECF0] bg-[#F8FAF9]">
      <tr>{children}</tr>
    </thead>
  )
}

export function AdminTableHead({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <th
      scope="col"
      className={cn(
        "px-5 py-3.5 text-xs font-medium text-[#667085]",
        className
      )}
    >
      {children}
    </th>
  )
}

export function AdminTableBody({ children }: { children: React.ReactNode }) {
  return <tbody className="divide-y divide-[#F2F4F7]">{children}</tbody>
}

export function AdminTableRow({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <tr className={cn("transition-colors hover:bg-[#FCFEFD]", className)}>
      {children}
    </tr>
  )
}

export function AdminTableCell({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <td className={cn("px-5 py-4 align-middle text-sm text-[#344054]", className)}>
      {children}
    </td>
  )
}
