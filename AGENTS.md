# AGENTS.md

## Comandos

```bash
pnpm dev        # Dev server (Turbopack)
pnpm build      # Production build
pnpm start      # Production server
pnpm lint       # ESLint
pnpm format    # Prettier (escreve nos arquivos!)
pnpm typecheck # TypeScript
```

## Toolbox

- **Context7 MCP**: sempre para consultas de documentação
- **shadcn/ui**: `npx shadcn@latest add <componente>`

## Regras importantes

- **Tailwind v4**: sem `tailwind.config.js` - configuração via CSS (`src/app/globals.css`)
- **Cores**: usar tokens do tema (`text-background`, `bg-foreground`, etc.) - nunca hard-coded
- **Button**: sempre usar shadcn `@/components/ui/button`, nunca `<button>` nativo
- **Imagens**: sempre usar `<Image>` do Next.js
- **Componentes**: um por arquivo
- **Comentários**: nunca escrever
- **Verificação**: use lint + typecheck, não `pnpm dev`

## Estrutura

```
src/app/               # Página única (App Router): layout.tsx, page.tsx, globals.css
src/components/site/   # Cenas do site (hero, projetos, sobre, jornada, contato)
src/components/ui/     # shadcn/ui
src/data/              # Conteúdo (projetos em showcase.ts)
src/lib/               # cn(), registro do GSAP, utilitários
```

Cada projeto novo em `showcase.ts` precisa de uma cor em `[data-world="<id>"]` no `globals.css`.

## Info adicional

- **Idioma**: pt-BR (definido em `src/app/layout.tsx`)
- **Fontes**: Big Shoulders (títulos) e Schibsted Grotesk (texto), via `next/font/google`
- **Animação**: GSAP (ScrollTrigger, SplitText) e three.js com React Three Fiber
- **Movimento reduzido**: toda animação nova deve respeitar `prefers-reduced-motion`
- **Stack**: Next.js 16, React 19, TypeScript
- **Testes**: não configurado

## Commits

- Faça commits pequenos e atômicos (uma ação por commit)
- Sempre peça aprovação do usuário antes de commitar
- **Nunca** faça push para o repositório remoto sem autorização explícita