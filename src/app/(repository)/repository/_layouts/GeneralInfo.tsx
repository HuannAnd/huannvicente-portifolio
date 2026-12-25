import cn from "@/utils/cn"

interface Props {
  title: string
  subtitle?: string
  image: string
  services?: string
  author?: string
  date?: string
  siteUrl?: string
  repositoryUrl?: string
  imageClassName?: string
}

export default function GeneralInfo({
  title,
  subtitle,
  image,
  services,
  author = "Huann Vicente",
  date,
  siteUrl,
  repositoryUrl,
  imageClassName,
}: Props) {
  return (
    <section className="mx-auto grid w-full grid-cols-1 gap-y-6 @desktop:grid-cols-[18%_64%_18%] @desktop:gap-y-[7.5vw]">
      <div className="order-2 @mobileAndTablet:px-@container @desktop:order-1 @desktop:col-start-2 @desktop:row-start-1 @desktop:text-center">
        <h1 className="normal-case text-[clamp(1.875rem,3.5vw,4.5rem)] font-normal leading-[0.95] tracking-[-0.04em] text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-[38ch] text-[clamp(0.875rem,1.2vw,1.25rem)] leading-tight text-white/70 @desktop:mx-auto">
            {subtitle}
          </p>
        )}
      </div>

      <div className="order-1  @desktop:order-3 @desktop:col-start-2 @desktop:row-start-2">
        <img
          src={image}
          alt={title}
          className={cn(
            "block aspect-[2.15/1] w-full min-h-[35vh] rounded-[3px] bg-[#101010] object-cover",
            imageClassName
          )}
        />
      </div>

      <aside aria-label="Informações do projeto" className="order-3 @mobileAndTablet:px-@container flex min-w-0 flex-col gap-5 @desktop:order-2 @desktop:col-start-1 @desktop:row-start-2 @desktop:pr-[1.5vw] @desktop:pl-[2vw]">
        <dl className="flex flex-col gap-[clamp(1rem,1.6vw,2rem)]">
          {services && (
            <div>
              <dt className="mb-1 text-[clamp(0.65rem,0.7vw,0.9rem)] uppercase tracking-[0.18em] text-white/50">
                <h5>Serviços</h5> 
              </dt>
              <dd className="text-[clamp(0.8rem,1vw,1.1rem)] leading-tight text-white">{services}</dd>
            </div>
          )}
          <div>
            <dt className="mb-1 text-[clamp(0.65rem,0.7vw,0.9rem)] uppercase tracking-[0.18em] text-white/50">
              <h5>Autor</h5>
            </dt>
            <dd className="text-[clamp(0.8rem,1vw,1.1rem)] leading-tight text-white">{author}</dd>
          </div>
          {date && (
            <div>
              <dt className="mb-1 text-[clamp(0.65rem,0.7vw,0.9rem)] uppercase tracking-[0.18em] text-white/50">Data</dt>
              <dd className="text-[clamp(0.8rem,1vw,1.1rem)] leading-tight text-white">{date}</dd>
            </div>
          )}
        </dl>
        {(siteUrl || repositoryUrl) && (
          <div className="flex flex-wrap gap-x-5 gap-y-3 @desktop:flex-col">
            {siteUrl && (
              <a className="w-fit text-[clamp(0.8rem,0.9vw,1rem)] text-white/70 underline underline-offset-4 transition-colors hover:text-white" href={siteUrl} target="_blank" rel="noopener noreferrer">
                Visitar site ↗
              </a>
            )}
            {repositoryUrl && (
              <a className="w-fit text-[clamp(0.8rem,0.9vw,1rem)] text-white/70 underline underline-offset-4 transition-colors hover:text-white" href={repositoryUrl} target="_blank" rel="noopener noreferrer">
                Repositório ↗
              </a>
            )}
          </div>
        )}
      </aside>
    </section>
  )
}
