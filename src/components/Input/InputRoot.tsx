"use client"

import cn from "@/utils/cn"
import { createContext, useContext, useId } from "react"
import type { ComponentPropsWithoutRef, FocusEvent } from "react"

import { useLenis } from "@/contexts/LenisProvider"

interface InputContextValue {
  id: string
  error?: string
  invalid: boolean
}

const InputContext = createContext<InputContextValue | null>(null)

export function useInput() {
  const context = useContext(InputContext)

  if (!context) {
    throw new Error("Input components must be inside Input.Root")
  }

  return context
}

export function useInputId() {
  return useInput().id
}

export function useInputError() {
  return useInput().error
}

interface Props extends ComponentPropsWithoutRef<"div"> {
  error?: string
}

export default function InputRoot({
  children,
  className = "",
  id,
  error,
  onFocusCapture,
  ...props
}: Props) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const invalid = Boolean(error)
  const lenis = useLenis()

  function handleFocus(event: FocusEvent<HTMLDivElement>) {
    onFocusCapture?.(event)
    if (event.defaultPrevented) return

    const element = event.currentTarget
    if (event.relatedTarget && element.contains(event.relatedTarget)) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const offset = (window.innerHeight - element.offsetHeight) / 2

    if (lenis?.current) {
      lenis.current.scrollTo(element, {
        offset: -offset,
        duration: 0.8,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        immediate: reduced,
      })
    } else {
      element.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "center",
        inline: "nearest",
      })
    }
  }

  return (
    <InputContext.Provider value={{ id: inputId, error, invalid }}>
      <div
        {...props}
        className={cn(
          "input-root group/input relative",
          // "[container-type:size]",
          className
        )}
        data-invalid={invalid}
        onFocusCapture={handleFocus}
      >
        {children}
      </div>
    </InputContext.Provider>
  )
}
