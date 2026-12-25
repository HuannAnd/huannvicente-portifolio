import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"
import { getProjectBySlug } from "@/services/projects"

const project = getProjectBySlug("vitals")!

export const metadata = getProjectMetadata("vitals", {
  title: "Vitals App",
  description: "Design digital voltado à saúde e à performance.",
  authors: [
    {
      name: "Huann Vicente",
      url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
    },
    {
      name: "Vinícius de Oliveira", 
      url: new URL("https://www.linkedin.com/in/vinicius-de-oliveira-2273821a0/")
    }
  ],
  openGraph: {
    title: "Vitals App - Huann Vicente",
    description: "Aplicação web criada para avaliar a performance e montar os treinos. Criado por Huann Vicente e Vinicius de Oliveira.",
    type: "website",
    siteName: "Huann Vicente",
    locale: "pt-BR",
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

export default function VitalsPage() {
  requireAccessibleProject("vitals")
  return (
    <>
      <GeneralInfo
        title="Vitals App"
        subtitle="Design digital voltado à saúde e à performance."
        image="/projects/vitals/cover.jpg"
        services="Design"
      />
      <Summary>Fitness, moderno e inteligente. Um design completo.</Summary>
      <LiveSite
        video="/projects/vitals/video1.mp4"
        alt="Prévia de Vitals App"
      />
      <Snapshots>
        <video
          className="w-full"
          src="/projects/vitals/video2.mp4"
          width={1920}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
        />
      </Snapshots>
      <NextProject currentSlug="vitals" />
    </>
  )
}
