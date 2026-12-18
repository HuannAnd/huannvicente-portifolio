"use client"

import { useLayoutEffect, useRef } from "react"

import gsap from "gsap"

import cn from "@/utils/cn"
import ProjectsService from "@/services/projects"

import useCursorProjectId from "@/components/Cursor/hooks/useCursorProjectId"
import useLoading from "@/components/Cursor/hooks/useLoading"

import FollowingMotion from "../Cursor/FollowingMotion"

interface Props {
  variant?: "default" | "highlighted"
  className?: string
}

export default function BalloonSlider({
  variant = "default",
  className,
}: Props) {
  const isLoading = useLoading()
  const projectId = useCursorProjectId()

  const projects = ProjectsService.getProjects()

  const balloonRef = useRef<HTMLDivElement>(null)
  const imageWrapperRef = useRef<HTMLDivElement>(null)
  const textWrapperRef = useRef<HTMLDivElement>(null)

  const initialized = useRef(false)

  useLayoutEffect(() => {
    const balloon = balloonRef.current
    const imageWrapper = imageWrapperRef.current
    const textWrapper = textWrapperRef.current

    if (isLoading || !balloon || !imageWrapper || !textWrapper) {
      initialized.current = false
      return
    }

    if (!window.matchMedia("(min-width: 769px)").matches) return

    const index = projects.findIndex(
      project => project.id === projectId
    )

    const timeline = gsap.timeline({
      defaults: {
        duration: 0.4,
        ease: "power2.inOut",
        overwrite: "auto",
      },
    })

    // Esconde quando não existe projeto selecionado
    if (index === -1) {
      timeline.to(balloon, {
        autoAlpha: 0,
        duration: 0.2,
      })

      return () => {
        timeline.kill()
      }
    }

    const tracks = [imageWrapper, textWrapper]

    // Evita atravessar todos os slides na primeira aparição
    if (!initialized.current) {
      gsap.set(tracks, {
        yPercent: -index * 100,
      })

      initialized.current = true
    }

    // Sincroniza os dois sliders
    timeline
      .to(balloon, {
        autoAlpha: 1,
        duration: 0.25,
      }, 0)
      .to(tracks, {
        yPercent: -index * 100,
      }, 0)

    return () => {
      timeline.kill()
    }
  }, [projectId, projects, isLoading])

  if (isLoading) return null

  return (
    <FollowingMotion
      damping={10}
      stiffness={100}
      mass={0.2}
      restDelta={0.001}
    >
      <div
        ref={balloonRef}
        className={cn(
          "relative w-[35vh] -z-20",
          "left-full top-[2rem]",
          "-translate-x-1/2 -translate-y-full",
          "pointer-events-none opacity-0 invisible",
          "@mobileAndTablet:hidden",
          className
        )}
      >
        <div className="relative w-full aspect-square overflow-hidden">
          <div
            ref={imageWrapperRef}
            className="absolute inset-0 flex flex-col"
          >
            {projects.map(project => (
              <img
                key={project.id}
                src={project.poster}
                alt={project.name}
                className="block w-full h-full shrink-0 object-cover"
              />
            ))}
          </div>
        </div>
        <div
          data-variant={variant}
          className="balloon-card relative isolate h-[3.9583vw]"
        >
          <div className="relative h-full overflow-hidden mx-[1.0417vw]">
            <div
              ref={textWrapperRef}
              className="absolute inset-0 flex flex-col"
            >
              {projects.map(project => (
                <div
                  key={project.id}
                  className="flex items-center w-full h-full shrink-0 "
                >
                  <span
                    className="
                      font-alte font-normal text-white
                      text-[16px]
                      spacing-[-0.03em]
                      leading-[1.05] tracking-[-0.03em]
                      line-clamp-2
                    "
                  >
                    {project.cursorText ?? project.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </FollowingMotion>
  )
}