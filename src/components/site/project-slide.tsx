import type { CSSProperties } from "react"

import type { Showcase } from "@/data/showcase"
import { cn } from "@/lib/utils"
import { ActionLink } from "./action-link"
import { LayerStack } from "./layer-stack"

interface ProjectSlideProps {
  project: Showcase
  offset: number
}

export function ProjectSlide({ project, offset }: ProjectSlideProps) {
  const isActive = offset === 0
  const position = cn(
    offset < 0 && "-translate-y-[110svh]",
    offset > 0 && "translate-y-[110svh]"
  )

  return (
    <article
      inert={!isActive}
      className={cn("absolute inset-0", !isActive && "pointer-events-none")}
    >
      <p
        aria-hidden
        className={cn(
          "absolute inset-x-0 top-[11svh] text-center font-display text-[length:min(calc(180vw/var(--letters)),62svh)] leading-[0.82] font-black whitespace-nowrap transition-[translate] duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] lg:top-[16svh] lg:right-14 lg:left-[27rem] lg:text-[length:min(calc((100vw-31rem)*1.8/var(--letters)),58svh)]",
          position
        )}
        style={{ "--letters": project.word.length } as CSSProperties}
      >
        {project.word}
      </p>

      <div
        className={cn(
          "relative grid h-full grid-rows-[1fr_auto] gap-3 px-4 pt-20 pb-16 transition-[translate,opacity] delay-75 duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] lg:grid-cols-[minmax(0,24rem)_1fr] lg:grid-rows-1 lg:items-end lg:gap-10 lg:px-8 lg:pb-10",
          position,
          !isActive && "opacity-0"
        )}
      >
        <div className="min-h-0 self-center max-lg:row-start-1 lg:col-start-2 lg:row-start-1 lg:pr-12">
          <LayerStack project={project} />
        </div>

        <div className="flex flex-col gap-2.5 lg:col-start-1 lg:row-start-1 lg:gap-4">
          <p className="text-sm font-semibold">{project.kind}</p>
          <h2 className="font-display text-3xl leading-none font-extrabold text-balance lg:text-5xl">
            {project.title}
          </h2>
          <p className="max-w-prose text-sm leading-relaxed lg:text-base">
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-1.5 max-lg:[@media(max-height:740px)]:hidden">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-ink/35 px-2.5 py-1 text-xs font-medium"
              >
                {tech}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.links.map((link, index) => (
              <ActionLink
                key={link.href}
                href={link.href}
                variant={index === 0 ? "default" : "outline"}
              >
                {link.label}
              </ActionLink>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
