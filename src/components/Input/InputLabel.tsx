"use client"

import type { ComponentPropsWithoutRef } from "react"

import cn from "@/utils/cn"
import { useInputId } from "./InputRoot"

interface Props extends ComponentPropsWithoutRef<"label"> {}

export default function InputLabel({
  children,
  className,
  ...props
}: Props) {
  const id = useInputId()

  return (
    <label
      {...props}
      htmlFor={id}
      className={cn(
        "input-label self-start",
        "px-[0.3vw] py-[0.35vw]",
        "rounded-[0.2083vw]",
        "font-alte font-regular uppercase",
        "text-[0.4167vw] leading-[0.85] tracking-[0.25em]",
        className
      )}
    >
      {children}
    </label>
  )
}