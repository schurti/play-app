import { act, fireEvent, render, screen } from '@testing-library/react'
import { getGame } from '../../games'
import { seeded } from '../../test/seeded'
import ClockTool, { SetBoard } from '../clock/ClockTool'
import { clockTask, DAY, timeLabel } from '../clock/tasks'
import ScaleTool from '../scale/ScaleTool'
import { scaleTask } from '../scale/tasks'
import ShopTool from '../shop/ShopTool'
import { COIN_NAMES, money, shopTask } from '../shop/tasks'
import type { Round } from './useRound'
import type { ClockTask } from '../clock/tasks'

vi.mock('../../lib/audio', () => ({
  tone: vi.fn(),
  noise: vi.fn(),
  speak: vi.fn(),
  stopSpeech: vi.fn(),
}))

const PRAISE = /Super|Genau|Toll|Richtig|Bravo|Spitze/
const status = () => screen.getByRole('status')
const click = (name: string | RegExp) =>
  fireEvent.click(screen.getByRole('button', { name }))

/** Rendert ein Werkzeug mit festem Alter und wiederholbarem Zufall */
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

describe('Wippe', () => {
  const game = getGame('wippe')!

  it('2–3 J.: ein Fehlgriff erklärt, was schwerer ist', () => {
    const task = scaleTask(3, 0, seeded(31))
    if (task.kind !== 'pick') throw new Error('Vergleich erwartet')
    start(3, 31)
    render(<ScaleTool game={game} color="#123" />)
    expect(screen.getByText('Was ist schwerer?')).toBeInTheDocument()
    const [heavy, light] =
      task.left.weight > task.right.weight
        ? [task.left, task.right]
        : [task.right, task.left]
    click(light.name)
    expect(status()).toHaveTextContent(`ist schwerer als ${light.name}`)
    expect(screen.getByRole('button', { name: light.name })).toBeDisabled()
    click(heavy.name)
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('5 J.: erst wenn beide Seiten gleich schwer sind, bleibt die Wippe gerade', () => {
    const task = scaleTask(5, 0, seeded(32))
    if (task.kind !== 'balance') throw new Error('Gleichgewicht erwartet')
    start(5, 32)
    render(<ScaleTool game={game} color="#123" />)
    click('Klotz dazulegen')
    if (task.left > 1) {
      click('⚖️ Loslassen')
      expect(status()).toHaveTextContent('Leg noch Klötze dazu')
    }
    for (let i = 1; i < task.left; i++) click('Klotz dazulegen')
    click('Klotz dazulegen')
    click('⚖️ Loslassen')
    expect(status()).toHaveTextContent('Nimm Klötze weg')
    click('Klotz wegnehmen')
    click('⚖️ Loslassen')
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('6+ J.: die Gleichung lösen und der Tipp hilft beim Ersetzen', () => {
    const task = scaleTask(6, 0, seeded(33))
    if (task.kind !== 'equation') throw new Error('Gleichung erwartet')
    start(6, 33)
    render(<ScaleTool game={game} color="#123" />)
    expect(
      screen.getAllByRole('img', { name: /wiegt so viel wie/ }),
    ).toHaveLength(task.facts.length)
    click('Tipp')
    expect(screen.getByText(/Ersetze, was du schon weisst/)).toBeInTheDocument()
    const wrong = task.options.find((n) => n !== task.answer)!
    click(String(wrong))
    expect(screen.getByRole('button', { name: String(wrong) })).toBeDisabled()
    click(String(task.answer))
    expect(status()).toHaveTextContent(PRAISE)
  })
})

describe('Chäsladen', () => {
  const game = getGame('chaesladen')!

  it('4 J.: alle gleichen Münzen finden, eine falsche wird benannt', () => {
    const task = shopTask(4, 0, seeded(41))
    if (task.kind !== 'sort') throw new Error('Sortieren erwartet')
    start(4, 41)
    render(<ShopTool game={game} color="#123" />)
    const other = task.pile.find((c) => c.value !== task.target)!
    fireEvent.click(
      screen.getAllByRole('button', { name: COIN_NAMES[other.value] })[0],
    )
    expect(status()).toHaveTextContent(
      `Das ist ein ${COIN_NAMES[other.value]}.`,
    )
    const targets = screen.getAllByRole('button', {
      name: COIN_NAMES[task.target],
    })
    for (const b of targets) fireEvent.click(b)
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('5 J.: genau bezahlen, zu viel wird bemerkt, der Tipp zeigt die Summe', () => {
    const task = shopTask(5, 0, seeded(42))
    if (task.kind !== 'pay') throw new Error('Bezahlen erwartet')
    start(5, 42)
    render(<ShopTool game={game} color="#123" />)
    expect(screen.getByText(money(task.price))).toBeInTheDocument()
    const coins = task.price / 100
    for (let i = 0; i <= coins; i++) click('Einfränkler hinlegen')
    click('✅ Bezahlen')
    expect(status()).toHaveTextContent('zu viel')
    click('Tipp')
    expect(screen.getByText(money(task.price + 100))).toBeInTheDocument()
    fireEvent.click(
      screen.getAllByRole('button', { name: 'Einfränkler zurücknehmen' })[0],
    )
    click('✅ Bezahlen')
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('6+ J.: das Rückgeld wählen', () => {
    const task = shopTask(6, 0, seeded(43))
    if (task.kind !== 'change') throw new Error('Rückgeld erwartet')
    start(6, 43)
    render(<ShopTool game={game} color="#123" />)
    const wrong = task.options.find((n) => n !== task.answer)!
    click(money(wrong))
    expect(screen.getByRole('button', { name: money(wrong) })).toBeDisabled()
    click(money(task.answer))
    expect(status()).toHaveTextContent(PRAISE)
  })
})

describe('Tages-Uhr', () => {
  const game = getGame('tagesuhr')!

  it('4 J.: Tagesablauf der Reihe nach antippen', () => {
    const task = clockTask(4, 0, seeded(51))
    if (task.kind !== 'order') throw new Error('Reihenfolge erwartet')
    start(4, 51)
    render(<ClockTool game={game} color="#123" />)
    click(DAY[task.cards[1]].name)
    expect(status()).toHaveTextContent('Was machst du noch früher am Tag?')
    for (const card of task.cards) click(DAY[card].name)
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('5 J.: die Uhr lesen', () => {
    const task = clockTask(5, 0, seeded(52))
    if (task.kind !== 'read') throw new Error('Uhr lesen erwartet')
    start(5, 52)
    render(<ClockTool game={game} color="#123" />)
    expect(screen.getByRole('img', { name: 'Uhr' })).toBeInTheDocument()
    click(timeLabel(task.time))
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('Zeiger stellen: erst die richtige Zeit zählt', () => {
    const task: Extract<ClockTask, { kind: 'set' }> = {
      kind: 'set',
      time: { h: 2, m: 0 },
      start: { h: 12, m: 0 },
      stepMin: 60,
    }
    const round = {
      phase: 'play',
      help: 0,
      solve: vi.fn(),
      miss: vi.fn(),
    } as unknown as Round<ClockTask>
    render(<SetBoard round={round} task={task} />)
    click('Später')
    click('✅ Fertig')
    expect(round.miss).toHaveBeenCalledTimes(1)
    click('Später')
    click('✅ Fertig')
    expect(round.solve).toHaveBeenCalledTimes(1)
  })
})

it('zeigt nach dem Lob die nächste Aufgabe', () => {
  start(4, 60)
  const task = clockTask(4, 0, seeded(60))
  if (task.kind !== 'order') throw new Error('Reihenfolge erwartet')
  render(<ClockTool game={getGame('tagesuhr')!} color="#123" />)
  for (const card of task.cards) click(DAY[card].name)
  act(() => vi.advanceTimersByTime(1300))
  expect(screen.getByLabelText('Aufgabe 2 von 6')).toBeInTheDocument()
})
