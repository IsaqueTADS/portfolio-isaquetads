"use client"

import { Canvas } from "@react-three/fiber"
import { useEffect, useRef, useState } from "react"

import { TechScene } from "./tech-scene"

export function TechField() {
  const container = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(true)
  const [isReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setIsVisible(entry.isIntersecting)
    )
    if (container.current) observer.observe(container.current)
    return () => observer.disconnect()
  }, [])

  const loop = isVisible ? "always" : "never"

  return (
    <div
      ref={container}
      aria-hidden
      className="pointer-events-none absolute inset-0"
    >
      <Canvas
        flat
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 10], fov: 35 }}
        frameloop={isReducedMotion ? "demand" : loop}
        style={{ pointerEvents: "none" }}
      >
        <TechScene isStill={isReducedMotion} />
      </Canvas>
    </div>
  )
}
