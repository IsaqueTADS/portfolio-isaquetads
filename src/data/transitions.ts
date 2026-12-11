export interface Transition {
  word: string
  className: string
  world?: string
}

export const transitions: Record<string, Transition> = {
  inicio: { word: "ISAQUE", className: "bg-world text-paper" },
  projetos: {
    word: "PROJETOS",
    className: "bg-world text-paper",
    world: "maria",
  },
  sobre: { word: "SOBRE", className: "bg-night text-paper" },
  jornada: { word: "JORNADA", className: "bg-paper text-ink" },
  contato: { word: "CONTATO", className: "bg-world text-paper" },
}

export const REVEAL_EVENT = "section-reveal"
