import GeneralInfo from "../_layouts/GeneralInfo"
import Content from "../_layouts/Content"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

export const metadata = {
  title: "Wilderlee Landing page",
  description: "Landing page criada para um personal trainer.",
}

export default function WilderleePage() {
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

      <Content>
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

        <NextProject
          title="Deli Bliss"
          href="/repository/deli-bliss"
          image="/projects/deli-bliss/poster.webp"
        />
      </Content>
    </>
  )
}
