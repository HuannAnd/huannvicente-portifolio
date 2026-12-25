import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"

export const metadata = getProjectMetadata("deli-bliss", {
  title: "Deli Bliss",
  description: "Experiência visual da Deli Bliss com foco em imagem e vídeo.",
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
