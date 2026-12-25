"use client"

import type { ComponentPropsWithoutRef } from "react"

import cn from "@/utils/cn"
import { useInputId } from "./InputRoot"

interface Props extends ComponentPropsWithoutRef<"label"> { }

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
        "relative bottom-1",
        "input-label self-start",
        "px-[0.3vw] @mobileAndTablet:px-[5px] py-[0.35vw] @mobileAndTablet:py-[4px]",
        "rounded-[0.3vw] @mobileAndTablet:rounded-[4px]",
        "opacity-100",
        "group-[&:has(:is(input,textarea):not(:placeholder-shown))]/input:!opacity-20",
        "group-focus-within/input:delay-500",
        "transition-opacity duration-1000 ease-smooth",
        "font-alte font-regular uppercase",
        "text-[0.4167vw] @mobileAndTablet:text-[0.5rem] leading-[0.85] tracking-[0.25em]",
        className
      )}
    >
      {children}
    </label>
  )
}