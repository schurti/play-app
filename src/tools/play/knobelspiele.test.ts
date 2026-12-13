import { EMOJI_IMAGES } from '../../lib/emojiImages'
import { seeded } from '../../test/seeded'
import {
  ANIMALS,
  clueText,
  countSolutions,
  holds,
  houseTask,
} from '../houses/tasks'
import { THEMES, kimTask } from '../kim/tasks'
import { exits, mazeTask, route, solution } from '../maze/tasks'
import {
  FIGURES,
  figureTask,
  sameButTurned,
  sameShape,
  turn,
} from '../figure/tasks'
import { occupancy, parkTask, solve } from '../parking/tasks'
import {
  E,
  flows,
  minTaps,
  N,
  pathMasks,
  pipeTask,
  rotate,
  S,
  tapsTo,
  W,
} from '../pipes/tasks'
import { STEPS } from './adaptive'
import { PLAY_AGES, type PlayAge } from './ages'

const hasImage = (e: string) => e.replace(/️/g, '') in EMOJI_IMAGES

/** Alle Alter und Stufen, je mit einigen Seeds */
function each(
  seeds: number,
  fn: (age: PlayAge, step: number, seed: number) => void,
) {
  for (const age of PLAY_AGES)
    for (let step = 0; step < STEPS; step++)
      for (let s = 1; s <= seeds; s++) fn(age, step, s * 97 + age * 11 + step)
}

describe('Maus-Labyrinth', () => {
  it('ist immer lösbar, ohne Kreise und mit allen Feldern erreichbar', () => {
    each(15, (age, step, seed) => {
      const t = mazeTask(age, step, seeded(seed))
      const open = t.open.map((o, i) => (o ? i : -1)).filter((i) => i >= 0)
      expect(t.start).not.toBe(t.goal)
      // Baum: ein Durchgang weniger als Felder, alles verbunden
      expect(t.links).toHaveLength(open.length - 1)
      for (const cell of open) expect(route(t, t.start, cell)).not.toBeNull()
      expect(solution(t).at(-1)).toBe(t.goal)
    })
  })

  it('2–3 J.: ein Weg ohne Abzweigungen, 6+ J.: Schlüssel in einer Sackgasse', () => {
    each(15, (age, step, seed) => {
      const t = mazeTask(age, step, seeded(seed))
      if (age === 3) {
        for (const cell of t.open.keys())
          if (t.open[cell]) expect(exits(t, cell).length).toBeLessThanOrEqual(2)
        expect(t.open.filter(Boolean).length).toBeGreaterThanOrEqual(
          Math.ceil(t.open.length * 0.6),
        )
      } else expect(t.open.every(Boolean)).toBe(true)
      if (age === 6) {
        expect(t.key).not.toBeNull()
        expect(exits(t, t.key!)).toHaveLength(1)
        // Zum Schlüssel kommt man, ohne durch die Tür zu müssen
        expect(route(t, t.start, t.key!)).not.toContain(t.goal)
      } else expect(t.key).toBeNull()
    })
  })
})

describe('Was ist weg?', () => {
  it('hat für alle Dinge Bilder und keine doppelten', () => {
    for (const theme of THEMES) {
      expect(new Set(theme.items).size).toBe(theme.items.length)
      for (const e of theme.items) expect(hasImage(e), e).toBe(true)
    }
  })

  it('weg ist nur, was dalag; zur Wahl stehen sonst nur Dinge, die nie dalagen', () => {
    each(20, (age, step, seed) => {
      const t = kimTask(age, step, seeded(seed))
      expect(new Set(t.before).size).toBe(t.before.length)
      if (t.mode === 'swap') {
        const [a, b] = t.swapped
        expect(t.after[a]).toBe(t.before[b])
        expect(t.after[b]).toBe(t.before[a])
        t.after.forEach((x, i) => {
          if (i !== a && i !== b) expect(x).toBe(t.before[i])
        })
        return
      }
      for (const m of t.missing) {
        expect(t.before).toContain(m)
        expect(t.after).not.toContain(m)
        expect(t.options).toContain(m)
      }
      for (const o of t.options)
        if (!t.missing.includes(o)) expect(t.before).not.toContain(o)
      expect(new Set(t.options).size).toBe(t.options.length)
      // Mit Lücke bleibt alles am Platz
      if (t.after.includes(null))
        t.before.forEach((x, i) =>
          expect(t.after[i]).toBe(t.missing.includes(x) ? null : x),
        )
    })
  })

  it('wird mit dem Alter schwieriger', () => {
    expect(kimTask(3, 0, seeded(1)).before).toHaveLength(3)
    expect(kimTask(3, 0, seeded(1)).after).toContain(null)
    expect(kimTask(5, 1, seeded(1)).mode).toBe('swap')
    expect(kimTask(6, 2, seeded(1)).missing).toHaveLength(2)
    expect(kimTask(6, 2, seeded(1)).after).not.toContain(null)
  })
})

describe('Wasser-Leitung', () => {
  it('dreht Öffnungen im Uhrzeigersinn', () => {
    expect(rotate(N, 1)).toBe(E)
    expect(rotate(N | E, 1)).toBe(E | S)
    expect(rotate(W, 1)).toBe(N)
    expect(rotate(N | S, 2)).toBe(N | S)
    expect(rotate(N | E, 5)).toBe(E | S)
  })

  it('fliesst am Anfang nicht, aber nach dem Drehen der Wegstücke', () => {
    each(15, (age, step, seed) => {
      const t = pipeTask(age, step, seeded(seed))
      expect(flows(t, t.tiles)).toBe(false)
      expect(t.path[0]).toBe(t.inRow * t.cols)
      expect(t.path.at(-1)).toBe(t.outRow * t.cols + t.cols - 1)
      expect(minTaps(t)).toBeGreaterThan(0)
      const masks = pathMasks(t.path, t.cols)
      const tiles = t.tiles.map((x) => x && { ...x })
      t.path.forEach((cell, i) => {
        tiles[cell]!.turns += tapsTo(tiles[cell]!, masks[i])
      })
      expect(flows(t, tiles)).toBe(true)
      // Bis 4 Jahre gibt es nur die Stücke des Wegs
      const extra = t.tiles.filter((x, i) => x && !t.path.includes(i)).length
      if (age <= 4 && step < 2) expect(extra).toBe(0)
      if (age >= 5) expect(t.tiles.every(Boolean)).toBe(true)
    })
  })

  it('beginnt bei den Kleinsten mit einer Reihe gerader Rohre', () => {
    const t = pipeTask(3, 0, seeded(5))
    expect(t.rows).toBe(1)
    expect(t.tiles.every((x) => x?.kind === 'straight')).toBe(true)
  })
})

describe('Formen-Legen', () => {
  it('Figuren liegen im Rahmen, und jede Teilezahl der Stufen kommt vor', () => {
    for (const f of FIGURES)
      for (const p of f.pieces) {
        expect(p.x + p.w, f.name).toBeLessThanOrEqual(f.w)
        expect(p.y + p.h, f.name).toBeLessThanOrEqual(f.h)
      }
    const counts = new Set(FIGURES.map((f) => f.pieces.length))
    for (const n of [2, 3, 4, 5, 6, 7]) expect(counts).toContain(n)
  })

  it('vier Vierteldrehungen ergeben wieder dieselbe Form', () => {
    for (const p of FIGURES.flatMap((f) => f.pieces)) {
      expect(sameShape(turn(p, 4), p)).toBe(true)
      if (p.kind === 'tri') {
        expect(sameShape(turn(p, 1), p)).toBe(false)
        expect(sameButTurned(turn(p, 1), p)).toBe(true)
      }
    }
  })

  it('jedes Teil der Ablage passt zurückgedreht an seinen Platz', () => {
    each(10, (age, step, seed) => {
      const t = figureTask(age, step, seeded(seed))
      expect(t.tray.map((x) => x.piece).sort()).toEqual(
        t.figure.pieces.map((_, i) => i),
      )
      expect(t.lines).toBe(age < 6)
      expect(t.tray.some((x) => x.turns > 0)).toBe(age === 6)
      for (const { piece, turns } of t.tray) {
        const lying = turn(t.figure.pieces[piece], turns)
        // Gedrehte Teile sehen anders aus als ihr Platz
        if (turns) expect(sameShape(lying, t.figure.pieces[piece])).toBe(false)
        expect(sameShape(turn(lying, 4 - turns), t.figure.pieces[piece])).toBe(
          true,
        )
      }
    })
  })
})

describe('Ausparken', () => {
  it('ist lösbar, ohne Überlappung, und braucht je Alter mehr Züge', () => {
    const avg: Record<number, number> = {}
    for (const age of PLAY_AGES)
      for (let step = 0; step < STEPS; step++)
        for (let s = 1; s <= (age === 6 ? 3 : 8); s++) {
          const t = parkTask(age, step, seeded(s * 13 + step))
          const grid = occupancy(t.cars, t.start, t.size)
          const lens = t.cars.reduce((sum, c) => sum + c.len, 0)
          expect(grid.filter((x) => x >= 0)).toHaveLength(lens)
          expect(t.cars[0]).toMatchObject({ dir: 'h', lane: t.exitRow })
          // Kein anderes waagrechtes Auto in der Ausfahrt-Reihe
          t.cars.slice(1).forEach((c) => {
            if (c.dir === 'h') expect(c.lane).not.toBe(t.exitRow)
          })
          const way = solve(t.cars, t.start, t.size)
          expect(way).toHaveLength(t.least)
          expect(t.least).toBeGreaterThanOrEqual(2)
          avg[age] = (avg[age] ?? 0) + t.least
        }
    expect(avg[6] / 9).toBeGreaterThan(avg[5] / 24)
    expect(avg[5] / 24).toBeGreaterThan(avg[3] / 24)
  })
})

describe('Wer wohnt wo?', () => {
  it('hat für alle Tiere Bilder', () => {
    for (const a of ANIMALS) expect(hasImage(a.emoji), a.emoji).toBe(true)
  })

  it('hat immer genau eine Lösung, die alle Hinweise erfüllt', () => {
    each(15, (age, step, seed) => {
      const t = houseTask(age, step, seeded(seed))
      const n = t.animals.length
      expect(countSolutions(t.clues, n)).toBe(1)
      for (const c of t.clues) expect(holds(c, t.solution, n)).toBe(true)
      expect(t.clues.length).toBeLessThanOrEqual(n === 2 ? 1 : n)
      expect(n).toBe(age <= 4 && step < 2 ? 2 : age === 6 && step > 0 ? 4 : 3)
    })
  })

  it('formuliert die Hinweise richtig', () => {
    const t = houseTask(5, 2, seeded(3))
    const task = {
      ...t,
      animals: [ANIMALS[2], ANIMALS[0]],
    }
    expect(clueText(task, { type: 'nextTo', a: 0, b: 1 })).toBe(
      'Die Katze wohnt neben dem Hasen.',
    )
    expect(clueText(task, { type: 'notIn', a: 1, house: 0 })).toBe(
      `Der Hase wohnt nicht im ${t.houses[0].adj} Haus.`,
    )
    expect(clueText(task, { type: 'end', a: 0, side: 1 })).toBe(
      'Die Katze wohnt ganz rechts.',
    )
    expect(clueText(task, { type: 'leftOf', a: 1, b: 0 })).toBe(
      'Der Hase wohnt weiter links als die Katze.',
    )
  })
})
