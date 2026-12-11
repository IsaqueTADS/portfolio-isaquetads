import { About } from "@/components/site/about"
import { Contact } from "@/components/site/contact"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Journey } from "@/components/site/journey"
import { ProjectsStage } from "@/components/site/projects-stage"

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProjectsStage />
        <About />
        <Journey />
        <Contact />
      </main>
    </>
  )
}
