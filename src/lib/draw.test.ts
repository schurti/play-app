import {
  hasDrawing,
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
