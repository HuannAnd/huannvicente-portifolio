"use client"

import { memo } from "react";

import useRedirectWithPageTransition from "@/hooks/useRedirectWithPageTransition";
import useSetCursor from '@/hooks/useSetCursor'

import formatTierInTwoChars from "@/utils/formatTer"
import { IProjectData } from "@/services/projects/type";

interface ProjectProps
  extends IProjectData,
  Omit<React.HTMLAttributes<HTMLDivElement>, "id"> {
  tags?: string,
}

function Project({
  name,
  id: projectId,
  slug,
  poster,
  isInMaintenance,
  tags = "Development and Design",
  ...props
}: ProjectProps) {
  const setCursor = useSetCursor()

  const redirectWithPageTransitionTo = useRedirectWithPageTransition()

  const setCursorToMaintenance = () => setCursor({ mode: "pressed", title: "Maintenance" })
  const setCursorToViewMore = () => setCursor({ mode: "hovered", title: "View", projectId: projectId })
  // const setCursorToHovered = () => setCursor({ mode: "hovered" })
  const setCursorToPressMode = () => setCursor({ mode: "pressed" })
  const setCursorToNormalMode = () => setCursor({ mode: "normal", title: null, projectId: null })

  function handleOnClick() {
    if (isInMaintenance) return setCursorToMaintenance()
    setCursorToNormalMode()
    redirectWithPageTransitionTo(`/repository/${slug}`)
  }

  function handleOnMouseEnter() {
    if (isInMaintenance) return setCursorToMaintenance()
    return setCursorToViewMore()
  }

  return (
    <div
      data-project
      className="group/project @desktop:py-@gap-y first-of-type:pt-0 @desktop:px-@gap @mobileAndTablet:border-b-[#222] py-@gap z-10 group/item [transform-origin:top] @mobileAndTablet:flex-col @mobileAndTablet:gap-11 @mobileAndTablet:justify-center flex bg-transparent relative cursor-pointer justify-between items-center h-auto"
      onClick={handleOnClick}
      onMouseEnter={handleOnMouseEnter}
      onMouseDown={setCursorToPressMode}
      onMouseLeave={setCursorToNormalMode}
    >
      <img
        className="@desktop:[display:none] @mobileAndTablet:aspect-square @mobileAndTablet:object-cover"
        src={poster}
        alt="Project Image"
      />
      <div className="flex w-full items-center justify-between">
        <h3 className="duration-300 group-hover/item:text-@white-100 text-[#232323] ease-smooth truncate">{name}</h3>
        <h5 className="absolute @desktop:right-@gap @mobileAndTablet:relative">{tags}</h5>
      </div>
    </div >
  );
}

export default memo(Project)