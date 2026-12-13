import { act, fireEvent, render, screen } from '@testing-library/react'
import { getGame } from '../../games'
import { seeded } from '../../test/seeded'
import FigureTool from '../figure/FigureTool'
import { figureTask, sameShape, turn } from '../figure/tasks'
import HouseTool from '../houses/HouseTool'
import { houseTask } from '../houses/tasks'
import KimTool, { COVER_MS } from '../kim/KimTool'
import { kimTask } from '../kim/tasks'
import MazeTool from '../maze/MazeTool'
import { mazeTask, route, solution } from '../maze/tasks'
import ParkTool from '../parking/ParkTool'
import { parkTask, solve } from '../parking/tasks'
import PipeTool from '../pipes/PipeTool'
import { pathMasks, pipeTask, tapsTo } from '../pipes/tasks'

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

describe('Maus-Labyrinth', () => {
  const game = getGame('mauslabyrinth')!
  const cell = (cols: number, i: number) =>
    screen.getByRole('button', {
      name: new RegExp(
        `^Feld ${Math.floor(i / cols) + 1}-${(i % cols) + 1}(,|$)`,
      ),
    })

  it('ohne Schlüssel bleibt die Tür zu, mit Schlüssel geht es zum Käse', () => {
    const t = mazeTask(6, 0, seeded(301))
    start(6, 301)
    render(<MazeTool game={game} color="#123" />)
    // Direkt zum Ziel: die Tür ist zu
    for (const c of route(t, t.start, t.goal)!.slice(1))
      fireEvent.click(cell(t.cols, c))
    expect(status()).toHaveTextContent('Die Tür ist zu')
    // Zurück zum Start, dann über den Schlüssel
    fireEvent.click(cell(t.cols, t.start))
    for (const c of solution(t).slice(1)) fireEvent.click(cell(t.cols, c))
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('durch eine Mauer geht es nicht', () => {
    const t = mazeTask(4, 0, seeded(302))
    start(4, 302)
    render(<MazeTool game={game} color="#123" />)
    // Ein Feld zwei Schritte weg ist kein Nachbar: nichts passiert
    const far = route(t, t.start, t.goal)![2]
    fireEvent.click(cell(t.cols, far))
    expect(status()).toBeEmptyDOMElement()
  })
})

describe('Was ist weg?', () => {
  const game = getGame('wasistweg')!

  it('Augen zu, dann das Richtige finden', () => {
    const t = kimTask(3, 0, seeded(311))
    start(3, 311)
    render(<KimTool game={game} color="#123" />)
    expect(screen.queryByRole('button', { name: t.missing[0] })).toBeNull()
    click('🙈 Augen zu!')
    act(() => vi.advanceTimersByTime(COVER_MS))
    const wrong = t.options.find((o) => !t.missing.includes(o))!
    click(wrong)
    expect(status()).toHaveTextContent('gar nicht auf dem Tablett')
    expect(button(wrong)).toBeDisabled()
    click(t.missing[0])
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('ab 6 Jahren: die zwei finden, die den Platz getauscht haben', () => {
    const t = kimTask(6, 0, seeded(312))
    expect(t.mode).toBe('swap')
    start(6, 312)
    render(<KimTool game={game} color="#123" />)
    click('🙈 Augen zu!')
    act(() => vi.advanceTimersByTime(COVER_MS))
    const still = t.before.findIndex((_, i) => !t.swapped.includes(i))
    click(`Platz ${still + 1}`)
    expect(status()).toHaveTextContent('am gleichen Platz')
    for (const i of t.swapped) click(`Platz ${i + 1}`)
    expect(status()).toHaveTextContent(PRAISE)
  })
})

describe('Wasser-Leitung', () => {
  const game = getGame('wasserleitung')!

  it('fliesst, wenn alle Rohre des Wegs richtig gedreht sind', () => {
    const t = pipeTask(4, 0, seeded(321))
    start(4, 321)
    render(<PipeTool game={game} color="#123" />)
    const masks = pathMasks(t.path, t.cols)
    t.path.forEach((c, i) => {
      const name = `Rohr ${Math.floor(c / t.cols) + 1}-${(c % t.cols) + 1}`
      for (let k = 0; k < tapsTo(t.tiles[c]!, masks[i]); k++) click(name)
    })
    expect(status()).toHaveTextContent(PRAISE)
  })
})

describe('Formen-Legen', () => {
  const game = getGame('formenlegen')!
  const slot = (i: number) =>
    screen.getByRole('button', { name: `Platz ${i + 1}` })

  it('eine falsche Form wird erklärt, richtig gelegt ist das Bild fertig', () => {
    const t = figureTask(3, 0, seeded(331))
    start(3, 331)
    render(<FigureTool game={game} color="#123" />)
    const pieces = t.figure.pieces
    // Erstes Teil auf einen Platz mit anderer Form
    const first = t.tray[0].piece
    const other = pieces.findIndex((s) => !sameShape(s, pieces[first]))
    click('Form 1')
    fireEvent.click(slot(other))
    expect(status()).toHaveTextContent('passt hier nicht')
    const taken = new Set<number>()
    t.tray.forEach(({ piece }, i) => {
      const target = pieces.findIndex(
        (s, k) => !taken.has(k) && sameShape(s, pieces[piece]),
      )
      taken.add(target)
      click(`Form ${i + 1}`)
      fireEvent.click(slot(target))
    })
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('ab 6 Jahren muss man gedrehte Formen zuerst zurückdrehen', () => {
    const t = figureTask(6, 0, seeded(332))
    start(6, 332)
    render(<FigureTool game={game} color="#123" />)
    const i = t.tray.findIndex((x) => x.turns > 0)
    const { piece, turns } = t.tray[i]
    const target = t.figure.pieces[piece]
    click(`Form ${i + 1}`)
    fireEvent.click(slot(piece))
    // Gedreht passt es nicht: ein Hinweis zum Drehen
    expect(sameShape(turn(target, turns), target)).toBe(false)
    expect(status()).toHaveTextContent('Dreh die Form zuerst')
    click(`Form ${i + 1}`)
    for (let k = turns; k < 4; k++) click('↻ Drehen')
    fireEvent.click(slot(piece))
    expect(screen.queryByRole('button', { name: `Form ${i + 1}` })).toBeNull()
  })
})

describe('Ausparken', () => {
  const game = getGame('ausparken')!

  it('Autos lassen sich ziehen, bis das rote hinausfährt', () => {
    const t = parkTask(4, 0, seeded(341))
    start(4, 341)
    // Das Brett ist 240 Pixel breit: 60 Pixel je Feld bei 4 × 4
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(
      DOMRect.fromRect({ x: 0, y: 0, width: 60 * t.size, height: 60 * t.size }),
    )
    render(<ParkTool game={game} color="#123" />)
    let pos = t.start
    for (const next of solve(t.cars, t.start, t.size)!) {
      const i = next.findIndex((p, k) => p !== pos[k])
      const car = button(
        i === 0
          ? 'Rotes Auto'
          : `${t.cars[i].len === 3 ? 'Lastwagen' : 'Auto'} ${i}`,
      )
      const h = t.cars[i].dir === 'h'
      const d = (next[i] - pos[i]) * 60
      fireEvent.pointerDown(car, { pointerId: 1, clientX: 100, clientY: 100 })
      fireEvent.pointerMove(car, {
        pointerId: 1,
        clientX: 100 + (h ? d : 0),
        clientY: 100 + (h ? 0 : d),
      })
      fireEvent.pointerUp(car, { pointerId: 1 })
      pos = next
    }
    expect(screen.getByText(`${t.least} Züge`)).toBeInTheDocument()
    expect(status()).toHaveTextContent(PRAISE)
  })
})

describe('Wer wohnt wo?', () => {
  const game = getGame('werwohntwo')!
  const name = (nom: string) => nom.split(' ')[1]

  it('nennt den Hinweis, der nicht stimmt, und lobt die Lösung', () => {
    const t = houseTask(5, 0, seeded(351))
    start(5, 351)
    render(<HouseTool game={game} color="#123" />)
    const n = t.animals.length
    // Erst alle um ein Haus verschoben: das stimmt nicht
    t.animals.forEach((a, i) => {
      click(name(a.nom))
      click(t.houses[(t.solution[i] + 1) % n].name)
    })
    expect(status()).toHaveTextContent('Noch nicht:')
    // Dann jedes Tier in sein Haus (wer dort wohnt, tauscht)
    t.animals.forEach((a, i) => {
      click(name(a.nom))
      click(t.houses[t.solution[i]].name)
    })
    expect(status()).toHaveTextContent(PRAISE)
  })
})
