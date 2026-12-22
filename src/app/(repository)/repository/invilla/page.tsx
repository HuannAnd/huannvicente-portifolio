import GeneralInfo from "../_layouts/GeneralInfo"
import Content from "../_layouts/Content"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

export const metadata = {
  title: "Invilla reworking",
  description: "Releitura visual da Invilla com uma identidade marcante.",
}

export default function InvillaPage() {
  return (
    <>
      <GeneralInfo
        title="Invillia reworking"
        subtitle="Releitura visual da Invilla com uma identidade marcante."
        image="/projects/invilla/cover.jpg"
        services="Design e desenvolvimento"
      />

      <Content>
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

        <NextProject
          title="Wilderlee Landing page"
          href="/repository/wilderlee"
          image="/projects/wilderlee/poster.webp"
        />
      </Content>
    </>
  )
}
