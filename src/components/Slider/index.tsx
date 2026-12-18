'use client';

import { useLayoutEffect, useRef } from "react";
import useCursorProjectId from "@/components/Cursor/hooks/useCursorProjectId";

import gsap from "gsap";

import ProjectsService from '@/services/projects'
import useLoading from "@/components/Cursor/hooks/useLoading";

import FollowingMotion from "../Cursor/FollowingMotion";

interface Props {

}

export default function Slider({ }: Props) {
  const isLoading = useLoading()
  const projects = ProjectsService.getProjects()
  const ref = useRef<HTMLDivElement>(null)

  const projectId = useCursorProjectId()

  const imageWrapperRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const wrapper = imageWrapperRef.current

    if (!wrapper || isLoading) return

    const isDesktop = window.matchMedia("(min-width: 769px)").matches

    if (!isDesktop) return

    const index = projects.findIndex(
      project => project.id === projectId
    )

    const targetIndex = Math.max(-1, index)

    const tween = gsap.to(wrapper, {
      yPercent: -targetIndex * 101,
      ease: "power2.inOut",
      duration: 0.4,
      overwrite: "auto",
    })

    return () => {
      tween.kill()
    }
  }, [projectId, projects, isLoading])
  

  if (isLoading) return null

  return (
    <FollowingMotion
      damping={10}
      stiffness={100}
      mass={.2}
      restDelta={0.001}
    >
      <div 
      ref={ref} 
      className="
      relative 
      h-[35vh] 
      -z-20 
      overflow-hidden 
      rounded-lg 
      aspect-square 
      mix-blend-multiply 
      bg-blend-multiply 
      left-1/2 
      top-1/2 
      -translate-x-1/2 
      -translate-y-1/2
      ">
        <div 
          ref={imageWrapperRef}
          className="
            absolute 
            image-wrapper 
            w-full 
            h-full 
            top-0 
            left-0
            ">
          {projects.map(project => (
            <img 
             key={project.id} 
             src={project.poster} 
             alt={project.name}
             className="
              h-full 
              w-full 
              shrink-0
              object-cover 
              brightness-100 
              relative 
              aspect-square
              " />
            ))}
        </div>
      </div>
    </FollowingMotion>
  )
}