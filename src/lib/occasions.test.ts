import { GAMES } from '../games'
import { OCCASIONS, type Occasion } from '../games/occasions'
import { dailyPick } from './daily'
import { activeOccasion, easter, firstAdvent } from './occasions'

const on = (y: number, m: number, d: number) =>
  activeOccasion(new Date(y, m - 1, d))?.occasion ?? null

describe('Kalender', () => {
  it('berechnet Ostern', () => {
    expect(easter(2025)).toEqual(new Date(2025, 3, 20))
    expect(easter(2026)).toEqual(new Date(2026, 3, 5))
    expect(easter(2027)).toEqual(new Date(2027, 2, 28))
  })

  it('berechnet den ersten Advent', () => {
    expect(firstAdvent(2026)).toEqual(new Date(2026, 10, 29))
    expect(firstAdvent(2027)).toEqual(new Date(2027, 10, 28))
    // Weihnachten an einem Sonntag
    expect(firstAdvent(2022)).toEqual(new Date(2022, 10, 27))
  })
})

describe('activeOccasion', () => {
  it('erkennt die Anlässe, der speziellere gewinnt', () => {
    expect(on(2026, 11, 27)).toBe('advent')
    expect(on(2026, 12, 2)).toBe('samichlaus')
    expect(on(2026, 12, 10)).toBe('advent')
    expect(on(2026, 12, 30)).toBe('silvester')
    expect(on(2027, 1, 1)).toBe('silvester')
    expect(on(2026, 4, 3)).toBe('ostern')
    expect(on(2026, 2, 12)).toBe('fasnacht')
    expect(on(2026, 8, 1)).toBe('august')
    expect(on(2026, 11, 8)).toBe('raebeliechtli')
  })

  it('ist sonst null', () => {
    expect(on(2026, 1, 15)).toBeNull()
    expect(on(2026, 6, 15)).toBeNull()
    expect(on(2026, 10, 10)).toBeNull()
  })
})

describe('Spiele zu Anlässen', () => {
  it('hat für jeden Anlass Spiele', () => {
    for (const o of Object.keys(OCCASIONS) as Occasion[]) {
      expect(
        GAMES.filter((g) => g.occasions?.includes(o)).length,
        o,
      ).toBeGreaterThan(0)
    }
  })

  it('zeigt im Anlass jeden zweiten Tag ein passendes Spiel, ohne Wiederholung', () => {
    // 1.–6. Dezember 2026: Samichlaus, vier Spiele
    const picks = [1, 2, 3, 4, 5, 6].map((d) =>
      dailyPick(GAMES, new Date(2026, 11, d)),
    )
    const special = picks.filter((p) => p.occasion === 'samichlaus')
    expect(special.length).toBe(3)
    expect(new Set(special.map((p) => p.game.id)).size).toBe(3)
    for (const p of special) expect(p.game.occasions).toContain('samichlaus')
  })

  it('zeigt Spiele eines Anlasses nie ausserhalb seiner Zeit', () => {
    for (let d = 0; d < 800; d++) {
      const date = new Date(2026, 0, 1 + d)
      const { game } = dailyPick(GAMES, date)
      if (!game.occasions?.length || !game.seasons?.length) continue
      expect(game.occasions, date.toDateString()).toContain(
        activeOccasion(date)?.occasion,
      )
    }
  })
})
