"use client"

import { forwardRef } from "react"
import type { ComponentPropsWithoutRef } from "react"

import { useInput } from "./InputRoot"

import cn from "@/utils/cn"

interface Props extends ComponentPropsWithoutRef<"input"> { }

const InputField = forwardRef<HTMLInputElement, Props>(
  ({ className = "", type = "text", placeholder = " ", ...props }, ref) => {
    const { id, invalid } = useInput()

    return (
      <input
        {...props}
        ref={ref}
        id={id}
        aria-invalid={invalid ? true : props["aria-invalid"]}
        aria-describedby={
          [props["aria-describedby"], invalid && `${id}-error`]
            .filter(Boolean).join(" ") || undefined
        }
        type={type}
        placeholder={placeholder}
        className={cn(
          "block w-full min-w-0",
          "bg-transparent border-none outline-none",
          "font-alte font-normal text-white",
          "text-[1.25vw] tracking-[-0.03em] leading-none",
          "px-[1.0417vw] @mobileAndTablet:px-4 @mobileAndTablet:py-3 py-[0.8333vw]",
          "placeholder:text-white/30",
          "disabled:cursor-not-allowed",
          "@mobileAndTablet:text-base",
          className
        )}
      />
    )
  }
)

InputField.displayName = "InputField"

export default InputField