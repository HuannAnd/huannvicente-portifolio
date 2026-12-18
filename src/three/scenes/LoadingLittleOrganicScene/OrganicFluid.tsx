'use client';

import { useRef } from "react";

import * as THREE from 'three'

import { ThreeElements, useFrame } from '@react-three/fiber'

interface Props { }

export default function OrganicFluid({ }: Props) {
  const mesh = useRef<THREE.Mesh>(null!)
  const geometry = useRef<THREE.SphereGeometry>(null!)
  const shader = useRef<ThreeElements["noiseShaderMaterial"]>(null!)

  useFrame((state, dt) => {
    shader.current.uTime = state.clock.getElapsedTime() / .8

    mesh.current.rotation.z -= dt
    mesh.current.rotation.y += dt
  })

  return (
    <mesh ref={mesh} scale={0.08} position={[0, 0, -20]}>
      <sphereGeometry ref={geometry} args={[5, 25, 25]} />
      <noiseShaderMaterial
        uBump={0.3}
        uColor="#cc6804"
        ref={shader as any} />
    </mesh>
  )
}