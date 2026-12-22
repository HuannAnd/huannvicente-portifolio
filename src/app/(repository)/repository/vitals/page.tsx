import GeneralInfo from "../_layouts/GeneralInfo"
import Content from "../_layouts/Content"
import Summary from "../_layouts/Summary"
import LiveSite from "../_layouts/LiveSite"
import NextProject from "../_layouts/NextProject"
import Snapshots from "../_layouts/Snapshots"

export const metadata = {
  title: "Vitals App",
  description: "Design digital voltado à saúde e à performance.",
}

export default function VitalsPage() {
  return (
    <>
      <GeneralInfo
        title="Vitals App"
        subtitle="Design digital voltado à saúde e à performance."
        image="/projects/vitals/cover.jpg"
        services="Design"
      />

      <Content>
        <Summary>
          Fitness, moderno e inteligente. Um design completo.
        </Summary>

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

        <NextProject
          title="Invilla reworking"
          href="/repository/invilla"
          image="/projects/invilla/poster.webp"
        />
      </Content>
    </>
  )
}
