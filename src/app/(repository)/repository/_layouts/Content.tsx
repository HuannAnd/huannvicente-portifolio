import type { ReactNode } from "react"
import cn from "@/utils/cn"

interface Props {
  children: ReactNode
  className?: string
}

export default function Content({ children, className }: Props) {
  return children
}
