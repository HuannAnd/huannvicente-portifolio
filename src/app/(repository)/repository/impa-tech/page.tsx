import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"
import { getProjectBySlug } from "@/services/projects"

const project = getProjectBySlug("impa-tech")!

export const metadata = getProjectMetadata("impa-tech", {
  title: "IMPA Tech reworking",
  description: "Reinterpretação do site institucional do IMPA Tech.",
  authors: [
    {
      name: "Huann Vicente",
      url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
    }
  ],
  openGraph: {
    title: "IMPA Tech Portal - Huann Vicente",
    description: "Reeleitura do site institucional do IMPA Tech criado utilizando os elementos do design da própria marca. Releitura feita por Huann Vicente.",
    type: "website",
    siteName: "Huann Vicente",
    locale: "pt-BR",
    images: [
      {
        url: project.opengraph,
        alt: project.name
      }
    ],

  },
  twitter: {
    card: "summary_large_image",
    images: [project.opengraph]
  }
})

export default function ImpaTechPage() {
  requireAccessibleProject("impa-tech")

  return (
    <>
      <GeneralInfo
        title="IMPA Tech reworking"
        subtitle="Reinterpretação do site institucional do IMPA Tech."
        image="/projects/impa-tech/cover.jpg"
        services="Design"
      />
      <Summary>
        Reinterpretação visual do site institucional, com foco em conteúdo audiovisual e tipografia de destaque.
      </Summary>
      <LiveSite
        image="/projects/impa-tech/poster.webp"
        alt="Prévia de IMPA Tech reworking"
      />
      <Snapshots>
        <img className="" src="/projects/impa-tech/not-found.jpg" />
      </Snapshots>
      <NextProject currentSlug="impa-tech" />
    </>
  )
}
