import type { ReactNode } from "react"
import ProjectLink from "./_layouts/ProjectLink"
import { Button } from "@/components/Button"

interface Props extends React.PropsWithChildren { }

export default function RepositoryLayout({ children }: Props) {
  return (
    <main className="min-h-screen w-full bg-darkPrimary [font-family:var(--font-alte),sans-serif]">
      <header className="flex fixed top-0 left-1/2 -translate-x-1/2 z-50 justify-center pb-[clamp(2rem,11vw,13rem)] pt-[clamp(1rem,2vw,2.5rem)]">
        <ProjectLink href="/" aria-label="Voltar ao portfólio">
          <Button.Root className="aspect-square w-16 h-16 min-h-0 min-w-0">
            <Button.Label>
              <svg className="inline" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18-6-6 6-6M3 12h18" />
              </svg>
            </Button.Label>
          </Button.Root>
        </ProjectLink>
      </header>
      {children}
    </main >
  )
}
