import { CATEGORIES } from '../games/categories'
import { ageLabel, type Game } from '../games/types'

/** Direktlink auf ein Spiel (öffnet die App mit dem Spiel). */
export function gameUrl(id: string, origin = window.location.origin): string {
  return new URL(
    `${import.meta.env.BASE_URL}?spiel=${encodeURIComponent(id)}`,
    origin,
  ).href
}

/** Die ganze Anleitung als Text – lesbar auch ohne die App. */
export function shareText(g: Game): string {
  const lines = [
    `${g.emoji} ${g.title}`,
    `${CATEGORIES[g.category].name} · ${ageLabel(g)} · ca. ${g.minutes} Min.`,
    g.items.length
      ? `Ihr braucht: ${g.items.join(', ')}`
      : 'Kein Material nötig',
    '',
    ...g.steps.map((s, i) => `${i + 1}. ${s}`),
  ]
  if (g.adultNote) lines.push('', `Für Erwachsene: ${g.adultNote}`)
  if (g.variants) lines.push('', `Varianten: ${g.variants}`)
  return lines.join('\n')
}

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed'

/**
 * Teilt ein Spiel über das Teilen-Menü des Geräts; ohne dieses wird
 * Anleitung und Link in die Zwischenablage kopiert.
 */
export async function shareGame(g: Game): Promise<ShareResult> {
  const url = gameUrl(g.id)
  const text = shareText(g)
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: g.title, text, url })
      return 'shared'
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError')
        return 'cancelled'
      // sonst: Zwischenablage versuchen
    }
  }
  try {
    await navigator.clipboard.writeText(`${text}\n\n${url}`)
    return 'copied'
  } catch {
    return 'failed'
  }
}

export type ImageShareResult = 'shared' | 'saved' | 'cancelled' | 'failed'

/**
 * Teilt ein Bild über das Teilen-Menü des Geräts (z. B. an Grosi);
 * wo das nicht geht, wird es heruntergeladen.
 */
export async function shareImage(
  blob: Blob,
  name: string,
  title: string,
): Promise<ImageShareResult> {
  const file = new File([blob], name, { type: blob.type || 'image/png' })
  if (
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({ files: [file], title })
      return 'shared'
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError')
        return 'cancelled'
      // sonst: herunterladen
    }
  }
  try {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = name
    document.body.append(a)
    a.click()
    a.remove()
    // Erst später freigeben, sonst bricht der Download in manchen Browsern ab.
    setTimeout(() => URL.revokeObjectURL(url), 30_000)
    return 'saved'
  } catch {
    return 'failed'
  }
}
