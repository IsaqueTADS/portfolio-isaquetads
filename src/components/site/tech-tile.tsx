"use client"

import { useFrame } from "@react-three/fiber"
import { useEffect, useMemo, useRef } from "react"
import type { BufferGeometry, Group } from "three"

import { createLogoGeometry } from "@/lib/logo-geometry"

interface TechTileProps {
  geometry: BufferGeometry
  path: string
  tile: string
  mark: string
  position: [number, number, number]
  size: number
  phase: number
  isStill: boolean
}

export function TechTile({
  geometry,
  path,
  tile,
  mark,
  position,
  size,
  phase,
  isStill,
}: TechTileProps) {
  const group = useRef<Group>(null)
  const intro = useRef(0)
  const logo = useMemo(() => createLogoGeometry(path), [path])

  useEffect(() => () => logo.dispose(), [logo])

  useFrame(({ clock }, delta) => {
    if (!group.current || isStill) return
    const time = clock.elapsedTime + phase
    intro.current = Math.min(intro.current + delta * 0.7, 1)
    const eased = 1 - Math.pow(1 - intro.current, 4)
    group.current.scale.setScalar(size * eased)
    group.current.position.y = position[1] + Math.sin(time * 0.8) * 0.16
    group.current.rotation.x = -0.2 + Math.sin(time * 0.5) * 0.2
    group.current.rotation.y =
      Math.cos(time * 0.4) * 0.45 + (1 - eased) * Math.PI * 2
    group.current.rotation.z = Math.sin(time * 0.3) * 0.14
  })

  return (
    <group
      ref={group}
      position={position}
      rotation={[-0.2, position[0] > 0 ? -0.4 : 0.4, 0]}
      scale={isStill ? size : 0}
    >
      <mesh geometry={geometry}>
        <meshStandardMaterial color={tile} roughness={0.35} metalness={0.05} />
      </mesh>
      <mesh geometry={logo} position={[0, 0, 0.26]}>
        <meshStandardMaterial color={mark} roughness={0.3} metalness={0.1} />
      </mesh>
    </group>
  )
}
