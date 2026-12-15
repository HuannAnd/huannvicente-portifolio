<<<<<<< HEAD
import { projects } from "@/services/projects"
import ClientProjects from "./Projects.client"
export default function ServerProjects() { return <ClientProjects projects={projects} /> }
=======
import * as ProjectsServices from '@/app/ProjectRepository'

import ClientProjects from './Projects.client'

interface Props { }

export default async function ServerProjects(props: Props) {
  const projects = await ProjectsServices.getProjects()
  console.log("Props of Server Component Projects: ", props)

  return (
    <>
      <ClientProjects projects={projects} />
    </>
  )
}
>>>>>>> d7fafb4016881d3e90ab75fc03c4878f13f9401c
