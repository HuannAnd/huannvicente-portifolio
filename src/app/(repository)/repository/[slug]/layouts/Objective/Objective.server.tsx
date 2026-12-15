import { IProjectData } from "@/services/projects/type"
import ClientObjective from "./Objective.client"
export default function ServerObjective({ project }: { project: IProjectData }) {
  return <ClientObjective videoSrc={project.video}>{project.objetive_text}</ClientObjective>
}
