"use client"

import Image from "next/image"
import { useRef } from "react"
import { Mail } from "lucide-react"

import { EMAIL, links } from "@/data/links"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import { ActionLink } from "./action-link"

const socialLinks = [
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
  { label: "YouTube", href: links.youtube },
]

export function Contact() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add(MOTION_OK, () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top 85%",
              end: "bottom bottom",
              scrub: 0.6,
            },
          })
          .from(".contact-word", { scale: 0.55, ease: "none" }, 0)
          .from(".contact-photo", { yPercent: 35, ease: "none" }, 0)
      })
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      id="contato"
      aria-labelledby="contato-titulo"
      className="relative flex min-h-svh flex-col overflow-hidden bg-world text-paper"
    >
      <div className="absolute inset-0 stage-glow" />

      <h2
        id="contato-titulo"
        className="contact-word relative pt-24 text-center font-display text-[20.5vw] leading-[0.85] font-black uppercase sm:text-[min(18vw,20svh)]"
      >
        Vamos
        <br />
        conversar
      </h2>

      <div className="relative -mt-[9vw] flex min-h-[30svh] flex-1 items-end justify-center">
        <Image
          src="/isaque-img-transparente.png"
          alt="Isaque Rodrigues de camisa azul-marinho"
          width={1004}
          height={1004}
          sizes="(max-width: 640px) 90vw, 520px"
          className="contact-photo h-auto w-[min(90vw,44svh)] drop-shadow-2xl"
        />
      </div>

      <div className="relative flex flex-col items-center gap-3 bg-ink px-4 py-6 text-center">
        <p className="max-w-md text-balance">
          Estou disponível para freelas, colaborações e oportunidades.
        </p>
        <ActionLink href={links.email}>
          <Mail />
          {EMAIL}
        </ActionLink>
        <ul className="flex flex-wrap justify-center gap-2">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <ActionLink href={link.href} variant="outline">
                {link.label}
              </ActionLink>
            </li>
          ))}
        </ul>
        <p className="text-sm text-paper/70">
          © {new Date().getFullYear()} Isaque Rodrigues
        </p>
      </div>
    </section>
  )
}
