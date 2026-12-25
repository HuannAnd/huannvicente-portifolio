"use client"

import type { ComponentPropsWithoutRef, MouseEvent } from "react"
import useRedirectWithPageTransition from "@/hooks/useRedirectWithPageTransition"
import useSetCursor from "@/hooks/useSetCursor"

interface Props extends ComponentPropsWithoutRef<"a"> {
  href: string
}

export default function ProjectLink({ href, children, onClick, ...props }: Props) {
  const navigate = useRedirectWithPageTransition()
  const setCursor = useSetCursor()

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (
      event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
      (props.target && props.target !== "_self") || props.download
    ) return

    event.preventDefault()
    setCursor({ mode: "normal", title: null, projectId: null })
    navigate(href)
  }

  return (
    <a
      {...props}
      href={href}
      onClick={handleClick}
      onMouseEnter={() => setCursor({ mode: "hovered", title: null })}
      onMouseLeave={() => setCursor({ mode: "normal", title: null })}
    >
      {children}
    </a>
  )
}
