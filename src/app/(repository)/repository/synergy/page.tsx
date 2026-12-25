import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"

export const metadata = getProjectMetadata("synergy", {
  title: "Synergy",
  description: "Portfólio criativo com uma identidade visual expressiva.",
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
