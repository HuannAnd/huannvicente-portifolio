import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"

export const metadata = getProjectMetadata("impa-tech", {
  title: "IMPA Tech reworking",
  description: "Reinterpretação do site institucional do IMPA Tech.",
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
