import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"
import { getProjectBySlug } from "@/services/projects"

const project = getProjectBySlug("destiny-news")!

export const metadata = getProjectMetadata("destiny-news", {
  title: "Destiny News",
  description: "Conceito de portal editorial para notícias de Destiny.",
  authors: [
    {
      name: "Huann Vicente",
      url: new URL(
        process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
      )
    }
  ],
  openGraph: {
    title: "Bungie Destiny Portal - Huann Vicente",
    description:
      "Conceito de portal editorial dedicado ao universo de Destiny, reunindo notícias, atualizações e conteúdos sobre o jogo em uma experiência digital imersiva, com identidade visual inspirada no universo da franquia.",
    type: "website",
    siteName: "Huann Vicente",
    locale: "pt_BR",
    images: [
      {
        url: project.opengraph,
        alt: project.name
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    images: [project.opengraph]
  }
})

export default function DestinyNewsPage() {
  requireAccessibleProject("destiny-news")
  return (
    <>
      <GeneralInfo
        title="Bungie Destiny News"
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
