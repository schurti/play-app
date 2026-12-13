import { fireEvent, render, screen } from '@testing-library/react'
import { getGame } from '../../games'
import { EMOJI_IMAGES } from '../../lib/emojiImages'
import { seeded } from '../../test/seeded'
import { STEPS } from '../play/adaptive'
import { PLAY_AGES } from '../play/ages'
import SudokuTool from './SudokuTool'
import {
  candidates,
  countSolutions,
  sees,
  solvedGrid,
  SYMBOL_SETS,
  sudokuTask,
} from './tasks'

vi.mock('../../lib/audio', () => ({
  tone: vi.fn(),
  noise: vi.fn(),
  speak: vi.fn(),
  stopSpeech: vi.fn(),
}))

/** Erfüllt das Gitter alle Regeln? */
function valid(grid: readonly number[], size: number): boolean {
  return grid.every((v, a) =>
    grid.every((w, b) => !sees(a, b, size) || v !== w),
  )
}

describe('Mini-Sudoku: Aufgaben', () => {
  it('hat für alle Bilder eine Illustration', () => {
    for (const e of SYMBOL_SETS.flat())
      expect(EMOJI_IMAGES[e.replace(/️/g, '')], e).toBeDefined()
  })

  it('erkennt Reihe, Spalte und bei 4 × 4 den Block', () => {
    expect(sees(0, 2, 3)).toBe(true) // Reihe
    expect(sees(0, 6, 3)).toBe(true) // Spalte
    expect(sees(0, 4, 3)).toBe(false) // 3 × 3 hat keine Blöcke
    expect(sees(0, 5, 4)).toBe(true) // gleicher 2 × 2-Block
    expect(sees(0, 10, 4)).toBe(false)
    expect(candidates([0, 1, -1, -1, -1, -1, -1, -1, -1], 2, 3)).toEqual([2])
  })

  it('mischt immer gültige fertige Gitter', () => {
    for (let seed = 1; seed <= 60; seed++) {
      expect(valid(solvedGrid(3, seeded(seed)), 3)).toBe(true)
      expect(valid(solvedGrid(4, seeded(seed)), 4)).toBe(true)
    }
  })

  it('hat immer genau eine Lösung und mehr Lücken je Stufe', () => {
    for (const age of PLAY_AGES)
      for (let step = 0; step < STEPS; step++)
        for (let seed = 1; seed <= 30; seed++) {
          const task = sudokuTask(age, step, seeded(seed * 131 + age + step))
          const grid = task.solution.map((v, i) =>
            task.holes.includes(i) ? -1 : v,
          )
          expect(countSolutions(grid, task.size)).toBe(1)
          expect(task.symbols).toHaveLength(task.size)
          expect(new Set(task.symbols).size).toBe(task.size)
          expect(task.size).toBe(age <= 4 ? 3 : 4)
          expect(task.symbols[0] === '1').toBe(age === 6)
          if (step === 0) expect(task.holes.length).toBeGreaterThanOrEqual(2)
          expect(task.holes.length).toBeGreaterThanOrEqual(
            [
              [2, 3, 4],
              [2, 3, 4],
              [4, 6, 7],
              [6, 7, 8],
            ][age - 3][step],
          )
        }
  })
})

describe('Mini-Sudoku: Spiel', () => {
  const game = getGame('minisudoku')!

  beforeEach(() => {
    vi.useFakeTimers()
    localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('ein doppeltes Bild wird erklärt, richtig ausgefüllt ist gelöst', () => {
    const task = sudokuTask(5, 0, seeded(101))
    localStorage.setItem('play-app:play-age', '5')
    vi.spyOn(Math, 'random').mockImplementation(seeded(101))
    render(<SudokuTool game={game} color="#123" />)
    const pick = (v: number) =>
      fireEvent.click(
        screen.getByRole('button', { name: `${task.symbols[v]} einsetzen` }),
      )
    // Das erste leere Feld ist ausgewählt
    const first = task.holes[0]
    const r = Math.floor(first / 4) + 1
    const c = (first % 4) + 1
    expect(
      screen.getByRole('button', { name: `Reihe ${r}, Spalte ${c}, leer` }),
    ).toHaveAttribute('aria-pressed', 'true')
    // Ein Bild, das in der Reihe schon steht
    const rowStart = Math.floor(first / 4) * 4
    const given = [0, 1, 2, 3]
      .map((k) => rowStart + k)
      .find((i) => !task.holes.includes(i))
    if (given !== undefined) {
      pick(task.solution[given])
      expect(screen.getByRole('status')).toHaveTextContent(
        'In dieser Reihe gibt es das schon.',
      )
    }
    for (const h of task.holes) pick(task.solution[h])
    expect(screen.getByRole('status')).toHaveTextContent(
      /Super|Genau|Toll|Richtig|Bravo|Spitze/,
    )
  })

  it('der Tipp graut Bilder aus, die nicht passen', () => {
    const task = sudokuTask(4, 0, seeded(102))
    localStorage.setItem('play-app:play-age', '4')
    vi.spyOn(Math, 'random').mockImplementation(seeded(102))
    render(<SudokuTool game={game} color="#123" />)
    fireEvent.click(screen.getByRole('button', { name: 'Tipp' }))
    const enabled = task.symbols.filter(
      (sym) =>
        !(
          screen.getByRole('button', {
            name: `${sym} einsetzen`,
          }) as HTMLButtonElement
        ).disabled,
    )
    expect(enabled).toContain(task.symbols[task.solution[task.holes[0]]])
    expect(enabled.length).toBeLessThan(task.symbols.length)
  })
})
