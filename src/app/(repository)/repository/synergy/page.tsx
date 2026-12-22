import GeneralInfo from "../_layouts/GeneralInfo"
import Content from "../_layouts/Content"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"

export const metadata = {
  title: "Synergy",
  description: "Portfólio criativo com uma identidade visual expressiva.",
}

export default function SynergyPage() {
  return (
    <>
      <GeneralInfo
        title="Synergy"
        subtitle="Portfólio criativo com uma identidade visual expressiva."
        image="/projects/synergy/poster.webp"
        services="Design"
      />

      <Content>
        <Summary>
          Um design leve que te faz ir para o céu...
        </Summary>

        <LiveSite
          video="/projects/synergy/video.mp4"
          alt="Prévia de Synergy"
        />

        <NextProject
          title="IMPA Tech reworking"
          href="/repository/impa-tech"
          image="/projects/impa-tech/poster.webp"
        />
      </Content>
    </>
  )
}
