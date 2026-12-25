import data from "./data"

export const projects = data

const publicProjects = projects.filter(project => project.visibility === "public")

export const getPublicProjects = () => publicProjects
export const getProjectBySlug = (slug: string) => projects.find(p => p.slug === slug)
export const getProjectById = (id: number) => projects.find(p => p.id === id)

// Preserva a ordem original dos cards "Próximo projeto", sem interferir na Home.
const navigationOrder = [
  "warren",
  "mercantte",
  "synergy",
  "impa-tech",
  "vitals",
  "invilla",
  "wilderlee",
  "deli-bliss",
  "destiny-news",
]

// Inclui novos projetos automaticamente se ainda não estiverem na ordem manual.
const navigationSlugs = [
  ...navigationOrder,
  ...projects.map(project => project.slug).filter(slug => !navigationOrder.includes(slug)),
]

export function getNextPublicProject(currentSlug: string) {
  const currentIndex = navigationSlugs.indexOf(currentSlug)

  for (let offset = 1; offset <= navigationSlugs.length; offset++) {
    const slug = navigationSlugs[(currentIndex + offset) % navigationSlugs.length]
    if (slug === currentSlug) continue

    const project = publicProjects.find(item => item.slug === slug)
    if (project) return project
  }

  return undefined
}

export default {
  getProjects: () => projects,
  getPublicProjects,
  getNextPublicProject,
}


