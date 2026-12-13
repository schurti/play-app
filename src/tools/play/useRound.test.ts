import { act, renderHook } from '@testing-library/react'
import { CELEBRATE_MS, useRound } from './useRound'

vi.mock('../../lib/audio', () => ({
  tone: vi.fn(),
  noise: vi.fn(),
  speak: vi.fn(),
  stopSpeech: vi.fn(),
}))

/** Generator, der die Aufgaben der Reihe nach aus `list` liefert (danach immer die letzte). */
function sequence<T>(list: T[]) {
  let i = 0
  return vi.fn(() => list[Math.min(i++, list.length - 1)])
}

function next<T>(result: { current: { solve(): void; task: T } }): T {
  act(() => result.current.solve())
  act(() => vi.advanceTimersByTime(CELEBRATE_MS))
  return result.current.task
}

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('useRound', () => {
  it('zeigt dieselbe Aufgabe nicht zweimal hintereinander', () => {
    const make = sequence([{ w: 'Schwein' }, { w: 'Schwein' }, { w: 'Insel' }])
    const { result } = renderHook(() =>
      useRound({ ages: [4], length: 6, make }),
    )
    expect(result.current.task).toEqual({ w: 'Schwein' })
    expect(next(result)).toEqual({ w: 'Insel' })
  })

  it('vergleicht mit `taskKey`, z. B. nur das Wort', () => {
    const make = sequence([
      { w: 'Maus', n: 1 },
      { w: 'Maus', n: 2 },
      { w: 'Haus', n: 3 },
    ])
    const { result } = renderHook(() =>
      useRound({ ages: [4], length: 6, make, taskKey: (t) => t.w }),
    )
    expect(next(result)).toEqual({ w: 'Haus', n: 3 })
  })

  it('meidet auch die Aufgaben kurz davor', () => {
    const make = sequence(['A', 'B', 'A', 'B', 'C'])
    const { result } = renderHook(() =>
      useRound({ ages: [4], length: 6, make }),
    )
    expect(next(result)).toBe('B')
    expect(next(result)).toBe('C')
  })

  it('geht trotzdem weiter, wenn es nur eine mögliche Aufgabe gibt', () => {
    const make = vi.fn(() => 'immer gleich')
    const { result } = renderHook(() =>
      useRound({ ages: [4], length: 6, make }),
    )
    expect(next(result)).toBe('immer gleich')
    expect(result.current.index).toBe(1)
    expect(make.mock.calls.length).toBeLessThan(40)
  })
})
