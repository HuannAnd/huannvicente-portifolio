import { projects } from "@/services/projects"
import ClientProjects from "./Projects.client"
export default function ServerProjects() { return <ClientProjects projects={projects} /> }
