import { sections } from "@/data/links"
import { ActionLink } from "./action-link"

export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 px-4 py-4 text-paper sm:px-8">
      <a
        href="#inicio"
        className="pointer-events-auto rounded-full bg-ink/55 px-4 pt-1 pb-1.5 font-display text-2xl font-black tracking-tight backdrop-blur-md sm:text-3xl"
      >
        isaque.
      </a>
      <nav
        aria-label="Seções"
        className="pointer-events-auto flex rounded-full bg-ink/55 p-1 backdrop-blur-md"
      >
        {sections.map((section) => (
          <a
            key={section.href}
            href={section.href}
            className="rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-muted sm:px-4"
          >
            {section.label}
          </a>
        ))}
      </nav>
      <ActionLink
        href="#contato"
        className="pointer-events-auto shadow-lg ring-1 ring-ink/20 max-sm:hidden"
      >
        Fale comigo
      </ActionLink>
    </header>
  )
}
