export type ProjectVisibility = "public" | "unlisted" | "private"

export interface IProjectData {
  id: number
  visibility: ProjectVisibility
  slug: string
  name: string
  site_url: string | null
  repository_url: string | null
  isInMaintenance: boolean
  design_concept_text: string
  objetive_text: string
  creationDate?: string
  poster: string
  images: string[]
  video?: string,
  opengraph: string,
  cursorText?: string,
  category?: "Development and Design" | "Design"
}
