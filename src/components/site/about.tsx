"use client"

import { useRef } from "react"

import { skills, type Skill } from "@/data/skills"
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap"

const categories: { id: Skill["category"]; label: string }[] = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Banco de dados" },
  { id: "mobile", label: "Mobile" },
  { id: "tools", label: "Ferramentas" },
]

export function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add(MOTION_OK, () => {
        SplitText.create(".about-statement", {
          type: "words",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.words, {
              opacity: 0.18,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: {
                trigger: ".about-statement",
                start: "top 80%",
                end: "bottom 50%",
                scrub: true,
              },
            }),
        })

        gsap.from(".about-column", {
          rotationX: -70,
          opacity: 0,
          transformOrigin: "top center",
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-columns", start: "top 85%" },
        })
      })
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="bg-night px-4 py-28 text-paper sm:px-8 sm:py-40"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-20">
        <div className="flex flex-col gap-8">
          <h2 id="sobre-titulo" className="text-base font-semibold">
            Sobre mim
          </h2>
          <p className="about-statement font-display text-4xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl">
            Estudo Análise e Desenvolvimento de Sistemas no IFNMG e levo
            aplicações do banco de dados à tela, com arquitetura limpa, testes e
            deploy em produção.
          </p>
          <div className="grid max-w-4xl gap-6 leading-relaxed sm:grid-cols-2">
            <p>
              No frontend uso React e Next.js, e no mobile React Native com
              Expo. No backend, Node.js com Fastify e Express, validação com
              Zod, testes com Vitest, autenticação com JWT e Better Auth e
              pagamentos com Stripe.
            </p>
            <p>
              Modelo dados em PostgreSQL e MySQL com Prisma e Drizzle, publico
              em AWS EC2 e Neon com CI/CD e integro IA com Vercel AI SDK e
              Gemini. Também compartilho o que aprendo no YouTube.
            </p>
          </div>
        </div>

        <div className="about-columns grid grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-10 perspective-stage md:grid-cols-5">
          {categories.map((category) => (
            <div key={category.id} className="about-column">
              <h3 className="mb-3 font-display text-2xl font-extrabold">
                {category.label}
              </h3>
              <ul className="space-y-1.5 text-sm text-paper/75">
                {skills
                  .filter((skill) => skill.category === category.id)
                  .map((skill) => (
                    <li key={skill.id}>{skill.name}</li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
