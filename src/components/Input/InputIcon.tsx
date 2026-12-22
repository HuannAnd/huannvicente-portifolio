import type { ComponentPropsWithoutRef } from "react"

import cn from "@/utils/cn"

interface Props extends ComponentPropsWithoutRef<"span"> { }

export default function InputIcon({
  children,
  className,
  ...props
}: Props) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={cn(
        "input-icon absolute top-0 right-0 z-10",
        "@desktop:size-[1.4583vw]",
        "aspect-square @mobileAndTablet:h-[12px]",
        "text-[color:var(--input-accent)]",
        "translate-x-1/2 -translate-y-1/2",
        "flex items-center justify-center",
        "pointer-events-none",
        "opacity-0 scale-75",
        "transition-all duration-200 ease-in-out",
        "group-focus-within:opacity-100",
        "group-focus-within:scale-100",
        "group-focus-within:duration-500",
        "[&>svg]:size-full",
        className
      )}
    >
      {children}
    </span>
  )
}