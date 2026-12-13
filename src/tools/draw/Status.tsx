import { Fragment } from 'react'
import type { HouseProgress } from '../../lib/draw'
import { HOUSE_SYLLABLES, VERSE, type DrawPreset } from './presets'
import d from './draw.module.css'

export interface StatusInfo {
  /** Sichtbare Striche auf dem Blatt */
  count: number
  /** Gerade wird gemalt. */
  drawing: boolean
  /** Fortschritt des letzten Strichs beim Haus vom Nikolaus */
  house: HouseProgress | null
}

/** Anleitung über der Tafel für Spiele mit eigenem Ablauf. */
export default function Status({
  mode,
  info,
}: {
  mode: DrawPreset['mode']
  info: StatusInfo
}) {
  if (mode === 'oneLine') {
    const msg = info.drawing
      ? 'Nicht loslassen … ✏️'
      : info.count
        ? '✨ Fertig! Wer errät, was es ist?'
        : 'Setz den Finger auf und mal alles in einem Zug!'
    return (
      <p className={d.status} aria-live="polite">
        {msg}
      </p>
    )
  }

  if (mode === 'verse') {
    return (
      <div className={d.status} aria-live="polite">
        <p className={d.words}>
          {VERSE.map((w, i) => (
            <span key={i} className={i < info.count ? d.on : undefined}>
              {w}
            </span>
          ))}
        </p>
        {info.count >= VERSE.length && !info.drawing && (
          <p>🌙 Jetzt noch Ohren und Haare?</p>
        )}
      </div>
    )
  }

  if (mode === 'house') {
    const h = info.house
    let msg = 'Zieh alle Linien in einem Zug – ohne abzusetzen!'
    if (h && info.drawing && h.twice) msg = 'Hoppla, diese Linie gibt es schon!'
    else if (h && info.drawing) msg = ''
    else if (h?.done) msg = '🎉 Das ist das Haus vom Nikolaus!'
    else if (h?.twice) msg = 'Eine Linie doppelt – setz neu an!'
    else if (h) msg = 'Abgesetzt! Setz neu an – wo fängst du am besten an?'
    return (
      <div className={d.status} aria-live="polite">
        <p className={d.words}>
          {HOUSE_SYLLABLES.map((w, i) => (
            <Fragment key={i}>
              {i > 0 && <i aria-hidden="true">–</i>}
              <span className={i < (h?.lines ?? 0) ? d.on : undefined}>
                {w}
              </span>
            </Fragment>
          ))}
        </p>
        {msg && <p>{msg}</p>}
      </div>
    )
  }

  return null
}
