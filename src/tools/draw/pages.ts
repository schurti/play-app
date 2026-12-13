import { HOUSE_CORNERS, PAPER } from '../../lib/draw'

/**
 * Vorlagen, die über der Zeichnung liegen (Umrisse bleiben beim Ausmalen
 * sichtbar, der Radiergummi lässt sie stehen). Gezeichnet in
 * Papier-Koordinaten (PAPER × PAPER).
 */
type Draw = (c: CanvasRenderingContext2D) => void

const INK = '#2a2453'
const TAU = Math.PI * 2

function outline(c: CanvasRenderingContext2D, width = 9) {
  c.strokeStyle = INK
  c.lineWidth = width
  c.lineCap = 'round'
  c.lineJoin = 'round'
}

function circle(c: CanvasRenderingContext2D, x: number, y: number, r: number) {
  c.moveTo(x + r, y)
  c.arc(x, y, r, 0, TAU)
}

function ellipse(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rot = 0,
) {
  c.moveTo(x + rx * Math.cos(rot), y + rx * Math.sin(rot))
  c.ellipse(x, y, rx, ry, rot, 0, TAU)
}

const grid3: Draw = (c) => {
  outline(c, 10)
  c.beginPath()
  for (const v of [360, 640]) {
    c.moveTo(v, 80)
    c.lineTo(v, 920)
    c.moveTo(80, v)
    c.lineTo(920, v)
  }
  c.stroke()
}

const nikolaus: Draw = (c) => {
  c.fillStyle = INK
  c.globalAlpha = 0.45
  c.beginPath()
  for (const [x, y] of HOUSE_CORNERS) circle(c, x, y, 18)
  c.fill()
  c.globalAlpha = 1
}

const fisch: Draw = (c) => {
  outline(c)
  c.beginPath()
  ellipse(c, 450, 500, 280, 180)
  // Schwanz, Flosse, Kiemen, Mund
  c.moveTo(722, 470)
  c.lineTo(900, 340)
  c.lineTo(900, 660)
  c.lineTo(722, 530)
  c.moveTo(390, 326)
  c.quadraticCurveTo(470, 210, 580, 336)
  c.moveTo(360, 400)
  c.quadraticCurveTo(320, 500, 360, 600)
  c.moveTo(178, 535)
  c.quadraticCurveTo(205, 555, 235, 540)
  c.stroke()
  c.beginPath()
  circle(c, 290, 450, 26)
  circle(c, 150, 250, 26)
  circle(c, 205, 160, 17)
  c.stroke()
}

const haus: Draw = (c) => {
  outline(c)
  c.beginPath()
  c.rect(250, 480, 500, 400)
  // Dach mit Kamin
  c.moveTo(200, 480)
  c.lineTo(500, 190)
  c.lineTo(800, 480)
  c.closePath()
  c.moveTo(640, 325)
  c.lineTo(640, 230)
  c.lineTo(710, 230)
  c.lineTo(710, 393)
  // Tür und zwei Fenster mit Kreuz
  c.moveTo(440, 880)
  c.lineTo(440, 730)
  c.quadraticCurveTo(500, 660, 560, 730)
  c.lineTo(560, 880)
  for (const x of [300, 600]) {
    c.rect(x, 560, 100, 100)
    c.moveTo(x + 50, 560)
    c.lineTo(x + 50, 660)
    c.moveTo(x, 610)
    c.lineTo(x + 100, 610)
  }
  c.moveTo(110, 880)
  c.lineTo(890, 880)
  c.stroke()
}

const blume: Draw = (c) => {
  outline(c)
  c.beginPath()
  circle(c, 500, 360, 70)
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8
    ellipse(c, 500 + 160 * Math.cos(a), 360 + 160 * Math.sin(a), 90, 48, a)
  }
  // Stiel, Blätter, Boden
  c.moveTo(500, 610)
  c.quadraticCurveTo(470, 760, 500, 900)
  ellipse(c, 400, 760, 85, 36, -0.5)
  ellipse(c, 590, 720, 85, 36, 0.5)
  c.moveTo(150, 900)
  c.lineTo(850, 900)
  c.stroke()
}

const katze: Draw = (c) => {
  outline(c)
  c.beginPath()
  circle(c, 500, 330, 150)
  // Ohren
  c.moveTo(395, 225)
  c.lineTo(370, 85)
  c.lineTo(470, 185)
  c.moveTo(605, 225)
  c.lineTo(630, 85)
  c.lineTo(530, 185)
  // Nase, Mund, Schnurrhaare
  c.moveTo(482, 362)
  c.lineTo(518, 362)
  c.lineTo(500, 384)
  c.closePath()
  c.moveTo(500, 384)
  c.quadraticCurveTo(482, 412, 458, 400)
  c.moveTo(500, 384)
  c.quadraticCurveTo(518, 412, 542, 400)
  for (const s of [-1, 1]) {
    c.moveTo(500 + s * 70, 380)
    c.lineTo(500 + s * 190, 355)
    c.moveTo(500 + s * 70, 395)
    c.lineTo(500 + s * 190, 410)
  }
  // Körper und Schwanz
  ellipse(c, 500, 700, 190, 220)
  c.moveTo(688, 730)
  c.quadraticCurveTo(870, 720, 820, 540)
  c.quadraticCurveTo(800, 470, 850, 440)
  c.stroke()
  c.beginPath()
  circle(c, 445, 305, 22)
  circle(c, 555, 305, 22)
  c.stroke()
}

const PAGES: Record<string, Draw> = {
  grid3,
  nikolaus,
  fisch,
  haus,
  blume,
  katze,
}

/** Ausmalbilder zur Auswahl auf der Mal-Tafel. */
export const PICTURES = [
  { id: 'fisch', name: 'Fisch', emoji: '🐟' },
  { id: 'haus', name: 'Haus', emoji: '🏠' },
  { id: 'blume', name: 'Blume', emoji: '🌼' },
  { id: 'katze', name: 'Katze', emoji: '🐱' },
] as const

export function hasPage(id: string): boolean {
  return id in PAGES
}

/** Vorlage zeichnen; der Kontext ist schon auf Papier-Koordinaten gestellt. */
export function drawPage(c: CanvasRenderingContext2D, id: string | undefined) {
  const draw = id ? PAGES[id] : undefined
  if (!draw) return
  c.save()
  draw(c)
  c.restore()
}

/** Gestrichelte Mittellinie, solange gespiegelt gemalt wird. */
export function drawMirrorAxis(c: CanvasRenderingContext2D) {
  c.save()
  c.strokeStyle = INK
  c.globalAlpha = 0.25
  c.lineWidth = 4
  c.setLineDash([18, 18])
  c.beginPath()
  c.moveTo(PAPER / 2, 0)
  c.lineTo(PAPER / 2, PAPER)
  c.stroke()
  c.restore()
}
