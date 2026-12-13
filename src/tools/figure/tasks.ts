import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

/**
 * Formen in Rastereinheiten. `d` ist die Richtung:
 * - `tri` (rechtwinklig): Ecke mit dem rechten Winkel, 0 unten links, 1 oben links,
 *   2 oben rechts, 3 unten rechts
 * - `iso` (gleichschenklig): Spitze nach 0 oben, 1 rechts, 2 unten, 3 links
 * - `half` (Halbkreis): Wölbung nach 0 oben, 1 rechts, 2 unten, 3 links
 * Eine Vierteldrehung im Uhrzeigersinn erhöht `d` um 1 und tauscht Breite und Höhe.
 */
export type ShapeKind = 'rect' | 'circle' | 'tri' | 'iso' | 'half'

export interface Shape {
  kind: ShapeKind
  w: number
  h: number
  d: number
}

export interface Placed extends Shape {
  x: number
  y: number
}

export interface Figure {
  name: string
  /** Breite und Höhe in Rastereinheiten */
  w: number
  h: number
  pieces: Placed[]
}

const r = (x: number, y: number, w: number, h: number): Placed => ({
  kind: 'rect',
  x,
  y,
  w,
  h,
  d: 0,
})
const circle = (x: number, y: number, size: number): Placed => ({
  kind: 'circle',
  x,
  y,
  w: size,
  h: size,
  d: 0,
})
const shape =
  (kind: 'tri' | 'iso' | 'half') =>
  (d: number, x: number, y: number, w: number, h: number): Placed => ({
    kind,
    x,
    y,
    w,
    h,
    d,
  })
const tri = shape('tri')
const iso = shape('iso')
const half = shape('half')

/** Bilder aus Formen, nach Anzahl Teile */
export const FIGURES: readonly Figure[] = [
  { name: 'Haus', w: 4, h: 4, pieces: [iso(0, 0, 0, 4, 2), r(1, 2, 2, 2)] },
  { name: 'Pilz', w: 4, h: 4, pieces: [half(0, 0, 0, 4, 2), r(1, 2, 2, 2)] },
  { name: 'Baum', w: 4, h: 6, pieces: [circle(0, 0, 4), r(1, 4, 2, 2)] },
  {
    name: 'Glace',
    w: 4,
    h: 6,
    pieces: [half(0, 0, 0, 4, 2), iso(2, 0, 2, 4, 4)],
  },
  {
    name: 'Tanne',
    w: 4,
    h: 5,
    pieces: [iso(0, 0, 0, 4, 2), iso(0, 0, 2, 4, 2), r(1, 4, 2, 1)],
  },
  {
    name: 'Segelboot',
    w: 4,
    h: 4,
    pieces: [tri(3, 0, 0, 2, 3), tri(0, 2, 0, 2, 3), r(0, 3, 4, 1)],
  },
  {
    name: 'Schneemann',
    w: 4,
    h: 7,
    pieces: [r(1, 0, 2, 1), circle(1, 1, 2), circle(0, 3, 4)],
  },
  {
    name: 'Glace mit Kirsche',
    w: 4,
    h: 7,
    pieces: [circle(1, 0, 2), half(0, 0, 2, 4, 2), iso(2, 0, 4, 4, 3)],
  },
  {
    name: 'Rakete',
    w: 4,
    h: 6,
    pieces: [
      iso(0, 1, 0, 2, 2),
      r(1, 2, 2, 4),
      tri(3, 0, 4, 1, 2),
      tri(0, 3, 4, 1, 2),
    ],
  },
  {
    name: 'Schiff',
    w: 5,
    h: 4,
    pieces: [
      tri(2, 0, 3, 1, 1),
      r(1, 3, 3, 1),
      tri(1, 4, 3, 1, 1),
      tri(0, 2, 0, 2, 3),
    ],
  },
  {
    name: 'Katze',
    w: 4,
    h: 5,
    pieces: [
      tri(0, 0, 0, 1, 1),
      tri(3, 1, 0, 1, 1),
      r(0, 1, 2, 2),
      r(0, 3, 3, 2),
      r(3, 2, 1, 3),
    ],
  },
  {
    name: 'Haus mit Tür',
    w: 4,
    h: 5,
    pieces: [
      iso(0, 0, 0, 4, 2),
      r(0, 2, 1, 3),
      r(3, 2, 1, 3),
      r(1, 2, 2, 1),
      r(1, 3, 2, 2),
    ],
  },
  {
    name: 'Lokomotive',
    w: 5,
    h: 5,
    pieces: [
      r(0, 0, 2, 2),
      r(3, 0, 1, 1),
      r(2, 1, 3, 1),
      r(0, 2, 5, 1),
      circle(0, 3, 2),
      circle(3, 3, 2),
    ],
  },
  {
    name: 'Schmetterling',
    w: 5,
    h: 4,
    pieces: [
      circle(2, 0, 1),
      r(2, 1, 1, 3),
      tri(2, 0, 0, 2, 2),
      tri(3, 0, 2, 2, 2),
      tri(1, 3, 0, 2, 2),
      tri(0, 3, 2, 2, 2),
    ],
  },
  {
    name: 'Roboter',
    w: 4,
    h: 8,
    pieces: [
      iso(0, 1, 0, 2, 1),
      r(1, 1, 2, 2),
      r(1, 3, 2, 3),
      r(0, 3, 1, 2),
      r(3, 3, 1, 2),
      r(1, 6, 1, 2),
      r(2, 6, 1, 2),
    ],
  },
]

/** Formen, bei denen Drehen etwas ändert */
export const turnable = (s: Shape) =>
  s.kind !== 'circle' && !(s.kind === 'rect' && s.w === s.h)

/** Vierteldrehungen im Uhrzeigersinn */
export function turn<T extends Shape>(s: T, turns: number): T {
  const t = ((turns % 4) + 4) % 4
  if (!t || s.kind === 'circle') return s
  const swap = t % 2 === 1
  return {
    ...s,
    w: swap ? s.h : s.w,
    h: swap ? s.w : s.h,
    d: (s.d + t) % 4,
  }
}

/** Gleich, wenn Form, Grösse und Lage gleich sind */
export function sameShape(a: Shape, b: Shape): boolean {
  if (a.kind !== b.kind || a.w !== b.w || a.h !== b.h) return false
  return a.kind === 'rect' || a.kind === 'circle' || a.d === b.d
}

/** Gleiche Form und Grösse, nur anders gedreht? */
export function sameButTurned(a: Shape, b: Shape): boolean {
  return [1, 2, 3].some((t) => sameShape(turn(a, t), b))
}

/** SVG-Pfad einer Form in Rastereinheiten */
export function shapePath(s: Placed): string {
  const { x, y, w, h, d } = s
  const pts = (list: number[][]) =>
    `M${list.map((p) => p.join(' ')).join('L')}Z`
  switch (s.kind) {
    case 'rect':
      return pts([
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
      ])
    case 'circle': {
      const rad = w / 2
      return `M${x} ${y + rad}a${rad} ${rad} 0 1 0 ${w} 0a${rad} ${rad} 0 1 0 ${-w} 0Z`
    }
    case 'tri': {
      // Ecken im Kreis: unten links, oben links, oben rechts, unten rechts
      const c = [
        [x, y + h],
        [x, y],
        [x + w, y],
        [x + w, y + h],
      ]
      return pts([c[(d + 3) % 4], c[d], c[(d + 1) % 4]])
    }
    case 'iso':
      return pts(
        [
          [
            [x, y + h],
            [x + w, y + h],
            [x + w / 2, y],
          ],
          [
            [x, y],
            [x, y + h],
            [x + w, y + h / 2],
          ],
          [
            [x, y],
            [x + w, y],
            [x + w / 2, y + h],
          ],
          [
            [x + w, y],
            [x + w, y + h],
            [x, y + h / 2],
          ],
        ][d],
      )
    case 'half': {
      // Von einem Ende der geraden Seite im Uhrzeigersinn zum anderen
      const [sx, sy, ex, ey, rx, ry] = [
        [x, y + h, x + w, y + h, w / 2, h],
        [x, y, x, y + h, w, h / 2],
        [x + w, y, x, y, w / 2, h],
        [x + w, y + h, x + w, y, w, h / 2],
      ][d]
      return `M${sx} ${sy}A${rx} ${ry} 0 0 1 ${ex} ${ey}Z`
    }
  }
}

export interface FigureTask {
  figure: Figure
  /** Feine Linien zwischen den Plätzen? Sonst nur der Umriss */
  lines: boolean
  /** Liegen Teile gedreht da? Dann gibt es den Knopf zum Drehen */
  turning: boolean
  /** Teile in der Ablage: welches Teil (Index in `figure.pieces`) und wie gedreht */
  tray: { piece: number; turns: number }[]
}

type Spec = [counts: number[], lines: boolean, turned: boolean]

const SPECS: Record<PlayAge, Spec[]> = {
  3: [
    [[2], true, false],
    [[2], true, false],
    [[3], true, false],
  ],
  4: [
    [[3], true, false],
    [[3, 4], true, false],
    [[4], true, false],
  ],
  5: [
    [[4], true, false],
    [[4, 5], true, false],
    [[5, 6], true, false],
  ],
  6: [
    [[5], false, true],
    [[5, 6], false, true],
    [[6, 7], false, true],
  ],
}

/**
 * 2–3 J.: 2–3 Teile, jeder Platz mit Linie. 4 J.: 3–4 Teile. 5 J.: 4–6 Teile.
 * 6+ J.: 5–7 Teile, nur der Umriss, und die Teile liegen gedreht da.
 */
export function figureTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): FigureTask {
  const [counts, lines, turned] = SPECS[age][step]
  const pool = FIGURES.filter((f) => counts.includes(f.pieces.length))
  const figure = pool[Math.floor(rng() * pool.length)]
  const tray = shuffle(
    figure.pieces.map((s, piece) => ({
      piece,
      // Ein Rechteck um eine halbe Drehung sähe gleich aus: nur eine Vierteldrehung
      turns:
        !turned || !turnable(s)
          ? 0
          : s.kind === 'rect'
            ? 1
            : 1 + Math.floor(rng() * 3),
    })),
    rng,
  )
  return { figure, lines, turning: turned, tray }
}

export function figureSay(task: FigureTask): string {
  return `Lege die Formen in den Umriss. Es wird: ${task.figure.name}.`
}

export function figureKey(task: FigureTask): string {
  return task.figure.name
}
