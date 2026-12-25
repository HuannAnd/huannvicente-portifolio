import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"

export const metadata = getProjectMetadata("destiny-news", {
  title: "Destiny News",
  description: "Conceito de portal editorial para notícias de Destiny.",
})



export default function DestinyNewsPage() {
  requireAccessibleProject("destiny-news")
  return (

    <>
      <GeneralInfo
        title="Destiny News"
        subtitle="Conceito de portal editorial para notícias de Destiny."
        image="/projects/destiny-news/poster.webp"
        services="Design e desenvolvimento"
      />
      <Summary>
        Interface editorial de temática espacial, com fundo escuro, cartões de notícias e destaques em dourado.
      </Summary>
      <LiveSite
        video="/projects/destiny-news/video1.mp4"
        alt="Prévia de Destiny News"
      />
      <Snapshots>
        <video
          src="/projects/destiny-news/video2.mp4"
          autoPlay
          muted
          loop
          playsInline
        ></video>
      </Snapshots>
      <NextProject currentSlug="destiny-news" />
    </>
  )
}
