import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getProjectBySlug } from "./index"

export function getProjectMetadata(slug: string, metadata: Metadata): Metadata {
  const project = getProjectBySlug(slug)

  if (project?.visibility === "public") return metadata

  return {
    ...metadata,
    
    robots: {
      index: false,
      follow: false,
    },
  }
}

export function requireAccessibleProject(slug: string) {
  const project = getProjectBySlug(slug)

  if (!project || project.visibility === "private") {
    notFound()
  }

  return project
}

