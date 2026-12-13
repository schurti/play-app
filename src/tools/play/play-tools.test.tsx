import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { getGame } from '../../games'
import FishTool from '../fish/FishTool'
import PairsTool from '../pairs/PairsTool'
import { robotTask, step, type Dir, type RobotTask } from '../robot/level'
import RobotTool, { RESET_MS, STEP_MS } from '../robot/RobotTool'
import { CELEBRATE_MS } from './useRound'

vi.mock('../../lib/audio', () => ({
  tone: vi.fn(),
  noise: vi.fn(),
  speak: vi.fn(),
  stopSpeech: vi.fn(),
}))

function seeded(seed: number): () => number {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const fish = getGame('mengenfischen')!
const pairs = getGame('paarefinden')!
const robot = getGame('roboterweg')!

const later = (ms: number) => act(() => vi.advanceTimersByTime(ms))

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('Mengen-Fischen', () => {
  it('2–3 J.: Fische fangen mit Mitzählen, nach sechs Aufgaben ist die Runde fertig', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    render(<FishTool game={fish} color="#123" />)
    expect(screen.getByRole('button', { name: '2–3 J.' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(
      screen.getByText('Stufe 1 von 3 · passt sich von selbst an'),
    ).toBeInTheDocument()
    for (let i = 0; i < 6; i++) {
      expect(
        screen.getByText('Fange einen Fisch!', { selector: 'p' }),
      ).toBeInTheDocument()
      fireEvent.click(
        screen.getAllByRole('button', { name: 'Fisch fangen' })[0],
      )
      expect(screen.getByRole('status')).toHaveTextContent('⭐ Super!')
      later(CELEBRATE_MS)
    }
    expect(screen.getByText('Geschafft!')).toBeInTheDocument()
    // Ohne Router (z. B. im Test) kein Sprung zum Spiel in echt
    expect(screen.queryByText(/Jetzt in echt/)).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '🔄 Noch eine Runde' }))
    expect(screen.getByLabelText('Aufgabe 1 von 6')).toBeInTheDocument()
  })

  it('steigt nach drei fehlerfreien Aufgaben eine Stufe auf', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    render(<FishTool game={fish} color="#123" />)
    for (let i = 0; i < 3; i++) {
      fireEvent.click(
        screen.getAllByRole('button', { name: 'Fisch fangen' })[0],
      )
      later(CELEBRATE_MS)
    }
    expect(
      screen.getByText('Stufe 2 von 3 · passt sich von selbst an'),
    ).toBeInTheDocument()
  })

  it('5 J.: merkt sich das Alter, „Fertig“ prüft und hilft beim Nachzählen', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    render(<FishTool game={fish} color="#123" />)
    fireEvent.click(screen.getByRole('button', { name: '5 J.' }))
    expect(localStorage.getItem('play-app:play-age')).toBe('5')
    expect(
      screen.getByText('Fange 3 Fische!', { selector: 'p' }),
    ).toBeInTheDocument()
    const catchOne = () =>
      fireEvent.click(
        screen.getAllByRole('button', { name: 'Fisch fangen' })[0],
      )
    catchOne()
    catchOne()
    // Ohne Hilfe zeigt der Eimer keine Zahl
    expect(screen.queryByLabelText('2 gefangen')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '✅ Fertig' }))
    expect(screen.getByRole('status')).toHaveTextContent(
      'Da fehlen noch Fische',
    )
    fireEvent.click(screen.getByRole('button', { name: 'Tipp' }))
    expect(screen.getByLabelText('2 gefangen')).toBeInTheDocument()
    catchOne()
    fireEvent.click(screen.getByRole('button', { name: '✅ Fertig' }))
    expect(screen.getByRole('status')).toHaveTextContent('⭐ Super!')
  })

  it('6+ J.: rechnet mit Antwort-Knöpfen, falsche Antworten werden gesperrt', () => {
    localStorage.setItem('play-app:play-age', '6')
    vi.spyOn(Math, 'random').mockReturnValue(0)
    render(<FishTool game={fish} color="#123" />)
    // Math.random = 0: 1 + 1 = 2
    expect(screen.getByText('1 + 1 = ?')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '3' }))
    expect(screen.getByRole('button', { name: '3' })).toBeDisabled()
    expect(screen.getByRole('status')).toHaveTextContent('Probier nochmal!')
    fireEvent.click(screen.getByRole('button', { name: '2' }))
    expect(screen.getByRole('status')).toHaveTextContent('⭐ Super!')
  })

  it('schlägt am Ende das passende Spiel in echt vor', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    render(
      <MemoryRouter>
        <FishTool game={fish} color="#123" />
      </MemoryRouter>,
    )
    for (let i = 0; i < 6; i++) {
      fireEvent.click(
        screen.getAllByRole('button', { name: 'Fisch fangen' })[0],
      )
      later(CELEBRATE_MS)
    }
    expect(
      screen.getByRole('button', { name: /Jetzt in echt: Dinge-Sammler/ }),
    ).toBeInTheDocument()
  })
})

describe('Paare finden', () => {
  it('zeigt den Kleinsten die Karten zuerst offen und erkennt Paare', () => {
    vi.spyOn(Math, 'random').mockImplementation(seeded(5))
    render(<PairsTool game={pairs} color="#123" />)
    const open = screen.getAllByRole('button', { name: /^Karte / })
    expect(open).toHaveLength(4)
    const labels = open.map((b) => b.getAttribute('aria-label'))
    later(3000)
    expect(
      screen.getAllByRole('button', { name: 'Verdeckte Karte' }),
    ).toHaveLength(4)
    const cards = screen.getAllByRole('button', { name: /Karte/ })
    const first = labels[0]
    const twin = labels.indexOf(first, 1)
    const other = [1, 2, 3].filter((i) => i !== twin)
    // Fehlgriff: deckt sich nach kurzer Zeit wieder zu
    fireEvent.click(cards[0])
    fireEvent.click(cards[other[0]])
    expect(screen.getAllByRole('button', { name: /^Karte / })).toHaveLength(2)
    later(1000)
    expect(
      screen.getAllByRole('button', { name: 'Verdeckte Karte' }),
    ).toHaveLength(4)
    fireEvent.click(cards[0])
    fireEvent.click(cards[twin])
    fireEvent.click(cards[other[0]])
    fireEvent.click(cards[other[1]])
    expect(screen.getByRole('status')).toHaveTextContent(
      /Super|Genau|Toll|Richtig|Bravo|Spitze/,
    )
  })

  it('6+ J. auf Stufe 3: Zahl und Menge oder Was gehört zusammen', () => {
    localStorage.setItem('play-app:play-age', '6')
    vi.spyOn(Math, 'random').mockReturnValue(0)
    render(<PairsTool game={pairs} color="#123" />)
    expect(
      screen.getAllByRole('button', { name: 'Verdeckte Karte' }),
    ).toHaveLength(12)
    expect(
      screen.getByText('Finde die Paare!', { selector: 'p' }),
    ).toBeInTheDocument()
  })
})

const MOVES: Record<number, Dir> = { 1: 'right', [-1]: 'left' }
const ARIA: Record<Dir, string> = {
  up: 'Hoch',
  down: 'Runter',
  left: 'Links',
  right: 'Rechts',
}

function dirs(task: RobotTask): Dir[] {
  return task.path.slice(1).map((cell, i) => {
    const d = cell - task.path[i]
    return MOVES[d] ?? (d > 0 ? 'down' : 'up')
  })
}

describe('Roboter-Weg', () => {
  it('4 J.: jeder Pfeil fährt sofort, Anstossen gibt einen Hinweis', () => {
    const expected = robotTask(4, 0, seeded(11))
    vi.spyOn(Math, 'random').mockImplementation(seeded(11))
    render(<RobotTool game={robot} color="#123" />)
    expect(screen.getByRole('button', { name: '4 J.' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(
      screen.queryByRole('button', { name: '2–3 J.' }),
    ).not.toBeInTheDocument()
    // Vom Start aus an den Rand fahren (geht überall ausser in der Mitte)
    const edge = (['up', 'down', 'left', 'right'] as const).find(
      (d) => step(3, expected.start, d) === null,
    )
    if (edge) {
      fireEvent.click(screen.getByRole('button', { name: ARIA[edge] }))
      expect(screen.getByRole('status')).toHaveTextContent(
        'Autsch! Da ist der Rand.',
      )
    }
    for (const d of dirs(expected))
      fireEvent.click(screen.getByRole('button', { name: ARIA[d] }))
    expect(screen.getByRole('status')).toHaveTextContent(
      /Super|Genau|Toll|Richtig|Bravo|Spitze/,
    )
  })

  it('5 J.: Programm planen und starten, ein Fehler setzt den Roboter zurück', () => {
    localStorage.setItem('play-app:play-age', '5')
    const expected = robotTask(5, 0, seeded(12))
    vi.spyOn(Math, 'random').mockImplementation(seeded(12))
    render(<RobotTool game={robot} color="#123" />)
    expect(
      screen.getByText('Plane den Weg zum Stern, dann drück auf Start!', {
        selector: 'p',
      }),
    ).toBeInTheDocument()
    const path = dirs(expected)
    // Zu kurz: nur der erste Schritt
    fireEvent.click(screen.getByRole('button', { name: ARIA[path[0]] }))
    fireEvent.click(screen.getByRole('button', { name: '▶ Start' }))
    expect(screen.getByRole('button', { name: ARIA[path[0]] })).toBeDisabled()
    later(STEP_MS * 3)
    expect(screen.getByRole('status')).toHaveTextContent(
      'Der Roboter ist noch nicht beim Stern.',
    )
    later(RESET_MS)
    // Programm bleibt stehen, der Rest wird ergänzt
    for (const d of path.slice(1))
      fireEvent.click(screen.getByRole('button', { name: ARIA[d] }))
    fireEvent.click(screen.getByRole('button', { name: '▶ Start' }))
    later(STEP_MS * (path.length + 1))
    expect(screen.getByRole('status')).toHaveTextContent(
      /Super|Genau|Toll|Richtig|Bravo|Spitze/,
    )
  })

  it('6+ J.: ×2 und ×3 wiederholen den letzten Befehl', () => {
    localStorage.setItem('play-app:play-age', '6')
    vi.spyOn(Math, 'random').mockImplementation(seeded(13))
    render(<RobotTool game={robot} color="#123" />)
    fireEvent.click(screen.getByRole('button', { name: 'Rechts' }))
    fireEvent.click(screen.getByRole('button', { name: '×3' }))
    expect(screen.getByLabelText('Programm')).toHaveTextContent('→×3')
    fireEvent.click(screen.getByRole('button', { name: '×3' }))
    expect(screen.getByLabelText('Programm')).toHaveTextContent(/^→$/)
    fireEvent.click(
      screen.getByRole('button', { name: 'Letzten Befehl löschen' }),
    )
    expect(screen.getByLabelText('Programm')).toHaveTextContent(
      'Tippe Pfeile an',
    )
  })
})
