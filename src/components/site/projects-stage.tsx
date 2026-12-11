"use client"

import { useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { showcase } from "@/data/showcase"
import { MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"
import { ProjectSlide } from "./project-slide"

export function ProjectsStage() {
  const root = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: ({ progress }) =>
          setActiveIndex(
            Math.min(
              Math.floor(progress * showcase.length),
              showcase.length - 1
            )
          ),
      })
    },
    { scope: root }
  )

  const goTo = (index: number) => {
    const section = root.current
    if (!section) return
    const distance = section.offsetHeight - window.innerHeight
    const top = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      behavior: window.matchMedia(MOTION_OK).matches ? "smooth" : "instant",
      top: top + distance * ((index + 0.5) / showcase.length),
    })
  }

  return (
    <section
      ref={root}
      id="projetos"
      aria-label="Projetos"
      className="relative"
      style={{ height: `${showcase.length * 90 + 100}svh` }}
    >
      <div
        data-world={showcase[activeIndex].id}
        className="sticky top-0 h-svh min-h-[620px] overflow-hidden bg-world text-paper transition-colors duration-700"
      >
        <div className="absolute inset-0 stage-glow" />

        {showcase.map((project, index) => (
          <ProjectSlide
            key={project.id}
            project={project}
            offset={Math.sign(index - activeIndex)}
          />
        ))}

        <div className="absolute inset-x-0 bottom-3 flex justify-center lg:inset-x-auto lg:top-1/2 lg:right-4 lg:bottom-auto lg:-translate-y-1/2 lg:flex-col">
          {showcase.map((project, index) => (
            <Button
              key={project.id}
              variant="ghost"
              size="icon-lg"
              aria-label={`Ver ${project.title}`}
              aria-current={index === activeIndex}
              onClick={() => goTo(index)}
              className="rounded-full"
            >
              <span
                data-world={project.id}
                className={cn(
                  "size-4 rounded-full border-2 border-paper bg-world transition-transform duration-300",
                  index === activeIndex && "scale-150"
                )}
              />
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
