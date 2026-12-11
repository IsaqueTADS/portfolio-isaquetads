import {
  siDocker,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siTailwindcss,
  siTypescript,
} from "simple-icons"

export interface TechTilePlacement {
  path: string
  name: string
  tile: string
  mark: string
  x: number
  y: number
  z: number
  size: number
  isWideOnly?: boolean
}

const light = "#ffffff"

export const techTiles: TechTilePlacement[] = [
  {
    name: siTypescript.title,
    path: siTypescript.path,
    tile: "#3178c6",
    mark: light,
    x: -0.36,
    y: 0.17,
    z: 0.4,
    size: 1.15,
  },
  {
    name: siReact.title,
    path: siReact.path,
    tile: "#20232a",
    mark: "#61dafb",
    x: 0.36,
    y: 0.19,
    z: 0.2,
    size: 1.15,
  },
  {
    name: siNodedotjs.title,
    path: siNodedotjs.path,
    tile: light,
    mark: "#5fa04e",
    x: -0.28,
    y: -0.08,
    z: 1.2,
    size: 0.9,
  },
  {
    name: siPostgresql.title,
    path: siPostgresql.path,
    tile: light,
    mark: "#4169e1",
    x: 0.29,
    y: -0.07,
    z: 1,
    size: 0.95,
  },
  {
    name: siPrisma.title,
    path: siPrisma.path,
    tile: "#12a594",
    mark: light,
    x: -0.44,
    y: -0.03,
    z: -1.4,
    size: 1.05,
    isWideOnly: true,
  },
  {
    name: siDocker.title,
    path: siDocker.path,
    tile: light,
    mark: "#2496ed",
    x: 0.45,
    y: 0.01,
    z: -1.2,
    size: 1,
    isWideOnly: true,
  },
  {
    name: siNextdotjs.title,
    path: siNextdotjs.path,
    tile: "#111111",
    mark: light,
    x: 0.22,
    y: 0.33,
    z: -2.4,
    size: 1,
    isWideOnly: true,
  },
  {
    name: siTailwindcss.title,
    path: siTailwindcss.path,
    tile: "#0f172a",
    mark: "#38bdf8",
    x: -0.2,
    y: 0.34,
    z: -2.6,
    size: 1,
    isWideOnly: true,
  },
]
