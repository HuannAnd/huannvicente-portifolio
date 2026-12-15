import { IProjectData } from "@/services/projects/type"
import ClientSuggestion from "./Suggestion.client"
import { projects } from "@/services/projects"
import ProjectSquareCard from "./ProjectSquareCard"
export default function ServerSuggestion({ project }: { project: IProjectData }) {
  return <ClientSuggestion>{projects.filter(p => p.id !== project.id && !p.isInMaintenance).map(p => <ProjectSquareCard key={p.slug} {...p} />)}</ClientSuggestion>
}
