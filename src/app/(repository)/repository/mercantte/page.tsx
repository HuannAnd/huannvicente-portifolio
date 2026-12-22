import GeneralInfo from "../_layouts/GeneralInfo"
import Content from "../_layouts/Content"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import Snapshots from "../_layouts/Snapshots"
import NextProject from "../_layouts/NextProject"

export const metadata = {
  title: "Mercantte",
  description: "Site de plantas descobertas pelo mundo ao redor.",
}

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

      <Content>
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

        <NextProject
          title="Synergy"
          href="/repository/synergy"
          image="/projects/synergy/poster.webp"
        />
      </Content>
    </>
  )
}
