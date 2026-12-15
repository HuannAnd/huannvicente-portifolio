import { IProjectData } from "@/services/projects/type"
import ClientHero from "./Hero.client"
export default function ServerHero({ project }: { project: IProjectData }) {
  return <ClientHero title={project.name} creationDate={project.creationDate ?? ""} posterSrc={project.poster} siteURL={project.site_url} repositoryURL={project.repository_url} />
}
