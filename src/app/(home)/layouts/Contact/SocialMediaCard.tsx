'use client';

import SlideInOnTriggerHover from "@/components/LettersSlideInOnTriggerHover";
import useSetCursor from "@/hooks/useSetCursor";
import useWindowViewport from "@/hooks/useWindowViewport";

interface Props {
  imageContent: React.ReactElement,
  name: string,
  index: number,
  artAuthor: string,
  href: string
}

export default function ClientSocialMedia({
  imageContent,
  name,
  href,
  index,
  artAuthor
}: Props) {
  const {width} = useWindowViewport()
  const isMobile = width <= 768

  const scrollSpeed = isMobile 
    ?  0 
    : (index % 2 === 0 
        ? 0.2 
        : 0.4
      )

  const setCursor = useSetCursor()
  const setCursorToHoverMode = () => setCursor({ mode: "hovered" })
  const setCursorToNormal = () => setCursor({ mode: "normal" })

  return (
    <SlideInOnTriggerHover.Root>
      <a
        onMouseEnter={setCursorToHoverMode}
        onMouseLeave={setCursorToNormal}
        target="_blank"
        href={href}
        data-scroll
        data-scroll-speed={scrollSpeed}
        className="@mobileAndTablet:w-full @desktop:w-[31vw] @desktop:even:right-0 aspect-square group/snapshot cursor-pointer relative overflow-hidden rounded-2xl bg-white"
      >
        {imageContent}
        <div className="absolute flex justify-between items-center w-full pb-4 px-4 bottom-0 text-white">
          <SlideInOnTriggerHover.Trigger>
            <small className="font-bold normal-case first-letter:inline-block @mobileAndTablet:text-[9px] overflow-hidden">&copy; {name}</small>
          </SlideInOnTriggerHover.Trigger>
          <SlideInOnTriggerHover.Trigger>
            <small className="float-right font-montserrat normal-case inline-block @mobileAndTablet:text-[9px] overflow-hidden">Art made by <span className="font-semibold text-inherit [font-size:_inherit]">{artAuthor}</span></small>
          </SlideInOnTriggerHover.Trigger>
        </div>
      </a>
    </SlideInOnTriggerHover.Root>
  )
}