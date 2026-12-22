import type { ReactNode } from "react"
import cn from "@/utils/cn"

interface Props {
  label?: string
  children: ReactNode
  className?: string
}

export default function Snapshots({
  label = "Design & interface",
  children,
  className,
}: Props) {
  return (
    <section className="px-@container pt-@section" aria-label={label}>
      <h5 className="mb-2 text-@white-100">
        {label}
      </h5>
      <div className={cn(
        "grid grid-cols-1 gap-[clamp(0.75rem,1.5vw,2rem)]",
        "[&>img]:block [&>img]:h-auto [&>img]:w-full [&>img]:rounded-[2px]",
        "[&>video]:block [&>video]:w-full [&>video]:rounded-[2px]",
        className
      )}>
        {children}
      </div>
    </section>
  )
}
