import { getGame } from '../games'
import { gameUrl, shareGame, shareText } from './share'

const game = getGame('farben')!

afterEach(() => vi.unstubAllGlobals())

describe('shareText', () => {
  it('enthält Titel, Material und nummerierte Schritte', () => {
    const t = shareText(game)
    expect(t.split('\n')[0]).toBe(`${game.emoji} ${game.title}`)
    expect(t).toContain(`1. ${game.steps[0]}`)
    expect(t).toContain(`${game.steps.length}. ${game.steps.at(-1)}`)
  })

  it('verlinkt das Spiel direkt', () => {
    expect(gameUrl('farben', 'https://example.org')).toBe(
      'https://example.org/?spiel=farben',
    )
  })
})

describe('shareGame', () => {
  it('nutzt das Teilen-Menü des Geräts', async () => {
    const share = vi.fn(() => Promise.resolve())
    vi.stubGlobal('navigator', { ...navigator, share })
    expect(await shareGame(game)).toBe('shared')
    expect(share).toHaveBeenCalledWith(
      expect.objectContaining({
        title: game.title,
        url: expect.stringContaining('?spiel=farben'),
      }),
    )
  })

  it('meldet Abbrechen nicht als Fehler', async () => {
    const share = vi.fn(() =>
      Promise.reject(new DOMException('weg', 'AbortError')),
    )
    vi.stubGlobal('navigator', { ...navigator, share })
    expect(await shareGame(game)).toBe('cancelled')
  })

  it('kopiert ohne Teilen-Menü in die Zwischenablage', async () => {
    const writeText = vi.fn(() => Promise.resolve())
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    expect(await shareGame(game)).toBe('copied')
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining('?spiel=farben'),
    )
  })

  it('meldet, wenn gar nichts geht', async () => {
    vi.stubGlobal('navigator', {})
    expect(await shareGame(game)).toBe('failed')
  })
})
