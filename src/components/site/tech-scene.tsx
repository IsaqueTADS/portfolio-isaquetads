"use client"

import { useFrame, useThree } from "@react-three/fiber"
import { useEffect, useMemo, useRef } from "react"
import type { Group } from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

import { techTiles } from "@/data/tech-tiles"
import { TechTile } from "./tech-tile"

export function TechScene({ isStill }: { isStill: boolean }) {
  const group = useRef<Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const viewport = useThree((state) => state.viewport)
  const geometry = useMemo(
    () => new RoundedBoxGeometry(1, 1, 0.46, 5, 0.18),
    []
  )

  useEffect(() => () => geometry.dispose(), [geometry])

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointer.current.x = event.clientX / window.innerWidth - 0.5
      pointer.current.y = event.clientY / window.innerHeight - 0.5
    }

    window.addEventListener("pointermove", handlePointerMove)
    return () => window.removeEventListener("pointermove", handlePointerMove)
  }, [])

  useFrame((_, delta) => {
    if (!group.current || isStill) return
    const ease = Math.min(delta * 3, 1)
    const { rotation, position } = group.current
    rotation.y += (pointer.current.x * 0.25 - rotation.y) * ease
    rotation.x += (pointer.current.y * 0.18 - rotation.x) * ease
    const lift = (window.scrollY / window.innerHeight) * viewport.height * 0.5
    position.y += (Math.min(lift, viewport.height) - position.y) * ease
  })

  const isNarrow = viewport.aspect < 1
  const visible = techTiles.filter((tile) => !isNarrow || !tile.isWideOnly)

  return (
    <>
      <ambientLight intensity={1.9} />
      <directionalLight position={[3, 5, 6]} intensity={1.5} />
      <directionalLight position={[-6, -2, 2]} intensity={0.6} />
      <group ref={group}>
        {visible.map((tile, index) => (
          <TechTile
            key={tile.name}
            geometry={geometry}
            path={tile.path}
            tile={tile.tile}
            mark={tile.mark}
            position={[
              tile.x * viewport.width * (isNarrow ? 0.95 : 1),
              tile.y * viewport.height,
              tile.z,
            ]}
            size={tile.size * (isNarrow ? 0.52 : 1)}
            phase={index * 1.7}
            isStill={isStill}
          />
        ))}
      </group>
    </>
  )
}
