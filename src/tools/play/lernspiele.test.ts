import { EMOJI_IMAGES } from '../../lib/emojiImages'
import { seeded } from '../../test/seeded'
import { itemKey, patternTask, type Item } from '../pattern/tasks'
import { ANIMALS, BY_INITIAL, soundTask } from '../sound/tasks'
import { syllableTask } from '../syllable/tasks'
import { hasClearStart, initial, isBuildable, WORDS } from '../words/words'
import { STEPS } from './adaptive'
import { PLAY_AGES, type PlayAge } from './ages'

const each = (fn: (age: PlayAge, step: number, rng: () => number) => void) => {
  for (const age of PLAY_AGES)
    for (let step = 0; step < STEPS; step++)
      for (let seed = 1; seed <= 40; seed++)
        fn(age, step, seeded(seed * 6151 + age * 17 + step))
}

describe('Bildwörter', () => {
  it('haben eindeutige Bilder und eine Illustration', () => {
    const emojis = [
      ...WORDS.map((w) => w.emoji),
      ...ANIMALS.map((a) => a.emoji),
    ]
    expect(new Set(WORDS.map((w) => w.emoji)).size).toBe(WORDS.length)
    for (const e of emojis) {
      expect(EMOJI_IMAGES[e.replace(/️/g, '')], e).toBeDefined()
    }
  })

  it('setzen die Silben wieder zum Wort zusammen', () => {
    const banane = WORDS.find((w) => w.emoji === '🍌')!
    expect(banane).toEqual({
      emoji: '🍌',
      word: 'Banane',
      syllables: ['Ba', 'na', 'ne'],
    })
    for (const w of WORDS)
      expect(w.syllables.every((s) => s.length > 0)).toBe(true)
  })

  it('erkennen unklare Anfangslaute und schwer zu legende Wörter', () => {
    expect(hasClearStart('Maus')).toBe(true)
    expect(hasClearStart('Igel')).toBe(true)
    for (const w of ['Auto', 'Eis', 'Eule', 'Schaf', 'Stift', 'Pferd'])
      expect(hasClearStart(w), w).toBe(false)
    expect(isBuildable('Maus')).toBe(true)
    expect(isBuildable('Fisch')).toBe(false)
    expect(isBuildable('Socke')).toBe(false)
    expect(initial('apfel')).toBe('A')
  })

  it('haben je Silbenzahl 1 bis 4 genug Wörter', () => {
    for (let n = 1; n <= 4; n++) {
      expect(
        WORDS.filter((w) => w.syllables.length === n).length,
        `${n}`,
      ).toBeGreaterThanOrEqual(5)
    }
  })
})

describe('Laut-Lok', () => {
  it('passt die Aufgabenart dem Alter an und hat genau eine richtige Antwort', () => {
    each((age, step, rng) => {
      const task = soundTask(age, step, rng)
      const kind = { 3: 'animal', 4: 'like', 5: 'letter', 6: 'build' }[age]
      expect(task.kind).toBe(kind)
      if (task.kind === 'animal') {
        expect(task.options).toHaveLength([2, 3, 4][step])
        expect(task.options).toContain(task.animal)
      }
      if (task.kind === 'like') {
        expect(task.options).toHaveLength([2, 3, 4][step])
        expect(task.answer).not.toBe(task.ref)
        const start = initial(task.ref.word)
        expect(task.options.filter((o) => initial(o.word) === start)).toEqual([
          task.answer,
        ])
        for (const o of task.options)
          expect(hasClearStart(o.word), o.word).toBe(true)
      }
      if (task.kind === 'letter') {
        expect(task.options).toHaveLength([3, 4, 4][step])
        expect(
          task.options.filter((o) => initial(o.word) === task.letter),
        ).toEqual([task.answer])
      }
      if (task.kind === 'build') {
        const word = task.target.word.toUpperCase()
        expect(word).toHaveLength([3, 4, 5][step])
        expect(task.tiles).toHaveLength(word.length + [0, 1, 2][step])
        expect(isBuildable(word)).toBe(true)
        // Alle Buchstaben des Worts liegen bereit
        const rest = [...task.tiles]
        for (const ch of word) {
          expect(rest, word).toContain(ch)
          rest.splice(rest.indexOf(ch), 1)
        }
        expect(task.tiles.slice(0, word.length).join('')).not.toBe(word)
      }
    })
  })

  it('stellt auf der schwersten Stufe ähnlich klingende Buchstaben daneben', () => {
    let tricky = 0
    for (let seed = 1; seed <= 60; seed++) {
      const task = soundTask(5, 2, seeded(seed))
      if (task.kind !== 'letter') continue
      const letters = task.options.map((o) => initial(o.word))
      if (
        (task.letter === 'M' && letters.includes('N')) ||
        (task.letter === 'B' && letters.includes('P'))
      )
        tricky++
    }
    expect(tricky).toBeGreaterThan(0)
  })

  it('hat für jeden Anfangsbuchstaben mindestens ein Bild', () => {
    for (const [letter, words] of BY_INITIAL) {
      expect(words.length, letter).toBeGreaterThan(0)
      expect(words.every((w) => initial(w.word) === letter)).toBe(true)
    }
  })
})

describe('Silben-Trommel', () => {
  it('wählt Silbenzahlen passend zum Alter', () => {
    each((age, step, rng) => {
      const task = syllableTask(age, step, rng)
      if (age < 6 || step === 0) {
        expect(task.kind).toBe('drum')
        if (task.kind !== 'drum') return
        const n = task.word.syllables.length
        const [lo, hi] = {
          3: [
            [1, 2],
            [1, 3],
            [2, 3],
          ],
          4: [
            [1, 2],
            [1, 3],
            [2, 3],
          ],
          5: [
            [1, 3],
            [2, 3],
            [2, 4],
          ],
          6: [[2, 4]],
        }[age][step]
        expect(n).toBeGreaterThanOrEqual(lo)
        expect(n).toBeLessThanOrEqual(hi)
        return
      }
      expect(task.kind).toBe(step === 1 ? 'most' : 'count')
      if (task.kind === 'drum') return
      const counts = task.options.map((w) => w.syllables.length)
      expect(new Set(counts).size).toBe(counts.length)
      expect(task.options).toContain(task.answer)
      if (task.kind === 'most')
        expect(task.answer.syllables.length).toBe(Math.max(...counts))
      if (task.kind === 'count')
        expect(task.answer.syllables.length).toBe(task.n)
    })
  })
})

describe('Muster-Kette', () => {
  const at = (seq: (Item | null)[]) => seq.findIndex((it) => it === null)

  it('hat genau eine Lücke und eine Antwort, die zur Regel passt', () => {
    each((age, step, rng) => {
      const task = patternTask(age, step, rng)
      const gap = at(task.seq)
      expect(task.seq.filter((it) => it === null)).toHaveLength(1)
      const keys = task.options.map(itemKey)
      expect(new Set(keys).size).toBe(keys.length)
      expect(keys).toContain(itemKey(task.answer))
      if (task.unit) {
        // Wiederholt sich mit der Länge `unit`: die Lücke gleicht dem Glied eine Länge davor oder danach
        const twin = task.seq[gap - task.unit] ?? task.seq[gap + task.unit]
        expect(itemKey(twin!)).toBe(itemKey(task.answer))
        for (let i = task.unit; i < task.seq.length; i++) {
          const a = task.seq[i]
          const b = task.seq[i - task.unit]
          if (a && b) expect(itemKey(a)).toBe(itemKey(b))
        }
      }
      if (age === 3) expect(task.options).toHaveLength([2, 3, 3][step])
      if (age === 5 && step === 2) expect(gap).toBeLessThan(task.seq.length - 1)
      if (age < 5 || (age === 5 && step < 2))
        expect(gap).toBe(task.seq.length - 1)
      if (age === 6) {
        expect(task.answer.kind).toBe('num')
        const nums = task.seq
          .slice(0, -1)
          .map((it) => (it as Extract<Item, { kind: 'num' }>).n)
        expect(nums.every((n) => n >= 0)).toBe(true)
        expect(task.steps).toHaveLength(nums.length - 1)
      }
    })
  })

  it('setzt Zahlenreihen richtig fort', () => {
    for (let seed = 1; seed <= 60; seed++) {
      for (let step = 0; step < STEPS; step++) {
        const task = patternTask(6, step, seeded(seed))
        const nums = task.seq
          .slice(0, -1)
          .map((it) => (it as Extract<Item, { kind: 'num' }>).n)
        const d = task.steps!
        const answer = (task.answer as Extract<Item, { kind: 'num' }>).n
        if (step < 2) {
          expect(new Set(d).size).toBe(1)
          expect(answer).toBe(nums.at(-1)! + d[0])
        } else {
          const growing = d.every((x, i) => i === 0 || x === d[i - 1] + 1)
          const next = growing ? d.at(-1)! + 1 : d.at(-2)!
          expect(answer).toBe(nums.at(-1)! + next)
        }
      }
    }
  })
})
