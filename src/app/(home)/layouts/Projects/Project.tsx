"use client"

import { memo } from "react";

import useRedirectWithPageTransition from "@/hooks/useRedirectWithPageTransition";
import useSetCursor from '@/hooks/useSetCursor'

import formatTierInTwoChars from "@/utils/formatTer"
import { IProjectData } from "@/services/projects/type";
import useWindowViewport from "@/hooks/useWindowViewport";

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
  cursorText,
  isInMaintenance,
  tags = "Development and Design",
  ...props
}: ProjectProps) {
  const setCursor = useSetCursor()
  const { width } = useWindowViewport()
  
  const isMobile = width <= 768
  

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
      className="group/project @desktop:py-@gap-y @mobileAndTablet:bg-[#151414] first-of-type:pt-0 @desktop:px-@gap @mobileAndTablet:border-b-[#222] mb-0 @mobileAndTablet:mb-8 @mobileAndTablet:pb-@gap-y z-10 group/item [transform-origin:top] @mobileAndTablet:flex-col @mobileAndTablet:gap-11 @mobileAndTablet:justify-center flex bg-transparent relative cursor-pointer justify-between items-center h-auto"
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
      <div className="flex @desktop:flex-row @mobileAndTablet:flex-col w-full @desktop:items-center @mobileAndTablet:px-@container justify-between">
        <h3 className="duration-300 @desktop:group-hover/item:text-@white-100 @mobileAndTablet:mb-2 @desktop:text-[#232323] @mobileAndTablet:text-@white-100 ease-smooth truncate">{name}</h3>
        <h5 className="absolute @mobileAndTablet:text-[11px] @mobileAndTablet:mb-8 @desktop:right-@gap @mobileAndTablet:relative">{tags}</h5>
        {isMobile && <p>{cursorText}</p>}
      </div>
    </div >
  );
}

export default memo(Project)