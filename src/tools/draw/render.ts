import {
  PAPER,
  strokeSegments,
  visibleStrokes,
  type Action,
  type Segment,
  type Stroke,
  type View,
} from '../../lib/draw'
import { drawMirrorAxis, drawPage } from './pages'

/** Zeichenkontext mit der Einpassung des Papiers und der Pixeldichte. */
export interface Surface {
  c: CanvasRenderingContext2D
  view: View
  dpr: number
}

/** Kontext auf Papier-Koordinaten stellen, mit `flip` gespiegelt an der Mitte. */
function paperSpace(s: Surface, flip = false) {
  const k = s.dpr * s.view.scale
  s.c.setTransform(k, 0, 0, k, s.dpr * s.view.x, s.dpr * s.view.y)
  if (flip) {
    s.c.translate(PAPER, 0)
    s.c.scale(-1, 1)
  }
}

/** Stil eines Strichs; der Radiergummi stanzt Löcher (die Tafel darunter ist weiss). */
function apply(c: CanvasRenderingContext2D, st: Stroke) {
  c.globalCompositeOperation = st.erase ? 'destination-out' : 'source-over'
  c.strokeStyle = st.color
  c.fillStyle = st.color
  c.lineWidth = st.size
  c.lineCap = 'round'
  c.lineJoin = 'round'
}

/** `draw` einmal ausführen, bei gespiegelten Strichen zusätzlich gespiegelt. */
function copies(s: Surface, st: Stroke, draw: () => void) {
  apply(s.c, st)
  paperSpace(s)
  draw()
  if (st.mirror) {
    paperSpace(s, true)
    draw()
  }
  s.c.globalCompositeOperation = 'source-over'
}

/** Tupfer am Anfang eines Strichs. */
export function drawDot(s: Surface, st: Stroke) {
  const [x, y] = st.points[0]
  copies(s, st, () => {
    s.c.beginPath()
    s.c.arc(x, y, st.size / 2, 0, Math.PI * 2)
    s.c.fill()
  })
}

export function drawSegment(s: Surface, st: Stroke, g: Segment) {
  copies(s, st, () => {
    s.c.beginPath()
    s.c.moveTo(g.from[0], g.from[1])
    if (g.ctrl) s.c.quadraticCurveTo(g.ctrl[0], g.ctrl[1], g.to[0], g.to[1])
    else s.c.lineTo(g.to[0], g.to[1])
    s.c.stroke()
  })
}

function clear(c: CanvasRenderingContext2D) {
  c.setTransform(1, 0, 0, 1, 0, 0)
  c.clearRect(0, 0, c.canvas.width, c.canvas.height)
}

/** Ganze Zeichnung neu aus den gespeicherten Strichen malen. */
export function redraw(s: Surface, actions: readonly Action[]) {
  clear(s.c)
  for (const st of visibleStrokes(actions)) {
    drawDot(s, st)
    for (const g of strokeSegments(st.points)) drawSegment(s, st, g)
  }
}

/** Ebene über der Zeichnung: Vorlage und, beim Spiegeln, die Mittellinie. */
export function drawOverlay(
  s: Surface,
  page: string | undefined,
  mirror: boolean,
) {
  clear(s.c)
  paperSpace(s)
  drawPage(s.c, page)
  if (mirror) drawMirrorAxis(s.c)
}

/** Pixel der Zeichenfläche auf ihre angezeigte Grösse und die Pixeldichte einrichten. */
export function fit(cv: HTMLCanvasElement, w: number, h: number, dpr: number) {
  cv.width = Math.round(w * dpr)
  cv.height = Math.round(h * dpr)
}

/** Bild zum Teilen: weisser Grund, Zeichnung und Vorlage darüber. */
export function exportImage(
  cv: HTMLCanvasElement,
  view: View,
  dpr: number,
  page: string | undefined,
): Promise<Blob | null> {
  const out = document.createElement('canvas')
  out.width = cv.width
  out.height = cv.height
  const c = out.getContext('2d')
  if (!c) return Promise.resolve(null)
  c.fillStyle = '#fff'
  c.fillRect(0, 0, out.width, out.height)
  c.drawImage(cv, 0, 0)
  const s = { c, view, dpr }
  paperSpace(s)
  drawPage(c, page)
  return new Promise((resolve) => out.toBlob(resolve, 'image/png'))
}
