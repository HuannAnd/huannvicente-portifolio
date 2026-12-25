import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import Snapshots from "../_layouts/Snapshots"
import NextProject from "../_layouts/NextProject"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"
import { getProjectBySlug } from "@/services/projects"

const domainUrl = "https://huannvicente-portifolio.vercel.app"

const project = getProjectBySlug("warren")!

export const metadata = getProjectMetadata(
  "warren",
  {
    title: "Warren Interview",
    description: "Site criado para uma entrevista da empresa Warren. A reeleitura do design foi feita por Huann Vicente.",
    authors: [{
      name: "Huann Vicente",
      url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
    }],
    openGraph: {
      images: [{
        url: project.opengraph,
        alt: project.name
      }],
      title: "Warren Dashboard (Entrevista) - Huann Vicente",
      locale: "pt-BR",
      siteName: "Huann Vicente",
      type: "website",
      description: "Site criado para uma entrevista da empresa Warren. A reeleitura do design foi feita por Huann Vicente.",
    },
    twitter: {
      card: "summary_large_image",
      images: [project.opengraph]
    }
  }
)

export default function WarrenPage() {
  requireAccessibleProject("warren")
  return (
    <>
      <GeneralInfo
        title="Warren Interview"
        subtitle="Site criado para uma entrevista da empresa Warren LTDA."
        image="/projects/warren/poster.png"
        services="Design e desenvolvimento"
        siteUrl="https://warren-challange-git-master-huannand.vercel.app/"
        repositoryUrl="https://github.com/HuannAnd/warren-challange/tree/main"
      />
      <Summary>The idea to build that design is inspired in the old Warren brand,</Summary>
      <LiveSite
        image="/projects/warren/poster.png"
        video="/projects/warren/video.mp4"
        alt="Prévia de Warren Interview"
      />
      <Snapshots label="Design & interface">
        <img src="/projects/warren/1.jpg" alt="Interface de Warren Interview — 1" loading="lazy" />
        <img src="/projects/warren/2.jpg" alt="Interface de Warren Interview — 2" loading="lazy" />
      </Snapshots>
      <img className="px-@container pt-@section" src="/projects/warren/mobile.jpg" alt="Interface de Warren Interview — Mobile version" loading="lazy" />
      <NextProject currentSlug="warren" />
    </>
  )
}
