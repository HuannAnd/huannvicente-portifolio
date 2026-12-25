import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"
import { getProjectBySlug } from "@/services/projects"

const project = getProjectBySlug("synergy")!

export const metadata = getProjectMetadata("synergy", {
  title: "Synergy",
  description: "Portfólio criativo com uma identidade visual expressiva.",
  authors: [
    {
      name: "Huann Vicente",
      url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
    },
    {
      name: "Douglas Rodrigues",
      url: new URL("https://www.linkedin.com/in/douglas-rodrigues-310128276/")
    }
  ],
  openGraph: {
    title: "Synergy - Huann Vicente",
    description: "Design feito para a nossa organização de freelancer. A página reúne micro-interações leve. Criado por Huann Vicente e Douglas Rodrigues.",
    type: "website",
    siteName: "Huann Vicente",
    locale: "pt-BR",
    images: [
      {
        url: project.opengraph,
        alt: project.name
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    images: [project.opengraph]
  }
})

export default function SynergyPage() {
  requireAccessibleProject("synergy")
  return (
    <>
      <GeneralInfo
        title="Synergy"
        subtitle="Portfólio criativo com uma identidade visual expressiva."
        image="/projects/synergy/poster.webp"
        services="Design"
      />
      <Summary>
        Um design leve que te faz ir para o céu...
      </Summary>
      <LiveSite
        video="/projects/synergy/video.mp4"
        alt="Prévia de Synergy"
      />
      <NextProject currentSlug="synergy" />
    </>
  )
}
