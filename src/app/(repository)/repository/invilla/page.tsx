import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"

export const metadata = getProjectMetadata("invilla", {
  title: "Invilla reworking",
  description: "Releitura visual da Invilla com uma identidade marcante.",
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
