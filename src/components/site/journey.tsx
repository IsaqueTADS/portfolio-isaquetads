import { ArrowUpRight } from "lucide-react"

import { certificates } from "@/data/certificates"
import { education } from "@/data/education"
import { languages } from "@/data/skills"

export function Journey() {
  return (
    <section
      id="jornada"
      aria-labelledby="jornada-titulo"
      className="bg-paper px-4 py-28 text-ink sm:px-8 sm:py-40"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <h2
          id="jornada-titulo"
          className="font-display text-[22vw] leading-[0.85] font-black uppercase lg:text-[15rem]"
        >
          Jornada
        </h2>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-8">
            {education.map((item) => (
              <div key={item.id}>
                <h3 className="font-display text-3xl leading-none font-extrabold">
                  {item.title}
                </h3>
                <p className="mt-2 font-medium">
                  {item.institution}, de {item.startDate} a {item.endDate}
                </p>
              </div>
            ))}
            <div>
              <h3 className="font-display text-3xl leading-none font-extrabold">
                Freelance Full Stack
              </h3>
              <p className="mt-2 font-medium">
                Sites e aplicações para clientes
              </p>
            </div>
            <div>
              <h3 className="font-display text-3xl leading-none font-extrabold">
                Idiomas
              </h3>
              <ul className="mt-2 font-medium">
                {languages.map((language) => (
                  <li key={language.name}>
                    {language.name}: {language.level.toLowerCase()}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-display text-3xl leading-none font-extrabold">
              Certificados
            </h3>
            <ul className="border-t border-ink/20">
              {certificates.map((certificate) => (
                <li key={certificate.id} className="border-b border-ink/20">
                  <a
                    href={certificate.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 px-3 py-5 transition-colors hover:bg-ink hover:text-paper focus-visible:outline-ink"
                  >
                    <span>
                      <span className="block text-lg font-semibold">
                        {certificate.title}
                      </span>
                      <span className="block text-sm opacity-70">
                        {certificate.institution}, {certificate.date}
                      </span>
                    </span>
                    <ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:rotate-45" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
