export interface ProjectLink {
  label: string
  href: string
}

export interface Showcase {
  id: string
  word: string
  title: string
  kind: string
  description: string
  technologies: string[]
  layers: string[]
  image?: string
  links: ProjectLink[]
}

export const showcase: Showcase[] = [
  {
    id: "maria",
    word: "MARIA",
    title: "Maria Cristina, psicóloga e neuropsicóloga",
    kind: "Freelance para cliente, código privado",
    description:
      "Landing page com identidade visual própria. Fiz o design e o desenvolvimento e levei o LCP no celular de 6,4s para cerca de 1s com export estático.",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    layers: ["Design autoral", "Export estático", "LCP de ~1s"],
    image: "/projects/maria.webp",
    links: [
      { label: "Ver o site", href: "https://mariacristinaneuropsi.com.br/" },
    ],
  },
  {
    id: "fitai",
    word: "FIT.AI",
    title: "Fit.AI, treinos com inteligência artificial",
    kind: "API e aplicação mobile-first",
    description:
      "Planos de treino com um personal trainer virtual em chat, sequência de dias, estatísticas e login com Google. Ambiente em Docker.",
    technologies: [
      "Next.js",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Vercel AI SDK",
      "Gemini",
      "Docker",
    ],
    layers: ["Chat com IA", "Login com Google", "PostgreSQL"],
    image: "/projects/fitai.webp",
    links: [
      { label: "Abrir o app", href: "https://apptreinos.isaque.dev.br/" },
      {
        label: "Código da API",
        href: "https://github.com/IsaqueTADS/treinos-api",
      },
      {
        label: "Código do front",
        href: "https://github.com/IsaqueTADS/treinos-frontend",
      },
    ],
  },
  {
    id: "cashy",
    word: "CASHY",
    title: "CashyBank, controle financeiro",
    kind: "API e aplicativo mobile",
    description:
      "Receitas e despesas com categorias, filtros, paginação e saldo total. Autenticação JWT com argon2 e documentação interativa no Scalar.",
    technologies: [
      "React Native",
      "Expo",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Zod",
      "Vitest",
    ],
    layers: ["App em Expo", "JWT com argon2", "Saldo e filtros"],
    links: [
      {
        label: "Código da API",
        href: "https://github.com/IsaqueTADS/CashyBank-API",
      },
      {
        label: "Código do app",
        href: "https://github.com/IsaqueTADS/app-native-cashybank",
      },
    ],
  },
  {
    id: "gympass",
    word: "GYMPASS",
    title: "GymPass, check-in em academias",
    kind: "API REST",
    description:
      "Usuários encontram academias próximas e fazem check-in. Administradores validam os registros e cada pessoa acompanha suas métricas.",
    technologies: ["Node.js", "TypeScript", "Fastify", "Prisma", "PostgreSQL"],
    layers: [
      "Busca por localização",
      "Validação por admin",
      "Métricas pessoais",
    ],
    links: [
      {
        label: "Ver o código",
        href: "https://github.com/IsaqueTADS/GymPass-API",
      },
    ],
  },
  {
    id: "focuz",
    word: "FOCUZ",
    title: "Focuz, gestão de eventos",
    kind: "API e aplicação web",
    description:
      "Descoberta de eventos por localização e categoria, painéis de gerenciamento e destaque pago com Stripe.",
    technologies: ["Express", "React", "TypeScript", "Stripe"],
    layers: ["Pagamento com Stripe", "Geolocalização", "Eventos em destaque"],
    links: [
      {
        label: "Código da API",
        href: "https://github.com/IsaqueTADS/FocuzAPI",
      },
      {
        label: "Código do front",
        href: "https://github.com/IsaqueTADS/Focuz-FrontEnd",
      },
    ],
  },
  {
    id: "fintech",
    word: "FINTECH",
    title: "Fintech, painel de vendas",
    kind: "Dashboard web",
    description:
      "Vendas em gráficos interativos, com métricas atualizadas a partir de uma API.",
    technologies: ["React", "TypeScript", "Vite", "Recharts"],
    layers: ["Gráficos interativos", "Métricas", "Integração com API"],
    links: [
      {
        label: "Abrir o painel",
        href: "https://fintech-orcin-sigma.vercel.app",
      },
      { label: "Ver o código", href: "https://github.com/IsaqueTADS/fintech" },
    ],
  },
  {
    id: "dogs",
    word: "DOGS",
    title: "Dogs, rede social para cachorros",
    kind: "Projeto do curso de React da Origamid",
    description:
      "Feed de fotos com comentários, envio de imagens e estatísticas de cada publicação.",
    technologies: ["React", "JavaScript", "Vite"],
    layers: ["Feed de fotos", "Comentários", "Estatísticas"],
    links: [
      { label: "Ver o código", href: "https://github.com/IsaqueTADS/Dogs" },
    ],
  },
]
