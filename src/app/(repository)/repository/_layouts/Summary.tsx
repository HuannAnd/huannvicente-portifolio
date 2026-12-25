import type { ReactNode } from "react"

export default function Summary({ children }: { children: ReactNode }) {
  return (
    <section className="py-@section" aria-label="Conceito do projeto">
      <h2 className="w-full px-@container font-normal text-white">
        {children}
      </h2>
    </section>
  )
}
