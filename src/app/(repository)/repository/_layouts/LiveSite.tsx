"use client";
import cn from "@/utils/cn"

interface Props {
  label?: string
  image?: string
  video?: string
  alt?: string
  className?: string
}

export default function LiveSite({
  label = "Visualização",
  image,
  video,
  alt = "Prévia do projeto",
  className,
}: Props) {
  if (!image && !video) return null

  return (
    <section 
    aria-label={label} 
    className={cn(
      "px-@container",
      className
    )}
    >
      <h5 className="mb-2">
        {label}
      </h5>
      <figure className="mx-auto w-full">
        <div className="relative w-full rounded-[2px] border border-[#353535] bg-[#1c1c1c] p-[0.75%] shadow-[0_0_20px_rgba(255,255,255,0.05)]">
          <div className="relative aspect-video w-full overflow-hidden bg-[#101010]">
            {video ? (
              <video
                src={video}
                poster={image}
                aria-label={alt}
                className="absolute inset-0 h-full w-full object-cover"
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <img
                src={image}
                alt={alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
          </div>
          <div aria-hidden="true" className="absolute bottom-[0.5%] left-1/2 h-[2px] w-[2px] -translate-x-1/2 rounded-full bg-white/30" />
        </div>

        <div aria-hidden="true" className="relative mx-auto w-full pt-[15%]">
          <div className="absolute left-1/2 top-0 h-[86%] w-[3.2%] -translate-x-1/2 bg-[linear-gradient(90deg,#111,#353535_50%,#171717)]" />
          <div className="absolute bottom-0 left-1/2 h-[18%] w-[67%] -translate-x-1/2 bg-[#292929] [clip-path:polygon(0_75%,50%_0,100%_75%,100%_100%,50%_40%,0_100%)]" />
        </div>
      </figure>
    </section>
  )
}
