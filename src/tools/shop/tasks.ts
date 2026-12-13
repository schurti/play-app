import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

/** Werte in Rappen; die 10er-Note ist das einzige Papiergeld im Laden */
export const COINS = [5, 10, 20, 50, 100, 200, 500] as const
export type Coin = (typeof COINS)[number]
export const NOTE = 1000

/** So heissen die Münzen in der Schweiz */
export const COIN_NAMES: Record<Coin, string> = {
  5: 'Fünfräppler',
  10: 'Zehnräppler',
  20: 'Zwanzigräppler',
  50: 'Fünfzigräppler',
  100: 'Einfränkler',
  200: 'Zweifränkler',
  500: 'Fünfliber',
}

export interface Product {
  emoji: string
  /** Mit Artikel im Nominativ und Akkusativ: „der Käse“, „den Käse“ */
  name: string
  acc: string
}

const pr = (emoji: string, name: string, acc = name): Product => ({
  emoji,
  name,
  acc,
})

export const PRODUCTS: readonly Product[] = [
  pr('🧀', 'der Käse', 'den Käse'),
  pr('🍞', 'das Brot'),
  pr('🥛', 'die Milch'),
  pr('🍎', 'der Apfel', 'den Apfel'),
  pr('🍫', 'die Schokolade'),
  pr('🧈', 'die Butter'),
  pr('🍯', 'der Honig', 'den Honig'),
  pr('🍦', 'die Glace'),
  pr('🥐', 'das Gipfeli'),
  pr('🥕', 'die Rüebli'),
  pr('🍌', 'die Bananen'),
  pr('🥚', 'die Eier'),
  pr('🥨', 'die Brezel'),
  pr('🍪', 'die Guetzli'),
  pr('🍐', 'die Birne'),
]

export interface Piece {
  /** Fortlaufend, damit gleiche Münzen unterscheidbar bleiben */
  id: number
  value: Coin
}

export type ShopTask =
  /** Alle Münzen einer Sorte aus dem Haufen suchen */
  | { kind: 'sort'; target: Coin; pile: Piece[] }
  /** Passend bezahlen mit den Münzen im Portemonnaie */
  | { kind: 'pay'; product: Product; price: number; wallet: Coin[] }
  /** Wie viel Rückgeld gibt es? */
  | {
      kind: 'change'
      product: Product
      price: number
      paid: number
      answer: number
      options: number[]
    }

const int = (lo: number, hi: number, rng: Rng) =>
  lo + Math.floor(rng() * (hi - lo + 1))

const pickOf = <T>(arr: readonly T[], rng: Rng): T =>
  arr[Math.floor(rng() * arr.length)]

function sortTask(kinds: readonly Coin[], total: number, rng: Rng): ShopTask {
  const target = pickOf(kinds, rng)
  const hits = int(2, 3, rng)
  const others = kinds.filter((c) => c !== target)
  const values: Coin[] = [
    ...Array.from({ length: hits }, () => target),
    // Jede andere Sorte mindestens einmal, dann zufällig auffüllen
    ...others,
    ...Array.from({ length: total - hits - others.length }, () =>
      pickOf(others, rng),
    ),
  ]
  return {
    kind: 'sort',
    target,
    pile: shuffle(values, rng).map((value, id) => ({ id, value })),
  }
}

function payTask(lo: number, hi: number, wallet: Coin[], rng: Rng): ShopTask {
  return {
    kind: 'pay',
    product: pickOf(PRODUCTS, rng),
    price: int(lo, hi, rng) * 100,
    wallet,
  }
}

/** Rückgeld-Antworten: die richtige und naheliegende Fehler */
export function changeOptions(
  answer: number,
  unit: number,
  rng: Rng,
): number[] {
  const near = [unit, -unit, 100, -100, 2 * unit, -2 * unit, 3 * unit]
    .map((d) => answer + d)
    .filter((v) => v > 0)
  const unique = [...new Set(near)].filter((v) => v !== answer)
  return [answer, ...shuffle(unique.slice(0, 5), rng).slice(0, 3)].sort(
    (a, b) => a - b,
  )
}

/** `unit`: in welchen Schritten der Preis liegt (100, 50 oder 10 Rappen) */
function changeTask(unit: number, rng: Rng): ShopTask {
  const paid = rng() < 0.5 ? 500 : NOTE
  const steps = paid / unit
  // Preis unter dem bezahlten Betrag, nicht zu knapp darunter
  const price = int(Math.ceil(100 / unit), steps - 1, rng) * unit
  const answer = paid - price
  return {
    kind: 'change',
    product: pickOf(PRODUCTS, rng),
    price,
    paid,
    answer,
    options: changeOptions(answer, unit, rng),
  }
}

/**
 * 4 J. sortieren Münzen, 5 J. zahlen passend mit 1, 2 und 5 Franken,
 * 6+ J. rechnen das Rückgeld aus, zuletzt mit Rappen.
 */
export function shopTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): ShopTask {
  switch (age) {
    case 3:
    case 4:
      return [
        () => sortTask([100, 500], 6, rng),
        () => sortTask([20, 100, 500], 8, rng),
        () => sortTask([10, 20, 50, 100, 200], 9, rng),
      ][step]()
    case 5:
      return [
        () => payTask(1, 3, [100], rng),
        () => payTask(2, 5, [100, 200], rng),
        () => payTask(3, 9, [100, 200, 500], rng),
      ][step]()
    case 6:
      return [
        () => changeTask(100, rng),
        () => changeTask(50, rng),
        () => changeTask(10, rng),
      ][step]()
  }
}

/** Betrag zum Anzeigen: „3 Fr.“, „2.50 Fr.“, „20 Rp.“ */
export function money(rappen: number): string {
  if (rappen < 100) return `${rappen} Rp.`
  const fr = Math.floor(rappen / 100)
  const rp = rappen % 100
  return rp ? `${fr}.${String(rp).padStart(2, '0')} Fr.` : `${fr} Fr.`
}

/** Betrag zum Vorlesen: „3 Franken 50“ */
export function spokenMoney(rappen: number): string {
  if (rappen < 100) return `${rappen} Rappen`
  const fr = Math.floor(rappen / 100)
  const rp = rappen % 100
  const franken = fr === 1 ? 'einen Franken' : `${fr} Franken`
  return rp ? `${franken} ${rp}` : franken
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

export function shopQuestion(task: ShopTask): string {
  switch (task.kind) {
    case 'sort':
      return 'Finde alle Münzen wie diese!'
    case 'pay':
      return 'Bezahle genau!'
    case 'change':
      return 'Wie viel bekommst du zurück?'
  }
}

export function shopSay(task: ShopTask): string {
  switch (task.kind) {
    case 'sort':
      return `Finde alle ${COIN_NAMES[task.target]}!`
    case 'pay':
      return `${cap(task.product.name)} kostet ${spokenMoney(task.price)}. Bezahle genau!`
    case 'change':
      return `Du kaufst ${task.product.acc} für ${spokenMoney(task.price)} und bezahlst mit ${spokenMoney(task.paid)}. Wie viel bekommst du zurück?`
  }
}

/** Gleiche Aufgabe = gleiche Münze, gleicher Preis */
export function shopKey(task: ShopTask): string {
  switch (task.kind) {
    case 'sort':
      return `sort ${task.target} ${task.pile.map((c) => c.value).join()}`
    case 'pay':
      return `pay ${task.price}`
    case 'change':
      return `change ${task.price}/${task.paid}`
  }
}
