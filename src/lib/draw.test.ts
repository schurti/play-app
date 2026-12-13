import {
  HOUSE_CORNERS,
  currentPage,
  hasDrawing,
  houseProgress,
  parseDrawing,
  serializeDrawing,
  toPaper,
  viewFor,
  segmentAt,
  strokeSegments,
  tailSegment,
  visibleStrokes,
  type Action,
  type Point,
  type Stroke,
} from './draw'

const stroke = (color: string): Stroke => ({
  color,
  size: 10,
  erase: false,
  points: [[0, 0]],
})

describe('segmentAt', () => {
  const pts: Point[] = [
    [0, 0],
    [10, 0],
    [10, 10],
  ]

  it('beginnt mit einer Linie zum ersten Mittelpunkt', () => {
    expect(segmentAt(pts, 1)).toEqual({ from: [0, 0], to: [5, 0] })
  })

  it('biegt danach von Mittelpunkt zu Mittelpunkt um die Ecke', () => {
    expect(segmentAt(pts, 2)).toEqual({
      from: [5, 0],
      ctrl: [10, 0],
      to: [10, 5],
    })
  })
})

describe('tailSegment', () => {
  it('führt bis zum letzten Punkt', () => {
    expect(
      tailSegment([
        [0, 0],
        [10, 0],
        [10, 10],
      ]),
    ).toEqual({ from: [10, 5], to: [10, 10] })
  })

  it('gibt es bei einem einzelnen Punkt nicht', () => {
    expect(tailSegment([[3, 4]])).toBeNull()
  })
})

describe('strokeSegments', () => {
  it('ergibt eine lückenlose Kette vom ersten bis zum letzten Punkt', () => {
    const pts: Point[] = [
      [0, 0],
      [8, 2],
      [12, 9],
      [4, 14],
      [0, 20],
    ]
    const segs = strokeSegments(pts)
    expect(segs).toHaveLength(pts.length)
    expect(segs[0].from).toEqual(pts[0])
    expect(segs.at(-1)!.to).toEqual(pts.at(-1))
    for (let i = 1; i < segs.length; i++) {
      expect(segs[i].from).toEqual(segs[i - 1].to)
    }
  })

  it('ist bei einem Tupfer leer', () => {
    expect(strokeSegments([[1, 1]])).toEqual([])
  })
})

describe('visibleStrokes', () => {
  it('zeigt alle Striche in Reihenfolge', () => {
    const a = stroke('rot')
    const b = stroke('blau')
    const actions: Action[] = [
      { kind: 'stroke', stroke: a },
      { kind: 'stroke', stroke: b },
    ]
    expect(visibleStrokes(actions)).toEqual([a, b])
    expect(hasDrawing(actions)).toBe(true)
  })

  it('beginnt nach „alles löschen“ von vorn', () => {
    const b = stroke('blau')
    const actions: Action[] = [
      { kind: 'stroke', stroke: stroke('rot') },
      { kind: 'clear' },
      { kind: 'stroke', stroke: b },
    ]
    expect(visibleStrokes(actions)).toEqual([b])
  })

  it('bringt das Bild zurück, wenn das Löschen rückgängig gemacht wird', () => {
    const a = stroke('rot')
    const actions: Action[] = [{ kind: 'stroke', stroke: a }, { kind: 'clear' }]
    expect(hasDrawing(actions)).toBe(false)
    expect(visibleStrokes(actions.slice(0, -1))).toEqual([a])
  })
})

describe('currentPage', () => {
  it('nimmt die Vorlage des letzten neuen Blatts, sonst die Start-Vorlage', () => {
    expect(currentPage([], 'grid3')).toBe('grid3')
    const actions: Action[] = [
      { kind: 'clear', page: 'fisch' },
      { kind: 'stroke', stroke: stroke('rot') },
    ]
    expect(currentPage(actions, undefined)).toBe('fisch')
    expect(currentPage([...actions, { kind: 'clear' }], 'fisch')).toBe(
      undefined,
    )
  })
})

describe('Papier-Koordinaten', () => {
  it('passt das Papier mittig in die Tafel ein', () => {
    expect(viewFor(300, 400)).toEqual({ scale: 0.3, x: 0, y: 50 })
    expect(viewFor(800, 400)).toEqual({ scale: 0.4, x: 200, y: 0 })
  })

  it('rechnet Bildschirm-Punkte ins Papier um', () => {
    const v = viewFor(800, 400)
    expect(toPaper(v, 200, 0)).toEqual([0, 0])
    expect(toPaper(v, 400, 200)).toEqual([500, 500])
    // daneben malen geht auch
    expect(toPaper(v, 0, 0)).toEqual([-500, 0])
  })
})

describe('Speichern', () => {
  const actions: Action[] = [
    { kind: 'clear', page: 'haus' },
    {
      kind: 'stroke',
      stroke: {
        color: '#e53935',
        size: 30,
        erase: false,
        mirror: true,
        points: [
          [1, 2],
          [3, 4],
        ],
      },
    },
  ]

  it('liest eine gespeicherte Zeichnung wieder ein', () => {
    expect(parseDrawing(serializeDrawing(actions))).toEqual(actions)
  })

  it('ergibt bei Unlesbarem eine leere Tafel', () => {
    expect(parseDrawing(null)).toEqual([])
    expect(parseDrawing('{kaputt')).toEqual([])
    expect(parseDrawing('{"v":99,"actions":[]}')).toEqual([])
    expect(
      parseDrawing('{"v":1,"actions":[{"kind":"stroke","stroke":{}}]}'),
    ).toEqual([])
  })

  it('speichert zu grosse Zeichnungen nicht', () => {
    const points = Array.from({ length: 300_000 }, (_, i): Point => [i, i])
    const big: Action[] = [
      {
        kind: 'stroke',
        stroke: { color: 'red', size: 1, erase: false, points },
      },
    ]
    expect(serializeDrawing(big)).toBeNull()
  })
})

describe('houseProgress', () => {
  // Ecken: 0 unten links, 1 unten rechts, 2 oben rechts, 3 oben links, 4 Dach
  const through = (...corners: number[]) => corners.map((i) => HOUSE_CORNERS[i])

  it('erkennt das ganze Haus in einem Zug', () => {
    const h = houseProgress(through(0, 1, 2, 3, 0, 2, 4, 3, 1))
    expect(h).toEqual({ lines: 8, twice: false, done: true })
  })

  it('zählt Linien unterwegs mit', () => {
    expect(houseProgress(through(0, 1, 2)).lines).toBe(2)
  })

  it('merkt doppelt gezogene Linien', () => {
    const h = houseProgress(through(0, 1, 0, 3, 2, 1, 3, 4, 2, 0))
    expect(h.twice).toBe(true)
    expect(h.done).toBe(false)
  })

  it('zählt Wege, die es im Haus nicht gibt, nicht mit', () => {
    expect(houseProgress(through(0, 4, 1)).lines).toBe(0)
  })

  it('braucht die Ecke nur ungefähr', () => {
    const h = houseProgress([
      [240, 860],
      [500, 855],
      [760, 840],
    ])
    expect(h.lines).toBe(1)
  })
})
