import { FACT_ANIMALS } from './facts'

describe('Tier-Detektiv-Fakten', () => {
  it('hat eine breite Auswahl auf beiden Stufen', () => {
    const count = (level: string) =>
      FACT_ANIMALS.filter((a) => a.level === level).length
    expect(count('leicht')).toBeGreaterThanOrEqual(60)
    expect(count('schwer')).toBeGreaterThanOrEqual(50)
  })

  it('hat jedes Tier nur einmal', () => {
    const names = FACT_ANIMALS.map((a) => a.name.toLowerCase())
    expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([])
  })

  it('hat je fünf verschiedene, sauber geschriebene Hinweise', () => {
    for (const a of FACT_ANIMALS) {
      expect(a.facts, a.name).toHaveLength(5)
      expect(new Set(a.facts).size, a.name).toBe(5)
      for (const f of a.facts) {
        expect(f.trim(), a.name).toBe(f)
        expect(f, a.name).toMatch(/[.!?»]$/)
        expect(f, a.name).not.toMatch(/ß| {2}/)
      }
    }
  })

  it('verrät das Tier nicht im Hinweis', () => {
    for (const a of FACT_ANIMALS) {
      const name = new RegExp(`(?<!\\p{L})${a.name}`, 'iu')
      for (const f of a.facts) expect(f, a.name).not.toMatch(name)
    }
  })

  it('Emoji nur, wenn vorhanden, und dann ein echtes', () => {
    for (const a of FACT_ANIMALS) {
      if ('emoji' in a)
        expect(a.emoji, a.name).toMatch(/\p{Extended_Pictographic}/u)
    }
  })
})
