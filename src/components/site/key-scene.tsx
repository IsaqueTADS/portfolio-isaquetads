"use client"

import { useFrame, useThree } from "@react-three/fiber"
import { useEffect, useMemo, useRef } from "react"
import type { Group } from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

import { keyPlacements } from "@/data/keys"
import { Keycap } from "./keycap"

function readColor(name: string) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim()
}

export function KeyScene({ isStill }: { isStill: boolean }) {
  const group = useRef<Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const viewport = useThree((state) => state.viewport)
  const geometry = useMemo(
    () => new RoundedBoxGeometry(1, 1, 0.62, 5, 0.16),
    []
  )
  const colors = useMemo(
    () => ({
      face: readColor("--key-face"),
      dark: readColor("--key-dark"),
      accent: readColor("--key-accent"),
    }),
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
    position.y += (lift - position.y) * ease
  })

  const isNarrow = viewport.aspect < 1
  const visible = keyPlacements.filter((key) => !isNarrow || !key.isWideOnly)

  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[3, 5, 6]} intensity={2.2} />
      <pointLight position={[-6, -3, 3]} intensity={40} color={colors.accent} />
      <group ref={group}>
        {visible.map((key, index) => (
          <Keycap
            key={key.label}
            geometry={geometry}
            label={key.label}
            color={colors[key.tone]}
            ink={key.tone === "dark" ? colors.face : colors.dark}
            position={[
              key.x * viewport.width * (isNarrow ? 0.95 : 1),
              key.y * viewport.height,
              key.z,
            ]}
            size={key.size * (isNarrow ? 0.48 : 1)}
            phase={index * 1.7}
            isStill={isStill}
          />
        ))}
      </group>
    </>
  )
}
