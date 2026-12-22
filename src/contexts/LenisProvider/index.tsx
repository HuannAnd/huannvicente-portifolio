"use client";
import { useEffect, useRef, type PropsWithChildren } from "react"
import { usePathname } from "next/navigation"

import { createContext, useContext } from "react"
import type { MutableRefObject } from "react"

import Lenis from "lenis"
import gsap from "gsap"

import ScrollTrigger from "gsap/ScrollTrigger"

export const LenisContext = createContext<
  MutableRefObject<Lenis | null> | null
>(null)

export default function LenisProvider({ children }: PropsWithChildren) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const lenis = new Lenis({ smoothWheel: !reduced, anchors: true, autoRaf: false })

    lenisRef.current = lenis
    const tick = (time: number) => lenis.raf(time * 1000)

    lenis.on("scroll", ScrollTrigger.update)
    gsap.ticker.add(tick)

    const ctx = gsap.context(() => {
      if (reduced) return
      document.querySelectorAll<HTMLElement>("[data-scroll-speed]").forEach(el => {
        const speed = Number(el.dataset.scrollSpeed)
        if (!Number.isFinite(speed)) return
        gsap.fromTo(el, { y: 0 }, {
          y: () => -window.innerHeight * speed,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true }
        })
      })
    })
    ScrollTrigger.refresh()
    return () => {
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [pathname])
  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>
}

export function useLenis() {
  return useContext(LenisContext)
}
