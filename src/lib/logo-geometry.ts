import { ExtrudeGeometry } from "three"
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js"

export function createLogoGeometry(path: string) {
  const { paths } = new SVGLoader().parse(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${path}"/></svg>`
  )
  const shapes = paths.flatMap((shapePath) => SVGLoader.createShapes(shapePath))
  const geometry = new ExtrudeGeometry(shapes, {
    depth: 2.6,
    bevelEnabled: true,
    bevelThickness: 0.3,
    bevelSize: 0.12,
    bevelSegments: 2,
    curveSegments: 10,
  })

  geometry.center()
  geometry.rotateX(Math.PI)
  geometry.scale(0.64 / 24, 0.64 / 24, 0.64 / 24)

  return geometry
}
