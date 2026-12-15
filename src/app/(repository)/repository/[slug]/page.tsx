import { notFound, redirect } from "next/navigation"
import { projects, getProjectBySlug } from "@/services/projects"
import Hero from "./layouts/Hero"
import Objective from "./layouts/Objective"
import DesignConcept from "./layouts/DesignConcept"
import Suggestion from "./layouts/Suggestion"
import Hamburger from "@/components/Hamburger"

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}
export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug)
  return project ? { title: project.name, description: project.objetive_text } : {}
}
export default function RepositoryPage({ params }: { params: { slug: string } }) {
  const legacy = projects.find(p => String(p.id) === params.slug)
  if (legacy) redirect(`/repository/${legacy.slug}`)
  const project = getProjectBySlug(params.slug)
  if (!project || project.isInMaintenance) notFound()
  return <>
    <Hamburger />
    <Hero project={project} />
    <Objective project={project} />
    <DesignConcept project={project} />
    <Suggestion project={project} />
  </>
}
