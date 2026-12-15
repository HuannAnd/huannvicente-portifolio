import { IProjectData } from "@/services/projects/type"
import ClientDesignConcept from "./DesignConcept.client"
export default function ServerDesignConcept({ project }: { project: IProjectData }) {
  return <ClientDesignConcept images={project.images}>{project.design_concept_text}</ClientDesignConcept>
}
