import { getNextPublicProject } from "@/services/projects"
import ProjectLink from "./ProjectLink"

interface Props {
  currentSlug: string
}

export default function NextProject({ currentSlug }: Props) {
  const project = getNextPublicProject(currentSlug)
  if (!project) return null

  const { name: title, poster: image, slug } = project
  const href = `/repository/${slug}`

  return (
    <section aria-label="Próximo projeto" className="flex justify-center pt-@section">
      <ProjectLink
        href={href}
        aria-label={`Próximo projeto: ${title}`}
        className="group/next relative block aspect-square w-[75%] max-w-[38rem] overflow-hidden outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#52aeff] @desktop:w-[60%]"
      >
        <img
          src={image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover brightness-50 transition-[transform,filter] duration-500 ease-smooth group-hover/next:scale-105 group-hover/next:brightness-75 motion-reduce:transition-none"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-white">
          <h5 className="@mobile:hidden">Próximo projeto</h5>
          <p className="leading-none tracking-[-0.04em]">{title}</p>
        </div>
      </ProjectLink>
    </section>
  )
}
