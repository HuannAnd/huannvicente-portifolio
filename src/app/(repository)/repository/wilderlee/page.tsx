import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

import { getProjectMetadata, requireAccessibleProject } from "@/services/projects/route"
import { getProjectBySlug } from "@/services/projects"

const project = getProjectBySlug("wilderlee")!
export const metadata = getProjectMetadata("wilderlee", {
  title: "Wilderlee Landing page",
  description: "Landing page criada para um personal trainer.",
  authors: [
    {
      name: "Huann Vicente",
      url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
    },
    {
      name: "Douglas Rodrigues",
      url: new URL("https://www.linkedin.com/in/douglas-rodrigues-310128276/")
    }
  ],
  openGraph: {
    title: "Wilderlee Landing Page - Huann Vicente",
    description: "Landing page feita para um cliente que reúne aspectos da academia de forma inteligente e chamativa. Criado por Huann Vicente e Douglas Rodrigues.",
    type: "website",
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

export default function WilderleePage() {
  requireAccessibleProject("wilderlee")
  return (
    <>
      <GeneralInfo
        title="Wilderlee Landing page"
        subtitle="Landing page criada para um personal trainer."
        image="/projects/wilderlee/poster.webp"
        services="Design e desenvolvimento"
        siteUrl="https://wilderlee-personaltrainer.vercel.app"
        repositoryUrl="https://github.com/CodeOndeOrganization/wilderlee-website"
      />
      <Summary>
        Uma experiência digital para apresentar o trabalho de um personal trainer.
      </Summary>
      <LiveSite
        video="/projects/wilderlee/video.mp4"
        alt="Prévia de Wilderlee Landing page"
      />
      <Snapshots>
        <video
          className="w-full"
          src="/projects/wilderlee/video2.mp4"
          width={1920}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
        />
        <img className="px-@gap w-full" src="/projects/wilderlee/mobile2.jpg" alt="" />
      </Snapshots>
      <NextProject currentSlug="wilderlee" />
    </>
  )
}
