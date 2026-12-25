import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"
import { getProjectBySlug } from "@/services/projects"

const project = getProjectBySlug("invilla")!
export const metadata = getProjectMetadata("invilla", {
  title: "Invilla reworking",
  description: "Releitura visual da Invilla com uma identidade marcante.",
  authors: [
    {
      name: "Huann Vicente",
      url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
    }
  ],
  openGraph: {
    title: "Invillia - Huann Vicente",
    description: "Releitura visual do site da Invillia de carreiras com uma identidade marcante. Criada por Huann Vicente.",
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

export default function InvillaPage() {
  requireAccessibleProject("invilla")

  return (
    <>
      <GeneralInfo
        title="Invillia reworking"
        subtitle="Releitura visual da Invilla com uma identidade marcante."
        image="/projects/invilla/cover.jpg"
        services="Design e desenvolvimento"
      />
      <Summary>
        Reinterpretação visual com contraste tipográfico, formas gráficas e acentos em laranja.
      </Summary>
      <LiveSite
        video="/projects/invilla/video.mp4"
        alt="Prévia de Invilla reworking"
      />
      <Snapshots>
        <img className="w-full" src="/projects/invilla/1.png" alt="Tela mobile do site da Invillia" />
      </Snapshots>
      <NextProject currentSlug="invilla" />
    </>
  )
}
