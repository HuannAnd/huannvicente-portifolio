import GeneralInfo from "../_layouts/GeneralInfo"
import Content from "../_layouts/Content"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

export const metadata = {
  title: "IMPA Tech reworking",
  description: "Reinterpretação do site institucional do IMPA Tech.",
}

export default function ImpaTechPage() {
  return (
    <>
      <GeneralInfo
        title="IMPA Tech reworking"
        subtitle="Reinterpretação do site institucional do IMPA Tech."
        image="/projects/impa-tech/cover.jpg"
        services="Design"
      />

      <Content>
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

        <NextProject
          title="Vitals App"
          href="/repository/vitals"
          image="/projects/vitals/poster.webp"
        />
      </Content>
    </>
  )
}
