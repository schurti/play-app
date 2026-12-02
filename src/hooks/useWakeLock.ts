import { useEffect } from 'react'

/**
 * Hält den Bildschirm an, solange `active` gilt – etwa während ein Spiel
 * offen ist und man nebenher kocht, bastelt oder spielt. Das Gerät gibt die
 * Sperre frei, wenn die App in den Hintergrund geht; beim Zurückkehren wird
 * sie neu angefordert. Ohne Browser-Support passiert nichts.
 */
export function useWakeLock(active: boolean): void {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | null = null
    let stopped = false

    const request = async () => {
      if (stopped || lock || document.visibilityState !== 'visible') return
      try {
        const l = await navigator.wakeLock.request('screen')
        if (stopped) {
          void l.release().catch(() => {})
          return
        }
        lock = l
        l.addEventListener('release', () => {
          if (lock === l) lock = null
        })
      } catch {
        /* z. B. Energiesparmodus – dann eben nicht */
      }
    }

    const onVisible = () => void request()
    void request()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      stopped = true
      document.removeEventListener('visibilitychange', onVisible)
      void lock?.release().catch(() => {})
      lock = null
    }
  }, [active])
}
