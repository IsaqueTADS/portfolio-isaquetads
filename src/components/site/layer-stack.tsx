"use client"

import Image from "next/image"
import type { PointerEvent } from "react"

import type { Showcase } from "@/data/showcase"
import { cn } from "@/lib/utils"

const depths = [70, 120, 170]

const layerPositions = [
  "top-[-6%] left-[-3%]",
  "top-[42%] right-[-4%]",
  "bottom-[-8%] left-[10%]",
]

export function LayerStack({ project }: { project: Showcase }) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty("--tilt-x", `${y * -16}deg`)
    event.currentTarget.style.setProperty("--tilt-y", `${x * 24}deg`)
  }

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty("--tilt-x")
    event.currentTarget.style.removeProperty("--tilt-y")
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="mx-auto flex h-full w-full max-w-2xl items-center justify-center perspective-stage"
    >
      <div className="relative aspect-16/10 max-h-[52svh] w-[88%] [transform:rotateX(var(--tilt-x,6deg))_rotateY(var(--tilt-y,-16deg))] transition-transform duration-300 ease-out preserve-3d">
        <div className="absolute inset-0 [transform:translateZ(-40px)] rounded-2xl bg-ink/50" />

        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-border bg-ink shadow-2xl">
          <div aria-hidden className="flex gap-1.5 px-3 py-2.5">
            <span className="size-2 rounded-full bg-paper/40" />
            <span className="size-2 rounded-full bg-paper/40" />
            <span className="size-2 rounded-full bg-paper/40" />
          </div>
          <div className="relative flex-1">
            {project.image ? (
              <Image
                src={project.image}
                alt={`Tela inicial do projeto ${project.title}`}
                fill
                sizes="(max-width: 1024px) 90vw, 600px"
                className="object-cover object-top"
              />
            ) : (
              <p
                aria-hidden
                className="absolute inset-x-2 top-0 bottom-2 flex items-center justify-center rounded-xl bg-world font-display text-[clamp(3rem,8vw,7rem)] font-black"
              >
                {project.word}
              </p>
            )}
          </div>
        </div>

        <ul className="absolute inset-0 preserve-3d">
          {project.layers.map((layer, index) => (
            <li
              key={layer}
              className={cn(
                "absolute rounded-xl bg-paper px-3 py-2 text-xs font-bold text-ink shadow-2xl sm:px-4 sm:py-3 sm:text-base",
                layerPositions[index]
              )}
              style={{ transform: `translateZ(${depths[index]}px)` }}
            >
              {layer}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
