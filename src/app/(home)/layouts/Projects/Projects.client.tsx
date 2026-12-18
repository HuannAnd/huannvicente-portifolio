'use client';

import { useLayoutEffect, useRef } from "react";

import Polygon from "@/components/Polygon";
import LettersSlideInOnView from "@/components/LettersSlideInOnView";

import Project from "./Project";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { IProjectData } from "@/services/projects/type";

interface Props {
  projects: IProjectData[]
}

export default function ClientProjects({ projects }: Props) {
  const ref = useRef(null)
  const quantityOfProjects = projects.length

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
      className="@desktop:min-h-screen relative mx-auto h-auto pt-@section px-@container"
      data-name="Projects"
    >
      <LettersSlideInOnView trigger="#projects" threshold={20}>
        <h2 className="text-@white-100">
          A cada solução uma nova experiência de <br /> usuário. E para mim é um novo desafio.
        </h2>
      </LettersSlideInOnView>
      <div className="pt-@section">
        <h5 className="mix-blend-difference mb-4 w-max text-@white-100 uppercase">TRABALHOS</h5>
        <div className="h-auto w-full flex flex-col">
          {projects.map((x, i) => <Project {...x} key={`Project_${i}`} />)}
        </div>
      </div>
    </section>
  )
}