const technologies = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "React Native",
  "Fastify",
  "Prisma",
  "PostgreSQL",
  "Docker",
  "AWS",
]

const repeated = [...technologies, ...technologies]

export function TechTape() {
  return (
    <div
      aria-hidden
      className="absolute -inset-x-8 bottom-[max(30svh,16rem)] -rotate-3 overflow-hidden bg-paper py-2 text-ink shadow-2xl sm:bottom-[max(17svh,9.5rem)]"
    >
      <div className="tape-track flex w-max gap-8 font-display text-2xl font-extrabold whitespace-nowrap uppercase sm:text-3xl">
        {repeated.map((tech, index) => (
          <span key={`${tech}-${index}`} className="flex items-center gap-8">
            {tech}
            <span className="size-2.5 rounded-full bg-world" />
          </span>
        ))}
      </div>
    </div>
  )
}
