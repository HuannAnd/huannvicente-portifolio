"use client"

import { createContext, useContext, useEffect, useRef } from "react"
import type { MutableRefObject, PropsWithChildren } from "react"
import { usePathname } from "next/navigation"

import type Lenis from "lenis"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

const MOBILE_QUERY = "(max-width: 768px), (hover: none) and (pointer: coarse)"
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"

export const LenisContext = createContext<
  MutableRefObject<Lenis | null> | null
>(null)

export default function LenisProvider({ children }: PropsWithChildren) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY)
    const initialMode = media.matches
    let timer: number | undefined

    function handleChange() {
      window.clearTimeout(timer)

      if (media.matches === initialMode) return

      timer = window.setTimeout(() => {
        if (media.matches !== initialMode) {
          window.location.reload()
        }
      }, 250)
    }

    media.addEventListener("change", handleChange)

    return () => {
      media.removeEventListener("change", handleChange)
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const shouldUseNativeScroll = () =>
      window.matchMedia(MOBILE_QUERY).matches ||
      window.matchMedia(REDUCED_MOTION_QUERY).matches

    if (shouldUseNativeScroll()) {
      ScrollTrigger.refresh()
      return
    }

    let cancelled = false
    let cleanup = () => {}

    async function initializeLenis() {
      const { default: Lenis } = await import("lenis")

      if (cancelled || shouldUseNativeScroll()) return

      const lenis = new Lenis({
        smoothWheel: true,
        anchors: true,
        autoRaf: false,
      })

      lenisRef.current = lenis

      const tick = (time: number) => lenis.raf(time * 1000)
      let ctx: ReturnType<typeof gsap.context> | undefined

      cleanup = () => {
        ctx?.revert()
        gsap.ticker.remove(tick)
        lenis.destroy()

        if (lenisRef.current === lenis) {
          lenisRef.current = null
        }
      }

      lenis.on("scroll", ScrollTrigger.update)
      gsap.ticker.add(tick)

      ctx = gsap.context(() => {
        document.querySelectorAll<HTMLElement>("[data-scroll-speed]").forEach(el => {
          const speed = Number(el.dataset.scrollSpeed)

          if (!Number.isFinite(speed) || speed === 0) return

          gsap.fromTo(el, { y: 0 }, {
            y: () => -window.innerHeight * speed,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
        })
      })

      ScrollTrigger.refresh()
    }

    void initializeLenis().catch(error => {
      if (cancelled) return

      cleanup()
      cleanup = () => {}

      console.error("[Lenis] Falha ao inicializar:", error)
      ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      cleanup()
    }
  }, [pathname])

  return (
    <LenisContext.Provider value={lenisRef}>
      {children}
    </LenisContext.Provider>
  )
}

export function useLenis() {
  return useContext(LenisContext)
}
