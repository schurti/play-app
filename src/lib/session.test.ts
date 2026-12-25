import { drawFresh, makeFresh, pickFresh, resetSession } from './session'

const ABC = ['a', 'b', 'c', 'd', 'e']
const times = <T>(n: number, fn: () => T) => Array.from({ length: n }, fn)

describe('pickFresh', () => {
  it('wiederholt nichts, bis alles dran war', () => {
    for (let run = 0; run < 20; run++) {
      resetSession()
      expect(times(5, () => pickFresh('x', ABC)).sort()).toEqual(ABC)
    }
  })

  it('beginnt danach neu, aber nie zweimal dasselbe hintereinander', () => {
    const seq = times(200, () => pickFresh('x', ABC))
    for (let i = 1; i < seq.length; i++) expect(seq[i]).not.toBe(seq[i - 1])
    for (let i = 0; i < 200; i += 5)
      expect(seq.slice(i, i + 5).sort()).toEqual(ABC)
  })

  it('trennt die Spiele voneinander', () => {
    times(4, () => pickFresh('x', ABC))
    expect(times(5, () => pickFresh('y', ABC)).sort()).toEqual(ABC)
  })

  it('merkt sich Einträge auch über überlappende Stufen hinweg', () => {
    times(2, () => pickFresh('x', ['a', 'b']))
    expect(times(3, () => pickFresh('x', ABC)).sort()).toEqual(['c', 'd', 'e'])
  })

  it('vergisst beim Neubeginn nur die eigene Stufe', () => {
    times(3, () => pickFresh('x', ['c', 'd', 'e']))
    times(3, () => pickFresh('x', ['a', 'b']))
    expect(['a', 'b']).toContain(pickFresh('x', ABC))
  })

  it('geht auch mit einem einzigen Eintrag weiter', () => {
    expect(times(3, () => pickFresh('x', ['a']))).toEqual(['a', 'a', 'a'])
  })
})

describe('drawFresh', () => {
  it('zieht nur Verschiedene, auch wenn die Liste dabei neu beginnt', () => {
    const seen = new Set(drawFresh('x', ABC, 3))
    const second = drawFresh('x', ABC, 3)
    expect(new Set(second).size).toBe(3)
    for (const k of ABC) if (!seen.has(k)) expect(second).toContain(k)
  })

  it('liefert höchstens so viele, wie es gibt', () => {
    expect(drawFresh('x', ABC, 9).sort()).toEqual(ABC)
  })
})

describe('makeFresh', () => {
  it('sucht eine neue Aufgabe', () => {
    const list = ['a', 'a', 'b', 'a', 'b', 'c']
    const make = () => list.shift()!
    expect(times(3, () => makeFresh('x', make))).toEqual(['a', 'b', 'c'])
  })

  it('wiederholt bei kleiner Auswahl nie dieselbe direkt', () => {
    let i = 0
    const seq = times(100, () => makeFresh('x', () => ABC[i++ % 3]))
    for (let k = 1; k < seq.length; k++) expect(seq[k]).not.toBe(seq[k - 1])
  })
})
