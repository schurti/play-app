import { EMOJI_IMAGES } from '../../lib/emojiImages'
import { seeded } from '../../test/seeded'
import {
  isSolved,
  neighbours,
  PICTURES,
  puzzleTask,
  scrambled,
  slide,
} from '../puzzle/tasks'
import { SHADOW_GROUPS, shadowTask } from '../shadow/tasks'
import { SCENES, spotTask } from '../spot/tasks'
import { STEPS } from './adaptive'
import { PLAY_AGES, type PlayAge } from './ages'

const each = (fn: (age: PlayAge, step: number, rng: () => number) => void) => {
  for (const age of PLAY_AGES)
    for (let step = 0; step < STEPS; step++)
      for (let seed = 1; seed <= 40; seed++)
        fn(age, step, seeded(seed * 4243 + age * 19 + step))
}

const hasImage = (e: string) => EMOJI_IMAGES[e.replace(/️/g, '')]

describe('Schatten-Finder', () => {
  it('hat für alle Dinge ein Bild, jedes nur in einer Gruppe', () => {
    const all = SHADOW_GROUPS.flat()
    expect(new Set(all).size).toBe(all.length)
    for (const e of all) expect(hasImage(e), e).toBeDefined()
  })

  it('bietet genau einen passenden Schatten, ab 5 Jahren ähnliche, ab 6 gedreht', () => {
    each((age, step, rng) => {
      const task = shadowTask(age, step, rng)
      expect(task.options.filter((o) => o === task.target)).toHaveLength(1)
      expect(new Set(task.options).size).toBe(task.options.length)
      expect(task.turns).toHaveLength(task.options.length)
      const home = SHADOW_GROUPS.find((g) => g.includes(task.target))!
      const similar = task.options.filter(
        (o) => o !== task.target && home.includes(o),
      )
      if (age === 3) {
        expect(similar).toHaveLength(0)
        expect(task.options.length).toBeLessThanOrEqual(3)
      }
      if (age >= 5) expect(similar.length).toBeGreaterThanOrEqual(2)
      if (age === 6) expect(task.turns.every((t) => t !== 0)).toBe(true)
      else expect(task.turns.every((t) => t === 0)).toBe(true)
    })
  })
})

describe('Unterschiede finden', () => {
  it('hat für alle Dinge ein Bild', () => {
    for (const s of SCENES)
      for (const e of s.items) expect(hasImage(e), e).toBeDefined()
  })

  it('unterscheidet sich genau an den genannten Feldern', () => {
    each((age, step, rng) => {
      const task = spotTask(age, step, rng)
      const cells = task.cols * task.rows
      expect(task.top).toHaveLength(cells)
      expect(task.bottom).toHaveLength(cells)
      const differs = task.top
        .map((c, i) =>
          JSON.stringify(c) !== JSON.stringify(task.bottom[i]) ? i : -1,
        )
        .filter((i) => i >= 0)
      expect(differs).toEqual(task.diffs)
      const expected = { 3: 1, 4: 2, 5: 3, 6: step === 0 ? 4 : 5 }[age]
      expect(task.diffs).toHaveLength(expected)
    })
  })
})

describe('Bilder-Puzzle', () => {
  it('hat für alle Bilder eine Illustration', () => {
    for (const e of PICTURES) expect(hasImage(e), e).toBeDefined()
  })

  it('legt alle Teile gemischt in die Ablage', () => {
    each((age, step, rng) => {
      const task = puzzleTask(age, step, rng)
      if (task.kind !== 'jigsaw') {
        expect([age, step]).toEqual([6, 2])
        return
      }
      const n = task.cols * task.rows
      expect([...task.tray].sort((a, b) => a - b)).toEqual(
        Array.from({ length: n }, (_, i) => i),
      )
      expect(task.tray.every((t, i) => t === i)).toBe(false)
      if (age === 3) expect(n).toBeLessThanOrEqual(4)
      if (age === 5) expect(n).toBeLessThanOrEqual(9)
    })
  })

  it('schiebt nur Teile neben der Lücke', () => {
    const solved = [0, 1, 2, 3, 4, 5, 6, 7, 8]
    expect(neighbours(4, 3).sort()).toEqual([1, 3, 5, 7])
    expect(neighbours(0, 3).sort()).toEqual([1, 3])
    expect(slide(solved, 7)).toEqual([0, 1, 2, 3, 4, 5, 6, 8, 7])
    expect(slide(solved, 0)).toEqual(solved)
  })

  it('mischt das Schiebe-Puzzle lösbar und nie fertig', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const tiles = scrambled(3, 14, seeded(seed))
      expect(isSolved(tiles)).toBe(false)
      expect([...tiles].sort((a, b) => a - b)).toEqual([
        0, 1, 2, 3, 4, 5, 6, 7, 8,
      ])
      // Lösbar: Anzahl Fehlstände plus Zeile der Lücke ist gerade (3 × 3: Fehlstände gerade)
      const order = tiles.filter((t) => t !== 8)
      let inversions = 0
      for (let i = 0; i < order.length; i++)
        for (let j = i + 1; j < order.length; j++)
          if (order[i] > order[j]) inversions++
      expect(inversions % 2).toBe(0)
    }
  })
})
