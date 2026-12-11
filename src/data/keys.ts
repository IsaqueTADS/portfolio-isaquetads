export interface KeyPlacement {
  label: string
  x: number
  y: number
  z: number
  size: number
  tone: "face" | "dark" | "accent"
  isWideOnly?: boolean
}

export const keyPlacements: KeyPlacement[] = [
  { label: "TS", x: -0.37, y: 0.17, z: 0.4, size: 1.15, tone: "face" },
  { label: "</>", x: 0.37, y: 0.2, z: 0, size: 1.05, tone: "accent" },
  { label: "{ }", x: -0.3, y: -0.13, z: 1.4, size: 0.8, tone: "dark" },
  { label: "git", x: 0.31, y: -0.08, z: 1, size: 0.85, tone: "face" },
  {
    label: "API",
    x: -0.43,
    y: -0.04,
    z: -1.5,
    size: 1,
    tone: "accent",
    isWideOnly: true,
  },
  {
    label: "↵",
    x: 0.45,
    y: 0.02,
    z: -1,
    size: 0.9,
    tone: "dark",
    isWideOnly: true,
  },
  {
    label: "JS",
    x: 0.22,
    y: 0.34,
    z: -2.5,
    size: 0.9,
    tone: "face",
    isWideOnly: true,
  },
]
