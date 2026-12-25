import GeneralInfo from "../_layouts/GeneralInfo"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import Snapshots from "../_layouts/Snapshots"
import NextProject from "../_layouts/NextProject"
import { getProjectMetadata } from "@/services/projects/route"
import { getProjectBySlug } from "@/services/projects"

const project = getProjectBySlug("mercantte")!

export const metadata = getProjectMetadata("mercantte", {
  title: "Mercantte",
  description: "Site de plantas descobertas pelo mundo ao redor.",
  authors: [{
    name: "Huann Vicente", 
    url: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
  }],
  openGraph: {
    title: "Mercantte - Huann Vicente",
    description: "Projeto que consome diversas plantas ao redor do mundo. criado por Huann Vicente.",
    type: "website",
    siteName: "Huann Vicente",
    locale: "pt-BR",
    images: [
      {
        url: project.opengraph,
        alt: project.name,
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [project.opengraph]
  }
})

export default function MercanttePage() {
  return (
    <>
      <GeneralInfo
        title="Mercantte"
        subtitle="Site de plantas descobertas pelo mundo ao redor."
        image="/projects/mercantte/cover.jpg"
        services="Design e desenvolvimento"
        siteUrl="https://mercantte-3opo4uquw-huannand.vercel.app/"
        repositoryUrl="https://github.com/HuannAnd/Mercantte"
      />
      <Summary>
        Creating a plant landing page, being Light, Simple and Smart
      </Summary>
      <LiveSite
        image="/projects/mercantte/1.jpg"
        alt="Prévia de Mercantte"
      />
      <Snapshots label="Design & interface">
        <img src="/projects/mercantte/2.jpg" alt="Interface de Mercantte — 1" loading="lazy" />
      </Snapshots>
      <NextProject currentSlug="mercantte" />
    </>
  )
}
