"use client"

import type { ComponentPropsWithoutRef } from "react"

import { useInput } from "./InputRoot"
import cn from "@/utils/cn"

interface Props extends ComponentPropsWithoutRef<"span"> {}

export default function InputError({
  className,
  ...props
}: Props) {
  const { id, error, invalid } = useInput()

  if (!invalid) return null

  return (
    <span
      {...props}
      id={`${id}-error`}
      aria-live="polite"
      data-variant="highlighted"
      className={cn(
        "input-error balloon-card relative isolate z-20 block w-fit max-w-full",
        "mt-2 @desktop:mt-0",
        "@desktop:absolute @desktop:left-[calc(100%-4px)] @desktop:top-[calc(1vw+6px)]",
        "@desktop:-translate-y-full @desktop:ml-[0.2vw]",
        "@desktop:max-w-[24vw] @desktop:w-max",
        "px-[max(0.65rem,1vw)] py-[max(0.4rem,0.75vw)]",
        "pointer-events-none",
        className
      )}
    >
      <span className="block font-alte font-normal text-white text-[clamp(0.875rem,0.9375vw,1.125rem)] leading-[1.1] break-words">
        {error}
      </span>
    </span>
  )
}
