import { fireEvent, render, screen } from '@testing-library/react'
import { getGame } from '../../games'
import { seeded } from '../../test/seeded'
import PuzzleTool, { Slider } from '../puzzle/PuzzleTool'
import { puzzleTask } from '../puzzle/tasks'
import ShadowTool from '../shadow/ShadowTool'
import { shadowTask } from '../shadow/tasks'
import SpotTool from '../spot/SpotTool'
import { spotTask } from '../spot/tasks'
import type { PuzzleTask } from '../puzzle/tasks'
import type { Round } from './useRound'

vi.mock('../../lib/audio', () => ({
  tone: vi.fn(),
  noise: vi.fn(),
  speak: vi.fn(),
  stopSpeech: vi.fn(),
}))

const PRAISE = /Super|Genau|Toll|Richtig|Bravo|Spitze/
const status = () => screen.getByRole('status')
const button = (name: string) => screen.getByRole('button', { name })
const click = (name: string) => fireEvent.click(button(name))

function start(age: number, seed: number) {
  localStorage.setItem('play-app:play-age', String(age))
  vi.spyOn(Math, 'random').mockImplementation(seeded(seed))
}

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('Schatten-Finder', () => {
  const game = getGame('schattenfinder')!

  it('ein falscher Schatten wird ausgegraut, der richtige gelobt', () => {
    const task = shadowTask(3, 0, seeded(71))
    start(3, 71)
    render(<ShadowTool game={game} color="#123" />)
    const right = task.options.indexOf(task.target)
    const wrong = task.options.findIndex((o) => o !== task.target)
    click(`Schatten ${wrong + 1}`)
    expect(status()).toHaveTextContent('Umriss')
    expect(button(`Schatten ${wrong + 1}`)).toBeDisabled()
    click(`Schatten ${right + 1}`)
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('der Tipp blendet falsche Schatten aus, ab 6 Jahren sind sie gedreht', () => {
    const task = shadowTask(6, 0, seeded(72))
    start(6, 72)
    render(<ShadowTool game={game} color="#123" />)
    expect(
      screen.getByText('Achtung, die Schatten sind gedreht!'),
    ).toBeInTheDocument()
    click('Tipp')
    const disabled = task.options.filter(
      (_, i) => (button(`Schatten ${i + 1}`) as HTMLButtonElement).disabled,
    )
    expect(disabled).toHaveLength(1)
    expect(disabled[0]).not.toBe(task.target)
  })
})

describe('Unterschiede finden', () => {
  const game = getGame('unterschiede')!

  it('gleiche Stellen sind ein Fehlgriff, alle Unterschiede finden ist gelöst', () => {
    const task = spotTask(4, 0, seeded(81))
    start(4, 81)
    render(<SpotTool game={game} color="#123" />)
    expect(screen.getByText('Finde 2 Unterschiede!')).toBeInTheDocument()
    const same = task.top.findIndex((_, i) => !task.diffs.includes(i))
    click(`Feld ${same + 1}`)
    expect(status()).toHaveTextContent('Da ist alles gleich')
    click(`Feld ${task.diffs[0] + 1}`)
    expect(screen.getByText('1 von 2 gefunden')).toBeInTheDocument()
    // Nochmal antippen zählt nicht doppelt
    click(`Feld ${task.diffs[0] + 1}`)
    expect(screen.getByText('1 von 2 gefunden')).toBeInTheDocument()
    click(`Feld ${task.diffs[1] + 1}`)
    expect(status()).toHaveTextContent(PRAISE)
  })
})

describe('Bilder-Puzzle', () => {
  const game = getGame('bilderpuzzle')!

  it('Teil antippen und auf den Platz legen, ein falscher Platz zählt als Fehler', () => {
    const task = puzzleTask(4, 0, seeded(91))
    if (task.kind !== 'jigsaw') throw new Error('Puzzle erwartet')
    start(4, 91)
    render(<PuzzleTool game={game} color="#123" />)
    click('Teil 1')
    expect(button('Teil 1')).toHaveAttribute('aria-pressed', 'true')
    click('Platz 2')
    expect(status()).toHaveTextContent('anderen Platz')
    for (let i = 0; i < task.cols * task.rows; i++) {
      click(`Teil ${i + 1}`)
      click(`Platz ${i + 1}`)
    }
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('Schiebe-Puzzle: Teile neben der Lücke rutschen hinein', () => {
    const solve = vi.fn()
    const round = {
      phase: 'play',
      help: 1,
      solve,
      miss: vi.fn(),
    } as unknown as Round<PuzzleTask>
    const task = {
      kind: 'slide' as const,
      picture: '🦁',
      backdrop: 0,
      size: 3,
      // Ein Zug vor dem Ziel: Teil 8 liegt links neben der Lücke
      tiles: [0, 1, 2, 3, 4, 5, 6, 8, 7],
      scramble: 1,
    }
    render(<Slider round={round} task={task} />)
    expect(screen.getByText('8')).toBeInTheDocument()
    click('Teil 1')
    expect(screen.getByText('0 Züge')).toBeInTheDocument()
    click('Teil 8')
    expect(screen.getByText('1 Züge')).toBeInTheDocument()
    expect(solve).toHaveBeenCalledWith({ clean: true })
  })
})
