import { useCallback, useRef, useState } from 'react'
import { useTimers } from '../../hooks/useTimers'
import { tone } from '../../lib/audio'
import { pick } from '../../lib/random'
import { makeFresh } from '../../lib/session'
import {
  afterMiss,
  afterSolve,
  afterStruggle,
  DEFAULT_RULES,
  START,
  type Adapt,
  type AdaptRules,
} from './adaptive'
import { initialAge, loadAge, saveAge, type PlayAge } from './ages'

export const PRAISE = [
  '⭐ Super!',
  '🎉 Genau!',
  '👏 Toll gemacht!',
  '✨ Richtig!',
  '🌟 Bravo!',
  '🙌 Spitze!',
] as const

export const RETRY = 'Probier nochmal!'

/** Wie lange das Lob stehen bleibt, bevor die nächste Aufgabe kommt (ms). */
export const CELEBRATE_MS = 1200

export interface Feedback {
  kind: 'yay' | 'retry'
  text: string
  /** Zählt hoch, damit dieselbe Meldung erneut auffällt */
  id: number
}

export type Phase = 'play' | 'solved' | 'done'

interface State<T> {
  age: PlayAge
  adapt: Adapt
  /** Aktuelle Aufgabe in der Runde (0-basiert) */
  index: number
  task: T
  phase: Phase
  /** Wie oft für diese Aufgabe Hilfe kam (0 = keine) */
  help: number
  /** Fehler in dieser Aufgabe */
  taskMisses: number
  feedback: Feedback | null
  /** Eindeutig je Aufgabe: als React-`key` setzt es den Zustand der Spielfläche zurück */
  tick: number
}

export interface RoundOptions<T> {
  /** Spiel-ID: Unter ihr merkt sich die Session, welche Aufgaben schon dran waren */
  id: string
  ages: readonly PlayAge[]
  /** Aufgaben pro Runde */
  length: number
  make(age: PlayAge, step: number): T
  /**
   * Was zwei Aufgaben gleich macht (z. B. dasselbe Wort). Ohne Angabe: alle Daten.
   * Eine gleiche Aufgabe kommt in einer Session erst wieder, wenn es keine neue mehr gibt.
   */
  taskKey?(task: T): string
  rules?: AdaptRules
}

export interface SolveOptions {
  /** Ohne Angabe: fehlerfrei, wenn in dieser Aufgabe kein `miss()` kam */
  clean?: boolean
  /** Nur mit viel Mühe geschafft: eine Stufe leichter */
  struggled?: boolean
}

export interface Round<T> extends Omit<State<T>, 'adapt' | 'taskMisses'> {
  ages: readonly PlayAge[]
  length: number
  /** Stufe innerhalb des Alters (0–2) */
  step: number
  setAge(age: PlayAge): void
  solve(opts?: SolveOptions): void
  miss(text?: string): void
  showHelp(): void
  /** Neue Runde mit gleichem Alter; die erreichte Stufe bleibt. */
  again(): void
}

function filterAge(): number {
  try {
    return Number(new URLSearchParams(window.location.search).get('alter'))
  } catch {
    return 0
  }
}

/**
 * Ablauf einer Runde: Alter, sich anpassende Stufe, Aufgaben, Lob und Hilfe.
 * Die Spiele liefern nur `make(alter, stufe)` und melden `solve()` bzw. `miss()`.
 */
export function useRound<T>({
  id,
  ages,
  length,
  make,
  taskKey = JSON.stringify,
  rules = DEFAULT_RULES,
}: RoundOptions<T>): Round<T> {
  const timers = useTimers()
  const draw = useCallback(
    (age: PlayAge, step: number) =>
      makeFresh(`play:${id}`, () => make(age, step), taskKey),
    [id, make, taskKey],
  )
  const [state, setState] = useState<State<T>>(() => {
    const age = initialAge(ages, filterAge(), loadAge())
    return {
      age,
      adapt: START,
      index: 0,
      task: draw(age, START.step),
      phase: 'play',
      help: 0,
      taskMisses: 0,
      feedback: null,
      tick: 0,
    }
  })
  // Neuester Zustand für Ereignisse und Timer, ohne auf das Rendern zu warten
  const ref = useRef(state)
  const commit = useCallback((next: State<T>) => {
    ref.current = next
    setState(next)
  }, [])

  const fresh = useCallback(
    (s: State<T>, patch: Partial<State<T>>): State<T> => {
      const next = { ...s, ...patch }
      return {
        ...next,
        task: draw(next.age, next.adapt.step),
        phase: 'play',
        help: 0,
        taskMisses: 0,
        feedback: null,
        tick: s.tick + 1,
      }
    },
    [draw],
  )

  const setAge = useCallback(
    (age: PlayAge) => {
      timers.clearAll()
      saveAge(age)
      commit(fresh(ref.current, { age, adapt: START, index: 0 }))
    },
    [commit, fresh, timers],
  )

  const again = useCallback(() => {
    timers.clearAll()
    commit(fresh(ref.current, { index: 0 }))
  }, [commit, fresh, timers])

  const solve = useCallback(
    (opts: SolveOptions = {}) => {
      const s = ref.current
      if (s.phase !== 'play') return
      const clean = opts.clean ?? s.taskMisses === 0
      const adapt = opts.struggled
        ? afterStruggle(s.adapt)
        : afterSolve(s.adapt, clean, rules)
      tone(660, 0.1)
      tone(880, 0.12, 'triangle', 0.18, 0.1)
      tone(1175, 0.2, 'triangle', 0.18, 0.2)
      commit({
        ...s,
        adapt,
        phase: 'solved',
        feedback: {
          kind: 'yay',
          text: pick(PRAISE),
          id: (s.feedback?.id ?? 0) + 1,
        },
      })
      timers.later(() => {
        const cur = ref.current
        if (cur.phase !== 'solved') return
        const index = cur.index + 1
        if (index >= length)
          commit({ ...cur, index, phase: 'done', feedback: null })
        else commit(fresh(cur, { index }))
      }, CELEBRATE_MS)
    },
    [commit, fresh, length, rules, timers],
  )

  const miss = useCallback(
    (text: string = RETRY) => {
      const s = ref.current
      if (s.phase !== 'play') return
      const { adapt, help } = afterMiss(s.adapt, rules)
      tone(392, 0.16, 'sine', 0.08)
      commit({
        ...s,
        adapt,
        help: help ? s.help + 1 : s.help,
        taskMisses: s.taskMisses + 1,
        feedback: { kind: 'retry', text, id: (s.feedback?.id ?? 0) + 1 },
      })
    },
    [commit, rules],
  )

  const showHelp = useCallback(() => {
    const s = ref.current
    if (s.phase === 'play') commit({ ...s, help: s.help + 1 })
  }, [commit])

  return {
    age: state.age,
    index: state.index,
    task: state.task,
    phase: state.phase,
    help: state.help,
    feedback: state.feedback,
    tick: state.tick,
    step: state.adapt.step,
    ages,
    length,
    setAge,
    solve,
    miss,
    showHelp,
    again,
  }
}
