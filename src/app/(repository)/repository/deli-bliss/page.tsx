import GeneralInfo from "../_layouts/GeneralInfo"
import Content from "../_layouts/Content"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"

export const metadata = {
  title: "Deli Bliss",
  description: "Experiência visual da Deli Bliss com foco em imagem e vídeo.",
}

export default function DeliBlissPage() {
  return (
    <>
      <GeneralInfo
        title="Deli Bliss"
        subtitle="Experiência visual da Deli Bliss com foco em imagem e vídeo."
        image="/projects/deli-bliss/poster.webp"
        services="Design"
      />

      <Content>
        <Summary>
          Identidade visual em tons de vermelho e creme, com destaque para imagens de textura e conteúdo audiovisual.
        </Summary>

        <LiveSite
          image="/projects/deli-bliss/poster.webp"
          alt="Prévia de Deli Bliss"
        />

        <NextProject
          title="Destiny News"
          href="/repository/destiny-news"
          image="/projects/destiny-news/poster.webp"
        />
      </Content>
    </>
  )
}
