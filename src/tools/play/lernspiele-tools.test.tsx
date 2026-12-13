import { act, fireEvent, render, screen } from '@testing-library/react'
import { getGame } from '../../games'
import { speak } from '../../lib/audio'
import { seeded } from '../../test/seeded'
import PatternTool from '../pattern/PatternTool'
import { itemName, patternTask } from '../pattern/tasks'
import SoundTool from '../sound/SoundTool'
import { soundTask } from '../sound/tasks'
import SyllableTool from '../syllable/SyllableTool'
import { WORDS } from '../words/words'
import { CELEBRATE_MS } from './useRound'

vi.mock('../../lib/audio', () => ({
  tone: vi.fn(),
  noise: vi.fn(),
  speak: vi.fn(),
  stopSpeech: vi.fn(),
}))

const PRAISE = /Super|Genau|Toll|Richtig|Bravo|Spitze/
const later = (ms: number) => act(() => vi.advanceTimersByTime(ms))
const status = () => screen.getByRole('status')

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('Laut-Lok', () => {
  const game = getGame('lautlok')!

  it('2–3 J.: Tierlaut hören und das Tier finden, ein Fehlgriff erklärt das Tier', () => {
    const task = soundTask(3, 0, seeded(21))
    if (task.kind !== 'animal') throw new Error('Tierlaut erwartet')
    vi.spyOn(Math, 'random').mockImplementation(seeded(21))
    render(<SoundTool game={game} color="#123" />)
    expect(
      screen.getByText(`Wer macht „${task.animal.sound}“?`),
    ).toBeInTheDocument()
    const other = task.options.find((a) => a !== task.animal)!
    fireEvent.click(screen.getByRole('button', { name: other.name }))
    expect(status()).toHaveTextContent(`macht „${other.sound}“`)
    expect(screen.getByRole('button', { name: other.name })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: task.animal.name }))
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('5 J.: der Tipp zeigt die Namen mit hervorgehobenem Anfangsbuchstaben', () => {
    localStorage.setItem('play-app:play-age', '5')
    const task = soundTask(5, 0, seeded(22))
    if (task.kind !== 'letter') throw new Error('Buchstabe erwartet')
    vi.spyOn(Math, 'random').mockImplementation(seeded(22))
    render(<SoundTool game={game} color="#123" />)
    expect(
      screen.getByText(`Was fängt mit ${task.letter} an?`),
    ).toBeInTheDocument()
    expect(
      screen.queryByText(task.answer.word.slice(1)),
    ).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Tipp' }))
    expect(screen.getByText(task.answer.word.slice(1))).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: task.answer.word }))
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('6+ J.: Wort aus Buchstaben legen, falsche Buchstaben zählen als Fehler', () => {
    localStorage.setItem('play-app:play-age', '6')
    const task = soundTask(6, 0, seeded(23))
    if (task.kind !== 'build') throw new Error('Wort legen erwartet')
    vi.spyOn(Math, 'random').mockImplementation(seeded(23))
    render(<SoundTool game={game} color="#123" />)
    const word = task.target.word.toUpperCase()
    const wrong = task.tiles.find((ch) => ch !== word[0])!
    fireEvent.click(screen.getAllByRole('button', { name: wrong })[0])
    expect(status()).toHaveTextContent(`Hör genau hin: ${task.target.word}`)
    for (const ch of word) {
      const tile = screen
        .getAllByRole('button', { name: ch })
        .find((b) => !b.hasAttribute('disabled'))!
      fireEvent.click(tile)
    }
    expect(status()).toHaveTextContent(PRAISE)
    expect(speak).toHaveBeenLastCalledWith(task.target.word)
  })
})

describe('Silben-Trommel', () => {
  const game = getGame('silbentrommel')!

  /** Das Wort der aktuellen Aufgabe, aus dem Bild gelesen */
  const current = () => {
    const label = screen
      .getByRole('button', { name: / anhören$/ })
      .getAttribute('aria-label')!
    return WORDS.find((w) => `${w.word} anhören` === label)!
  }

  it('4 J.: pro Silbe einmal trommeln, falsch gezählt hilft beim Nachsprechen', () => {
    vi.spyOn(Math, 'random').mockImplementation(seeded(31))
    render(<SyllableTool game={game} color="#123" />)
    expect(
      screen.queryByRole('button', { name: '2–3 J.' }),
    ).not.toBeInTheDocument()
    const word = current()
    const n = word.syllables.length
    for (let i = 0; i <= n; i++)
      fireEvent.click(screen.getByRole('button', { name: 'Trommeln' }))
    expect(screen.getByLabelText(`${n + 1} Mal getrommelt`)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '✅ Fertig' }))
    expect(status()).toHaveTextContent('Sprich langsam mit')
    expect(speak).toHaveBeenLastCalledWith(word.syllables.join(', '))
    expect(screen.getByLabelText('0 Mal getrommelt')).toBeInTheDocument()
    for (let i = 0; i < n; i++)
      fireEvent.click(screen.getByRole('button', { name: 'Trommeln' }))
    fireEvent.click(screen.getByRole('button', { name: '✅ Fertig' }))
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('6+ J.: nach drei Trommel-Aufgaben kommt der Vergleich', () => {
    localStorage.setItem('play-app:play-age', '6')
    vi.spyOn(Math, 'random').mockImplementation(seeded(32))
    render(<SyllableTool game={game} color="#123" />)
    for (let k = 0; k < 3; k++) {
      const n = current().syllables.length
      for (let i = 0; i < n; i++)
        fireEvent.click(screen.getByRole('button', { name: 'Trommeln' }))
      fireEvent.click(screen.getByRole('button', { name: '✅ Fertig' }))
      later(CELEBRATE_MS)
    }
    expect(
      screen.getByText('Welches Wort hat die meisten Silben?'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Stufe 2 von 3 · passt sich von selbst an'),
    ).toBeInTheDocument()
  })
})

describe('Muster-Kette', () => {
  const game = getGame('musterkette')!

  it('2–3 J.: Farbperlen im Wechsel fortsetzen', () => {
    const task = patternTask(3, 0, seeded(41))
    vi.spyOn(Math, 'random').mockImplementation(seeded(41))
    render(<PatternTool game={game} color="#123" />)
    expect(screen.getByText('Wie geht die Kette weiter?')).toBeInTheDocument()
    const wrong = task.options.find(
      (o) => itemName(o) !== itemName(task.answer),
    )!
    fireEvent.click(screen.getByRole('button', { name: itemName(wrong) }))
    expect(status()).toHaveTextContent('Probier nochmal!')
    fireEvent.click(screen.getByRole('button', { name: itemName(task.answer) }))
    expect(status()).toHaveTextContent(PRAISE)
  })

  it('6+ J.: Zahlenreihe, der Tipp zeigt die Abstände', () => {
    localStorage.setItem('play-app:play-age', '6')
    const task = patternTask(6, 0, seeded(42))
    vi.spyOn(Math, 'random').mockImplementation(seeded(42))
    render(<PatternTool game={game} color="#123" />)
    expect(
      screen.getByText('Wie geht die Zahlenreihe weiter?'),
    ).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Tipp' }))
    expect(screen.getAllByText(`+${task.steps![0]}`)).toHaveLength(
      task.steps!.length,
    )
    fireEvent.click(screen.getByRole('button', { name: itemName(task.answer) }))
    expect(status()).toHaveTextContent(PRAISE)
  })
})
