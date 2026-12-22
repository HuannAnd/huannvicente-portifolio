import type { ComponentPropsWithoutRef } from "react"

import cn from "@/utils/cn"

interface Props extends ComponentPropsWithoutRef<"span"> {}

export default function ButtonLabel({
  children,
  className,
  ...props
}: Props) {
  return (
    <span
      {...props}
      className={cn(
        "relative z-10",
        "font-alte font-regular",
        "text-[clamp(1rem,1.25vw,1.5rem)]",
        "leading-none tracking-[-0.03em]",
        "transition-colors duration-300 ease-smooth",

        "group-hover/button:text-[#BDDDFF]",
        "group-focus-visible/button:text-[#BDDDFF]",

        className
      )}
    >
      {children}
    </span>
  )
}