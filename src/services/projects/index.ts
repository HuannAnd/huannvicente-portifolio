import data from "./data"
export const projects = data
export const getProjectBySlug = (slug: string) => projects.find(p => p.slug === slug)
export const getProjectById = (id: number) => projects.find(p => p.id === id)
export default { getProjects: () => projects }
