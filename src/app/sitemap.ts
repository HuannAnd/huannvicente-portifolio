import type { MetadataRoute } from "next"
import { getPublicProjects } from "@/services/projects"

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined)

  // Sem domínio configurado, não publica URLs de preview ou de localhost.
  if (!siteUrl) return []

  const baseUrl = new URL(siteUrl).origin

  return [
    { url: baseUrl },
    ...getPublicProjects().map(project => ({
      url: `${baseUrl}/repository/${project.slug}`,
    })),
  ]
}
