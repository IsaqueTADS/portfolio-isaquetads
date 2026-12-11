"use client"

import { useRef, useState } from "react"
import { flushSync } from "react-dom"

import { REVEAL_EVENT, transitions } from "@/data/transitions"
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

export function SectionTransition() {
  const curtain = useRef<HTMLDivElement>(null)
  const [targetId, setTargetId] = useState("inicio")
  const transition = transitions[targetId]

  useGSAP((_, contextSafe) => {
    let isRunning = false

    const travel = contextSafe!((id: string, destination: HTMLElement) => {
      isRunning = true
      flushSync(() => setTargetId(id))

      const jump = () => {
        window.scrollTo({
          top: destination.getBoundingClientRect().top + window.scrollY,
          behavior: "instant",
        })
        window.history.pushState(null, "", `#${id}`)
        destination.setAttribute("tabindex", "-1")
        destination.focus({ preventScroll: true })
        ScrollTrigger.update()
      }

      gsap
        .timeline({ onComplete: () => void (isRunning = false) })
        .set(curtain.current, { autoAlpha: 1, yPercent: 100 })
        .to(curtain.current, {
          yPercent: 0,
          duration: 0.55,
          ease: "power4.inOut",
        })
        .fromTo(
          ".transition-letter",
          { yPercent: 40, scaleY: 1.5, opacity: 0 },
          {
            yPercent: 0,
            scaleY: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.025,
            ease: "expo.out",
          },
          "-=0.25"
        )
        .call(jump)
        .call(
          () => {
            window.dispatchEvent(new CustomEvent(REVEAL_EVENT, { detail: id }))
          },
          undefined,
          "+=0.2"
        )
        .to(
          curtain.current,
          { yPercent: -100, duration: 0.65, ease: "power4.inOut" },
          "<"
        )
        .set(curtain.current, { autoAlpha: 0 })
    })

    const handleClick = (event: MouseEvent) => {
      const isModified =
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      if (event.defaultPrevented || event.button !== 0 || isModified) return
      if (!window.matchMedia(MOTION_OK).matches) return

      const anchor = (event.target as Element).closest('a[href^="#"]')
      const id = anchor?.getAttribute("href")?.slice(1)
      if (!id || !transitions[id]) return

      const destination = document.getElementById(id)
      if (!destination) return

      event.preventDefault()
      if (!isRunning) travel(id, destination)
    }

    document.addEventListener("click", handleClick)
    return () => document.removeEventListener("click", handleClick)
  })

  return (
    <div
      ref={curtain}
      aria-hidden
      data-world={transition.world}
      className={cn(
        "invisible fixed inset-0 z-60 flex items-center justify-center overflow-hidden",
        transition.className
      )}
    >
      <p className="flex font-display text-[19vw] leading-[0.85] font-black">
        {transition.word.split("").map((letter, index) => (
          <span
            key={`${transition.word}-${index}`}
            className="transition-letter inline-block opacity-0"
          >
            {letter}
          </span>
        ))}
      </p>
    </div>
  )
}
