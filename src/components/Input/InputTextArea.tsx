"use client"

import { forwardRef } from "react"
import type { ComponentPropsWithoutRef } from "react"

import { useInput } from "./InputRoot"

import cn from "@/utils/cn"

interface Props extends ComponentPropsWithoutRef<"textarea"> {}

const InputTextarea = forwardRef<HTMLTextAreaElement, Props>(
  ({ className = "", rows = 4, placeholder = " ", ...props }, ref) => {
    const { id, invalid } = useInput()

    return (
      <textarea
        {...props}
        ref={ref}
        id={id}
        rows={rows}
        placeholder={placeholder}
        aria-invalid={invalid ? true : props["aria-invalid"]}
        aria-describedby={
          [props["aria-describedby"], invalid && `${id}-error`]
            .filter(Boolean).join(" ") || undefined
        }
        className={cn(
          "block w-full min-w-0 resize-y",
          "bg-transparent border-none outline-none",
          "font-alte font-normal text-white",
          "text-[1.25vw] tracking-[-0.03em] leading-[1.1]",
          "px-[1.0417vw] py-[0.8333vw]",
          "placeholder:text-white/30",
          "disabled:cursor-not-allowed",
          "@mobileAndTablet:text-base",
          className
        )}
      />
    )
  }
)

InputTextarea.displayName = "InputTextarea"

export default InputTextarea