"use client"

import { forwardRef } from "react"
import type { ComponentPropsWithoutRef } from "react"

import { useInputId } from "./InputRoot"

interface Props extends ComponentPropsWithoutRef<"textarea"> {}

const InputTextarea = forwardRef<HTMLTextAreaElement, Props>(
  ({ className = "", rows = 4, ...props }, ref) => {
    const id = useInputId()

    return (
      <textarea
        {...props}
        ref={ref}
        id={id}
        rows={rows}
        className={`${className}`}
      />
    )
  }
)

InputTextarea.displayName = "InputTextarea"

export default InputTextarea