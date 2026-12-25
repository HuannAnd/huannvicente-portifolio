'use client';

import { useLayoutEffect, useRef, useState } from "react";

import LettersSlideInOnView from "@/components/LettersSlideInOnView";
import { Button } from "@/components/Button"

import Project from "./Project";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { IProjectData } from "@/services/projects/type";

interface Props {
  projects: IProjectData[]
}

export default function ClientProjects({ projects }: Props) {
  const ref = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const displayableProjects = 4
  const restProjects = Math.max(0, projects.length - displayableProjects)
  const visibleProjects = expanded ? projects : projects.slice(0, displayableProjects)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    let mm = gsap.matchMedia(ref)
    mm.add(
      {
        isMobile: "(max-width: 768px)"
      },
      (context) => {
        let { isMobile } = context.conditions!

        if (isMobile) return
        const timeline = gsap.timeline()

        timeline.set(
          "[data-project]",
          {
            y: "-100%",
            filter: "blur(10px)",
            opacity: 0,
            scrollTrigger: {
              trigger: "#projects",
              start: "-=20px center",
              onEnter: () => {
                timeline.to(
                  "[data-project]",
                  {
                    stagger: .1,
                    duration: .8,
                    transform: "scaleX(1)",
                    ease: "expo.inOut",
                    opacity: 1,
                    filter: "blur(0px)"
                  }
                )
              }
            },
          }
        )
      }
    )

    return () => mm.revert()
  },
    [ref]
  )

  return (
    <section
      id="projects"
      ref={ref}
      className="@desktop:min-h-screen relative bg-[linear-gradient(0deg,#050505_59%,rgba(5,5,5,0.74)_87%,transparent_100%)] mx-auto h-auto pt-@section px-@container"
      data-name="Projects"
    >
      <LettersSlideInOnView trigger="#projects" threshold={20}>
        <h2 className="text-@white-100">
          A cada solução uma nova experiência de <br /> usuário. E para mim é um novo desafio.
        </h2>
      </LettersSlideInOnView>
      <div className="pt-@section @mobileAndTablet:pt-8">
        <h5 className="mix-blend-difference mb-4 w-max text-@white-100 uppercase">TRABALHOS</h5>
        <div className="h-auto w-full flex flex-col">
          {visibleProjects.map((x, i) => <Project {...x} tags={x.category} key={`Project_${i}`} />)}
        </div>
        {restProjects > 0 && (
          <Button.Root
            className="mx-auto block w-[25%] mt-8"
            aria-expanded={expanded}
            aria-controls="public-projects-list"
            onClick={() => setExpanded(previous => !previous)}
          >
            <Button.Label>{expanded ? "Ver Menos" : "Ver Mais"}</Button.Label>
            {!expanded && <Button.Icon>{restProjects}</Button.Icon>}
          </Button.Root>
        )}
      </div>
    </section>
  )
}