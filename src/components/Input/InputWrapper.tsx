import type { ComponentPropsWithoutRef } from "react"

import cn from "@/utils/cn"

interface Props extends ComponentPropsWithoutRef<"div"> {}

export default function InputWrapper({
  children,
  className,
  ...props
}: Props) {
  return (
    <div
      {...props}
      className={cn(
        "input-wrapper group relative isolate",
        "flex items-center w-full min-h-[3.3333vw]",
        "rounded-[0.3125vw]",
        className
      )}
    >
      {children}
    </div>
  )
}