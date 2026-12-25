import type { ComponentPropsWithoutRef } from "react"

import cn from "@/utils/cn"

interface Props extends ComponentPropsWithoutRef<"span"> {}

export default function ButtonIcon({
  children,
  className,
  ...props
}: Props) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={cn(
        "portfolio-button-icon",
        "absolute right-0 top-1/2 z-20",
        "translate-x-1/2 -translate-y-1/2",
        "flex items-center justify-center",
        "w-[clamp(1.25rem,1.6667vw,2rem)]",
        "h-[clamp(1.25rem,1.6667vw,2rem)]",
        "text-[#0360FF]",
        "pointer-events-none",
        "[&>svg]:w-full [&>svg]:h-full",
        className
      )}
    >
      {children}
    </span>
  )
}