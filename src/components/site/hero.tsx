"use client"

import Image from "next/image"
import dynamic from "next/dynamic"
import { useRef } from "react"
import { ArrowDown, Download, Mail } from "lucide-react"

import { links } from "@/data/links"
import { REVEAL_EVENT } from "@/data/transitions"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import { ActionLink } from "./action-link"
import { TechTape } from "./tech-tape"

const TechField = dynamic(
  () => import("./tech-field").then((module) => module.TechField),
  { ssr: false }
)

const letters = "ISAQUE".split("")

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add(MOTION_OK, () => {
        const intro = gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".hero-letter", {
            yPercent: 60,
            scaleY: 1.6,
            opacity: 0,
            duration: 1.1,
            stagger: 0.07,
          })
          .from(".hero-disc", { scale: 0, duration: 1.2 }, 0.25)
          .from(".hero-photo", { yPercent: 18, opacity: 0, duration: 1.2 }, 0.4)
          .from(".hero-fade", { opacity: 0, y: 24, stagger: 0.08 }, 0.8)

        const scrub = {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        }

        gsap.to(".hero-word", {
          yPercent: 45,
          scale: 1.18,
          ease: "none",
          scrollTrigger: scrub,
        })
        gsap.to(".hero-figure", {
          yPercent: -8,
          scale: 1.08,
          ease: "none",
          scrollTrigger: scrub,
        })
        gsap.to(".tape-track", {
          xPercent: -45,
          ease: "none",
          scrollTrigger: scrub,
        })

        const turn = gsap.quickTo(".hero-tilt", "rotationY", { duration: 0.8 })
        const lean = gsap.quickTo(".hero-tilt", "rotationX", { duration: 0.8 })
        const slide = gsap.quickTo(".hero-depth", "x", { duration: 0.8 })

        const handlePointerMove = (event: PointerEvent) => {
          const x = event.clientX / window.innerWidth - 0.5
          const y = event.clientY / window.innerHeight - 0.5
          turn(x * 10)
          lean(y * -6)
          slide(x * -36)
        }

        const handleReveal = (event: Event) => {
          if ((event as CustomEvent<string>).detail === "inicio")
            intro.restart()
        }

        window.addEventListener("pointermove", handlePointerMove)
        window.addEventListener(REVEAL_EVENT, handleReveal)
        return () => {
          window.removeEventListener("pointermove", handlePointerMove)
          window.removeEventListener(REVEAL_EVENT, handleReveal)
        }
      })
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      id="inicio"
      className="relative h-svh min-h-[620px] overflow-hidden bg-world text-paper perspective-stage"
    >
      <div className="absolute inset-0 stage-glow" />

      <div className="hero-word absolute inset-x-0 top-[17svh] sm:top-[13svh]">
        <h1 className="hero-depth text-center">
          <span className="sr-only">Isaque Rodrigues</span>
          <span
            aria-hidden
            className="flex justify-center font-display text-[35vw] leading-[0.82] font-black sm:text-[min(36vw,66svh)]"
          >
            {letters.map((letter, index) => (
              <span key={index} className="hero-letter inline-block">
                {letter}
              </span>
            ))}
          </span>
        </h1>
      </div>

      <div className="absolute inset-x-0 bottom-[8svh] flex justify-center">
        <div className="hero-disc aspect-square h-[58svh] shrink-0 rounded-full bg-ink/35" />
      </div>

      <div className="hero-figure absolute inset-x-0 bottom-0 h-[70svh] sm:h-[84svh]">
        <div className="hero-tilt h-full preserve-3d">
          <div className="hero-photo relative h-full">
            <Image
              src="/isaque-perfil-profissional.png"
              alt="Isaque Rodrigues sorrindo, de óculos e blazer cinza"
              width={1086}
              height={779}
              priority
              sizes="(max-width: 640px) 200vw, 120vw"
              className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      <TechTape />

      <TechField />

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 bg-linear-to-t from-ink/85 to-transparent px-4 pt-16 pb-6 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <p className="hero-fade max-w-sm text-base leading-relaxed text-balance sm:text-lg">
          Sou Isaque Rodrigues, desenvolvedor Full Stack. Construo aplicações
          web e mobile com TypeScript, React e Node.js.
        </p>
        <div className="hero-fade flex flex-wrap gap-3">
          <ActionLink href="#sobre">
            <ArrowDown />
            Saiba mais sobre mim
          </ActionLink>
          <ActionLink href={links.email} variant="outline">
            <Mail />
            Enviar email
          </ActionLink>
          <ActionLink href={links.cv} variant="outline">
            <Download />
            Baixar CV
          </ActionLink>
        </div>
      </div>
    </section>
  )
}
