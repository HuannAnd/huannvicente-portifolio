"use client"

import { createContext, useContext, useId } from "react"
import type { ComponentPropsWithoutRef } from "react"

const InputContext = createContext<string | null>(null)

export function useInputId() {
  const id = useContext(InputContext)

  if (!id) {
    throw new Error("Input components must be inside Input.Root")
  }

  return id
}

interface Props extends ComponentPropsWithoutRef<"div"> {}

export default function InputRoot({
  children,
  className = "",
  id,
  ...props
}: Props) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <InputContext.Provider value={inputId}>
      <div
        className={`${className}`}
        {...props}
      >
        {children}
      </div>
    </InputContext.Provider>
  )
}