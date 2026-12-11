"use client"

import { useFrame } from "@react-three/fiber"
import { useEffect, useMemo, useRef } from "react"
import {
  CanvasTexture,
  SRGBColorSpace,
  type BufferGeometry,
  type Group,
} from "three"

import { createLabelCanvas } from "@/lib/label-canvas"

interface KeycapProps {
  geometry: BufferGeometry
  label: string
  color: string
  ink: string
  position: [number, number, number]
  size: number
  phase: number
  isStill: boolean
}

export function Keycap({
  geometry,
  label,
  color,
  ink,
  position,
  size,
  phase,
  isStill,
}: KeycapProps) {
  const group = useRef<Group>(null)
  const intro = useRef(0)
  const texture = useMemo(() => {
    const canvasTexture = new CanvasTexture(createLabelCanvas(label, ink))
    canvasTexture.colorSpace = SRGBColorSpace
    canvasTexture.anisotropy = 4
    return canvasTexture
  }, [label, ink])

  useEffect(() => () => texture.dispose(), [texture])

  useFrame(({ clock }, delta) => {
    if (!group.current || isStill) return
    const time = clock.elapsedTime + phase
    intro.current = Math.min(intro.current + delta * 0.7, 1)
    const eased = 1 - Math.pow(1 - intro.current, 4)
    group.current.scale.setScalar(size * eased)
    group.current.position.y = position[1] + Math.sin(time * 0.8) * 0.16
    group.current.rotation.x = -0.25 + Math.sin(time * 0.5) * 0.22
    group.current.rotation.y =
      Math.cos(time * 0.4) * 0.4 + (1 - eased) * Math.PI * 2
    group.current.rotation.z = Math.sin(time * 0.3) * 0.18
  })

  return (
    <group
      ref={group}
      position={position}
      rotation={[-0.25, position[0] > 0 ? -0.4 : 0.4, 0]}
      scale={isStill ? size : 0}
    >
      <mesh geometry={geometry}>
        <meshStandardMaterial color={color} roughness={0.32} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0, 0.315]}>
        <planeGeometry args={[0.78, 0.78]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
    </group>
  )
}
