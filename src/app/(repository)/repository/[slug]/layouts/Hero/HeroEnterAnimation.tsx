"user client"
import { createContext, useContext, useLayoutEffect, useRef } from "react"
import gsap from "gsap"

import ScrollTrigger from "gsap/ScrollTrigger"

interface Props extends React.PropsWithChildren { }

const RefContext = createContext<React.MutableRefObject<HTMLDivElement> | null>(null!)

export default function HeroEnterAnimation({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null!)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    let mm = gsap.matchMedia(ref)

    mm.add(
      {
        isDesktop: "(min-width: 769px)",
        isMobile: "(max-width: 768px)",
      },
      (context) => {
        let { isDesktop, isMobile } = context.conditions!

        const timeline = gsap.timeline()

        if (isDesktop) {
          timeline.set(
            "li",
            {
              opacity: 0
            }
          )
          timeline.set(
            "#image",
            {
              clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)"
            }
          )

          timeline.to(
            "li",
            {
              opacity: 1,
              stagger: 0.03,
              duration: .8,
              delay: 1.2,
            }
          )
          timeline.to(
            "#image",
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
              duration: .8,
              ease: "expo.out"
            }
          )
        } else if (isMobile) {
          timeline.set(
            "li",
            {
              opacity: 0
            }
          )
          timeline.set(
            "#image",
            {
              clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)"
            }
          )

          timeline.to(
            "#image",
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.2,
              delay: 1,
              ease: "power4.out"
            })
            .to(
              "li",
              {
                opacity: 1,
                duration: 0.8,
                stagger: 0.05
              }
            )
        }

      })

    return () => mm.revert()
  }, [])

  return (
    <RefContext.Provider value={ref}>
      {children}
    </RefContext.Provider>
  )
}

export function useHeroAnimationRef(){
  return useContext(RefContext)
}