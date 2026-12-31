type AdminPageHeaderProps = {
  title: string
  action?: React.ReactNode
}

export function AdminPageHeader({ title, action }: AdminPageHeaderProps) {
  return (
    <header className="flex min-h-[56px] flex-wrap items-center justify-between gap-3 border-b border-[#EAECF0] bg-white px-6 py-3 sm:px-8">
      <h1 className="text-base font-semibold tracking-tight text-[#101828]">
        {title}
      </h1>
      {action && <div className="flex items-center gap-3">{action}</div>}
    </header>
  )
}
