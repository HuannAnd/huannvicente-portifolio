'use client';

import { useLayoutEffect, useRef } from "react";

import * as THREE from 'three'

import { ThreeElements, useFrame } from '@react-three/fiber'

import gsap from "gsap";


interface Props { }

export default function OrganicFluid({ }: Props) {
  const mesh = useRef<THREE.Mesh>(null!)
  const geometry = useRef<THREE.SphereGeometry>(null!)
  const shader = useRef<ThreeElements["noiseShaderMaterial"]>(null!)

  useLayoutEffect(() => {
    if (!mesh.current) return

    const mm = gsap.matchMedia()

    mm.add(
      {
        isDesktop: "(min-width: 769px)",
        isMobile: "(max-width: 768px)"
      },
      context => {
        let { isDesktop } = context.conditions!

        gsap.to(mesh.current.position, { 
          y: 0, 
          duration: isDesktop ? 3 : 0
        })
      }
    )

    return () => {
      mm.revert()
    }
  }, [])

  useFrame((state, dt) => {
    if (!mesh.current || !shader.current) return

    shader.current.uTime = state.clock.getElapsedTime() / 5

    mesh.current.rotation.x += dt
    mesh.current.rotation.y += dt
  })

  return (
    <mesh ref={mesh} position={[0, -100, -20]}>
      <sphereGeometry ref={geometry} args={[5, 1000, 1000]} />
      <noiseShaderMaterial
        uBump={0.3}
        uColor="#cc6804"
        ref={shader as any} />
    </mesh>
  )
}