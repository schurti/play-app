import { CATEGORY_IDS } from './categories'
import { GAMES, getGame } from './index'
import { TOOL_IDS } from '../tools/ids'
import type { Game } from './types'

const files = import.meta.glob<{ default: Game }>('./*/*.ts', { eager: true })
const gameFiles = Object.entries(files).filter(
  ([path]) => !path.endsWith('.test.ts'),
)

describe('Spiele', () => {
  it('hat 1146 Spiele', () => {
    expect(GAMES).toHaveLength(1146)
    expect(gameFiles).toHaveLength(1146)
  })

  it('hat die erwarteten Anzahlen je Kategorie', () => {
    const counts = Object.fromEntries(
      CATEGORY_IDS.map((c) => [
        c,
        GAMES.filter((g) => g.category === c).length,
      ]),
    )
    expect(counts).toEqual({
      lernen: 104,
      sprache: 51,
      knobeln: 56,
      malen: 56,
      papier: 56,
      bewegung: 86,
      draussen: 80,
      wasser: 36,
      basteln: 81,
      kochen: 51,
      musik: 49,
      forschen: 72,
      haushalt: 38,
      karten: 32,
      party: 42,
      gefuehle: 43,
      ruhe: 55,
      unterwegs: 37,
      rollen: 53,
      bauen: 36,
      geschwister: 32,
    })
  })

  it('hat eindeutige IDs', () => {
    expect(new Set(GAMES.map((g) => g.id)).size).toBe(GAMES.length)
  })

  it('Dateipfad entspricht Kategorie und ID', () => {
    for (const [path, mod] of gameFiles) {
      expect(path).toBe(`./${mod.default.category}/${mod.default.id}.ts`)
    }
  })

  it('hat vollständige Pflichtfelder', () => {
    for (const g of GAMES) {
      expect(g.steps.length, g.id).toBeGreaterThanOrEqual(1)
      expect(g.minutes, g.id).toBeGreaterThan(0)
      expect(g.title.trim(), g.id).not.toBe('')
      expect(g.learn.trim(), g.id).not.toBe('')
    }
  })

  it('verwendet jedes Werkzeug mindestens einmal', () => {
    for (const tool of TOOL_IDS) {
      expect(
        GAMES.filter((g) => g.tool === tool),
        tool,
      ).not.toHaveLength(0)
    }
  })

  it('verweist bei Bildschirm-Spielen auf ein Spiel in echt', () => {
    for (const g of GAMES.filter((g) => g.realGame)) {
      const real = getGame(g.realGame!)
      expect(real, g.id).toBeDefined()
      expect(real?.realGame, g.id).toBeUndefined()
    }
  })

  it('behält die Reihenfolge (Spiel des Tages)', () => {
    expect(GAMES[28].id).toBe('rollenrennen')
  })

  it('findet Spiele über getGame', () => {
    expect(getGame('farben')?.title).toBe('Farben-Jagd')
    expect(getGame('gibtsnicht')).toBeUndefined()
  })
})
