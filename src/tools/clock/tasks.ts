import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

export type DayTime = 'morning' | 'noon' | 'night'

export const DAY_TIMES: Record<DayTime, { emoji: string; label: string }> = {
  morning: { emoji: '🌅', label: 'Morgen' },
  noon: { emoji: '☀️', label: 'Mittag' },
  night: { emoji: '🌙', label: 'Nacht' },
}

export interface Moment {
  emoji: string
  /** Kurz, zum Vorlesen und als Beschriftung */
  name: string
  time: DayTime
}

const m = (emoji: string, name: string, time: DayTime): Moment => ({
  emoji,
  name,
  time,
})

/** Nur, was eindeutig zu einer Tageszeit gehört */
export const MOMENTS: readonly Moment[] = [
  m('⏰', 'Der Wecker klingelt', 'morning'),
  m('🥣', 'Frühstücken', 'morning'),
  m('🐓', 'Der Hahn kräht', 'morning'),
  m('🥐', 'Gipfeli zum Frühstück', 'morning'),
  m('🍝', 'Mittagessen', 'noon'),
  m('🧺', 'Picknick über Mittag', 'noon'),
  m('😎', 'Die Sonne steht hoch oben', 'noon'),
  m('😴', 'Tief schlafen', 'night'),
  m('🦉', 'Die Eule ist wach', 'night'),
  m('⭐', 'Die Sterne leuchten', 'night'),
  m('🛏️', 'Im Bett liegen', 'night'),
]

/** Ein Tag in fester Reihenfolge; Teilfolgen davon sind immer eindeutig. */
export const DAY: readonly { emoji: string; name: string }[] = [
  { emoji: '⏰', name: 'Aufwachen' },
  { emoji: '🥣', name: 'Frühstück' },
  { emoji: '🎒', name: 'In den Kindergarten' },
  { emoji: '🍝', name: 'Mittagessen' },
  { emoji: '🛝', name: 'Spielplatz' },
  { emoji: '🍲', name: 'Abendessen' },
  { emoji: '📖', name: 'Gute-Nacht-Geschichte' },
  { emoji: '😴', name: 'Schlafen' },
]

/** Uhrzeit auf dem Zifferblatt: Stunde 1–12, Minuten 0/15/30/45 */
export interface Time {
  h: number
  m: number
}

export type ClockTask =
  /** Wann ist das: am Morgen, am Mittag oder in der Nacht? */
  | { kind: 'when'; moment: Moment; options: DayTime[] }
  /**
   * Bilder des Tages (Indizes in `DAY`, aufsteigend) in die richtige
   * Reihenfolge tippen; `shown` ist die gemischte Auslage.
   */
  | { kind: 'order'; cards: number[]; shown: number[] }
  /** Uhr lesen */
  | { kind: 'read'; time: Time; options: Time[] }
  /** Zeiger auf die Uhrzeit stellen (`stepMin`: so weit springt ein Tipp) */
  | { kind: 'set'; time: Time; start: Time; stepMin: 15 | 60 }

const pickOf = <T>(arr: readonly T[], rng: Rng): T =>
  arr[Math.floor(rng() * arr.length)]

const int = (lo: number, hi: number, rng: Rng) =>
  lo + Math.floor(rng() * (hi - lo + 1))

/** Stunde im Bereich 1–12 */
export const wrap = (h: number) => ((((h - 1) % 12) + 12) % 12) + 1

/** Minuten seit 12 Uhr (0–719) */
export const minutes = (t: Time) => (t.h % 12) * 60 + t.m

export function fromMinutes(total: number): Time {
  const x = ((total % 720) + 720) % 720
  return { h: wrap(Math.floor(x / 60)), m: x % 60 }
}

export const sameTime = (a: Time, b: Time) => minutes(a) === minutes(b)

/** So sagt man es: „3 Uhr“, „halb 4“, „Viertel nach 3“, „Viertel vor 4“ */
export function timeLabel({ h, m }: Time): string {
  switch (m) {
    case 0:
      return `${h} Uhr`
    case 15:
      return `Viertel nach ${h}`
    case 30:
      return `halb ${wrap(h + 1)}`
    default:
      return `Viertel vor ${wrap(h + 1)}`
  }
}

function whenTask(times: DayTime[], rng: Rng): ClockTask {
  const moment = pickOf(
    MOMENTS.filter((x) => times.includes(x.time)),
    rng,
  )
  return { kind: 'when', moment, options: times }
}

function orderTask(n: number, rng: Rng): ClockTask {
  const cards = shuffle(
    DAY.map((_, i) => i),
    rng,
  )
    .slice(0, n)
    .sort((a, b) => a - b)
  let shown = shuffle(cards, rng)
  // Nie schon fertig sortiert auslegen
  if (shown.every((c, i) => c === cards[i]))
    shown = [...shown.slice(1), shown[0]]
  return { kind: 'order', cards, shown }
}

/**
 * Falsche Antworten, die man leicht verwechselt: eine Stunde daneben,
 * „halb 4“ statt „halb 3“, oder die Zeiger vertauscht.
 */
export function timeOptions(
  time: Time,
  n: number,
  mins: readonly number[],
  rng: Rng,
): Time[] {
  const near: Time[] = []
  for (const dh of [-1, 1, 0, 2, -2])
    for (const mm of mins) near.push({ h: wrap(time.h + dh), m: mm })
  // Zeiger vertauscht: der grosse Zeiger als Stunde gelesen
  if (time.m === 0 && time.h !== 12) near.push({ h: 12, m: 0 })
  const others = shuffle(
    near.filter(
      (o, i) =>
        !sameTime(o, time) && near.findIndex((x) => sameTime(x, o)) === i,
    ),
    rng,
  )
  // Bevorzugt dieselbe Minutenzahl eine Stunde daneben: die häufigste Verwechslung
  const close = others.filter(
    (o) => o.m === time.m && Math.abs(minutes(o) - minutes(time)) <= 60,
  )
  const rest = others.filter((o) => !close.includes(o))
  return shuffle([time, ...[...close, ...rest].slice(0, n - 1)], rng)
}

function readTask(mins: readonly number[], n: number, rng: Rng): ClockTask {
  const time = { h: int(1, 12, rng), m: pickOf(mins, rng) }
  return { kind: 'read', time, options: timeOptions(time, n, mins, rng) }
}

function setTask(
  mins: readonly number[],
  stepMin: 15 | 60,
  rng: Rng,
): ClockTask {
  const time = { h: int(1, 12, rng), m: pickOf(mins, rng) }
  let start: Time = { h: 12, m: 0 }
  if (sameTime(start, time)) start = { h: 6, m: 0 }
  return { kind: 'set', time, start, stepMin }
}

/**
 * 2–3 J.: Morgen, Mittag oder Nacht? 4 J.: Tagesablauf ordnen.
 * 5 J.: volle Stunden lesen und stellen. 6+ J.: halbe und Viertelstunden.
 */
export function clockTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): ClockTask {
  switch (age) {
    case 3:
      return [
        () => whenTask(['morning', 'night'], rng),
        () => whenTask(['morning', 'noon', 'night'], rng),
        () => whenTask(['morning', 'noon', 'night'], rng),
      ][step]()
    case 4:
      return [
        () => orderTask(3, rng),
        () => orderTask(4, rng),
        () => orderTask(5, rng),
      ][step]()
    case 5:
      return [
        () => readTask([0], 2, rng),
        () => readTask([0], 3, rng),
        () => setTask([0], 60, rng),
      ][step]()
    case 6:
      return [
        () => readTask([0, 30], 3, rng),
        () => readTask([0, 15, 30, 45], 4, rng),
        () =>
          rng() < 0.5
            ? setTask([15, 30, 45], 15, rng)
            : readTask([15, 30, 45], 4, rng),
      ][step]()
  }
}

export function clockQuestion(task: ClockTask): string {
  switch (task.kind) {
    case 'when':
      return 'Wann ist das?'
    case 'order':
      return 'Was kommt zuerst?'
    case 'read':
      return 'Wie spät ist es?'
    case 'set':
      return `Stelle die Uhr auf ${timeLabel(task.time)}!`
  }
}

export function clockSay(task: ClockTask): string {
  switch (task.kind) {
    case 'when': {
      const names = task.options.map((t) =>
        t === 'night' ? 'in der Nacht' : `am ${DAY_TIMES[t].label}`,
      )
      return `${task.moment.name}. Wann ist das: ${names.slice(0, -1).join(', ')} oder ${names.at(-1)}?`
    }
    case 'order':
      return 'Tippe die Bilder der Reihe nach an: Was machst du zuerst am Tag?'
    case 'read':
      return `Wie spät ist es? ${task.options.map(timeLabel).join(', ')}?`
    case 'set':
      return `${clockQuestion(task).slice(0, -1)}.`
  }
}

/** Gleiche Aufgabe = gleiches Bild, gleiche Bilder oder gleiche Uhrzeit */
export function clockKey(task: ClockTask): string {
  switch (task.kind) {
    case 'when':
      return task.moment.emoji
    case 'order':
      return task.cards.join()
    case 'read':
    case 'set':
      return `${task.kind} ${minutes(task.time)}`
  }
}

/** Wohin die Zeiger zeigen, als Tipp */
export function handHint({ h, m }: Time): string {
  if (m === 0)
    return `Der lange Zeiger zeigt auf die 12, der kurze genau auf die ${h}.`
  return `Der lange Zeiger zeigt auf die ${m / 5}, der kurze steht zwischen der ${h} und der ${wrap(h + 1)}.`
}
