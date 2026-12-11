export function createLabelCanvas(label: string, ink: string) {
  const canvas = document.createElement("canvas")
  canvas.width = 256
  canvas.height = 256
  const context = canvas.getContext("2d")

  if (context) {
    context.fillStyle = ink
    context.font = "800 104px ui-monospace, Consolas, monospace"
    context.textAlign = "center"
    context.textBaseline = "middle"
    context.fillText(label, 128, 134)
  }

  return canvas
}
