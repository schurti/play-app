/** Malfarben der Tafel, mit Namen für Screenreader. */
export const COLORS = [
  ['Schwarz', '#2b2a33'],
  ['Rot', '#e53935'],
  ['Orange', '#fb8c00'],
  ['Gelb', '#fdd835'],
  ['Grün', '#43a047'],
  ['Blau', '#1e88e5'],
  ['Violett', '#8e24aa'],
  ['Rosa', '#f48fb1'],
  ['Braun', '#795548'],
  ['Weiss', '#ffffff'],
] as const

/** Name, Strichdicke (Bildschirm-Pixel) und angezeigte Punktgrösse (px). */
export const SIZES = [
  ['dünn', 4, 6],
  ['mittel', 10, 12],
  ['dick', 22, 20],
] as const
