"use client";

import dynamic from 'next/dynamic'

import { Suspense, useRef, useState } from 'react'

import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei';
import useWindowViewport from '@/hooks/useWindowViewport';

const OrganicFluid = dynamic(() => import("./OrganicFluid"), { ssr: false })
const SlowOrganicFluid = dynamic(() => import("./SlowOrganicFluid"), { ssr: false })

import Camera from './Camera'

import "@/three/shaders"

export default function OrganicFluidFloatingScene({
  depth = 30
}) {
  const [dpr, setDpr] = useState(1)
  const ref = useRef<HTMLCanvasElement>(null!)
  const { width } = useWindowViewport()
  const isMobile = width <= 768

  return (
    <Canvas
      className='top-0 left-0 @mobile:absolute fixed h-screen w-screen -z-[50]'
      style={{
        height: "100vh",
        // zIndex: -99,
        top: 0,
        left: 0,
        position: isMobile ? "absolute" : "fixed",
        width: "100vw",
      }}
      ref={ref}
      gl={{
        antialias: true,
        alpha: true
      }}
      camera={{
        position: [0, 0, 140],
        fov: 20,
        near: 0.01,
        far: depth + 300
      }}
    >
      <Suspense fallback={null}>
        {isMobile ? (
          <SlowOrganicFluid />
        ) : (
          <OrganicFluid />
        )}
      </Suspense>
      <PerformanceMonitor
        onDecline={() => setDpr(prev => Math.max(prev - 0.1, 0.5))}
        onIncline={() => setDpr(prev => Math.min(prev + 0.05, 1.5))}
      />
      <color attach="background" args={["#050505"]} />
      <Camera />
    </Canvas>
  )
}