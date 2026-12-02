import { useEffect, useState } from 'react'
import { dayKey } from '../lib/daily'

/** Millisekunden bis zur nächsten lokalen Mitternacht. */
function untilMidnight(now: Date): number {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  return next.getTime() - now.getTime()
}

/**
 * Das heutige Datum, das um Mitternacht wechselt – auch wenn die App offen
 * bleibt. Nach dem Aufwachen des Geräts (Timer pausieren dann) wird beim
 * Zurückkehren zur App nachgeprüft.
 */
export function useToday(): Date {
  const [today, setToday] = useState(() => new Date())

  useEffect(() => {
    const check = () =>
      setToday((prev) => {
        const now = new Date()
        return dayKey(now) === dayKey(prev) ? prev : now
      })
    const timer = setTimeout(check, untilMidnight(new Date()) + 1000)
    document.addEventListener('visibilitychange', check)
    window.addEventListener('focus', check)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', check)
      window.removeEventListener('focus', check)
    }
  }, [today])

  return today
}
