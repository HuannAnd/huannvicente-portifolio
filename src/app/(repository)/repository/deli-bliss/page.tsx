import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"
import { getProjectBySlug } from "@/services/projects"

const project = getProjectBySlug("deli-bliss")!

export const metadata = getProjectMetadata("deli-bliss", {
  title: "Deli Bliss",
  description: "Experiência visual da Deli Bliss com foco em imagem e vídeo.",
  authors: [
    {
      name: "Huann Vicente",
      url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
    }
  ],
  openGraph: {
    title: "Deli Bliss Sweets - Huann Vicente",
    description: "Design feito para Deli Bliss para exibir a qualidade, fidelidade e comprometimento. &copy; Criado por Huann Vicente e Douglas",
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

export default function DeliBlissPage() {
  requireAccessibleProject("deli-bliss")

  return (
    <>
      <GeneralInfo
        title="Deli Bliss"
        subtitle="Experiência visual da Deli Bliss com foco em imagem e vídeo."
        image="/projects/deli-bliss/poster.webp"
        services="Design"
      />
      <Summary>
        Identidade visual em tons de vermelho e creme, com destaque para imagens de textura e conteúdo audiovisual.
      </Summary>
      <LiveSite
        image="/projects/deli-bliss/poster.webp"
        alt="Prévia de Deli Bliss"
      />
      <NextProject currentSlug="deli-bliss" />
    </>
  )
}
