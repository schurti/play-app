import { GAMES } from '../../games'
import { hasPage, PICTURES } from './pages'
import { DRAW_PRESETS } from './presets'

describe('Vorlagen der Mal-Tafel', () => {
  it('gehören zu Spielen mit Mal-Tafel', () => {
    for (const id of Object.keys(DRAW_PRESETS)) {
      expect(GAMES.find((g) => g.id === id)?.tool, id).toBe('draw')
    }
  })

  it('verweisen nur auf vorhandene Vorlagen', () => {
    for (const p of Object.values(DRAW_PRESETS)) {
      if (p.page) expect(hasPage(p.page), p.page).toBe(true)
    }
    for (const p of PICTURES) expect(hasPage(p.id), p.id).toBe(true)
  })
})
