/**
 * Schwierigkeit innerhalb einer Altersstufe: drei Stufen (0–2), die sich
 * nach den Antworten von selbst anpassen. Reine Funktionen, gut testbar.
 */

export const STEPS = 3

export interface Adapt {
  /** Aktuelle Stufe, 0 = leichteste */
  step: number
  /** Aufgaben in Folge, die ohne Fehler gelöst wurden */
  streak: number
  /** Fehler seit der letzten fehlerfreien Aufgabe */
  misses: number
}

export interface AdaptRules {
  /** So viele fehlerfreie Aufgaben in Folge, dann eine Stufe höher */
  up: number
  /** So viele Fehler ohne fehlerfreie Aufgabe dazwischen, dann eine Stufe tiefer */
  down: number
}

export const DEFAULT_RULES: AdaptRules = { up: 3, down: 2 }

export const START: Adapt = { step: 0, streak: 0, misses: 0 }

const clampStep = (n: number) => Math.max(0, Math.min(STEPS - 1, n))

/** Aufgabe gelöst: fehlerfrei zählt für den Aufstieg, sonst beginnt die Serie neu. */
export function afterSolve(
  s: Adapt,
  clean: boolean,
  rules: AdaptRules = DEFAULT_RULES,
): Adapt {
  if (!clean) return { ...s, streak: 0 }
  const streak = s.streak + 1
  if (streak >= rules.up)
    return { step: clampStep(s.step + 1), streak: 0, misses: 0 }
  return { ...s, streak, misses: 0 }
}

/** Fehler: nach `rules.down` Fehlern eine Stufe tiefer und eine Hilfe anbieten. */
export function afterMiss(
  s: Adapt,
  rules: AdaptRules = DEFAULT_RULES,
): { adapt: Adapt; help: boolean } {
  const misses = s.misses + 1
  if (misses >= rules.down) {
    return {
      adapt: { step: clampStep(s.step - 1), streak: 0, misses: 0 },
      help: true,
    }
  }
  return { adapt: { ...s, streak: 0, misses }, help: false }
}

/** Aufgabe nur mit viel Mühe geschafft (z. B. sehr viele Fehlversuche beim Memory). */
export function afterStruggle(s: Adapt): Adapt {
  return { step: clampStep(s.step - 1), streak: 0, misses: 0 }
}
