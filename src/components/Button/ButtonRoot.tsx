"use client"

import { forwardRef } from "react"
import type { ComponentPropsWithoutRef } from "react"

import cn from "@/utils/cn"
import ButtonSpinner from "./ButtonSpinner"

interface Props extends ComponentPropsWithoutRef<"button"> {
  loading?: boolean
}

const ButtonRoot = forwardRef<HTMLButtonElement, Props>(
  ({
    children,
    className,
    loading = false,
    disabled = false,
    type = "button",
    ...props
  }, ref) => {

    return (
      <button
        {...props}
        ref={ref}
        type={type}
        disabled={disabled || loading}
        data-loading={loading}
        aria-busy={loading}
        aria-label={
          loading
            ? props["aria-label"] ?? "Carregando"
            : props["aria-label"]
        }
        className={cn(
          "portfolio-button group/button",
          "relative isolate inline-flex",
          "items-center justify-center",
          "[container-type:size]",
          "rounded-[4px] text-white",
          "transition-[width,height,color] duration-300 ease-in-out",
          loading
            ? [
                "w-[clamp(2.75rem,3.333vw,4rem)]",
                "h-[clamp(2.75rem,3.333vw,4rem)]"
              ]
            : [
                "min-w-[clamp(9rem,11.5625vw,15rem)]",
                "w-1/2",
                "h-[clamp(2.75rem,5.625vw,6.75rem)]",
                "px-[1.5vw]"
              ],

          "disabled:cursor-not-allowed",
          className
        )}
      >
        {loading ? <ButtonSpinner /> : children}
      </button>
    )
  }
)

ButtonRoot.displayName = "ButtonRoot"

export default ButtonRoot