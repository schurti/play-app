/**
 * Neue App-Versionen: Der Service Worker lädt sie im Hintergrund, angewendet
 * (Seite neu geladen) wird erst, wenn die App nicht sichtbar ist – nie mitten
 * im Spiel oder während ein Werkzeug läuft.
 */
export interface UpdateGate {
  /** Der Service Worker meldet eine wartende neue Version. */
  onNeedRefresh(): void
  onRegistered(r: ServiceWorkerRegistration | undefined): void
}

export function createUpdateGate(
  applyUpdate: () => Promise<void> | void,
  doc: Document = document,
): UpdateGate {
  let pending = false
  let registration: ServiceWorkerRegistration | undefined

  const applyIfHidden = () => {
    if (!pending || doc.visibilityState !== 'hidden') return
    pending = false
    void applyUpdate()
  }

  doc.addEventListener('visibilitychange', () => {
    if (doc.visibilityState === 'hidden') applyIfHidden()
    // Zurück in der App: nach neuer Version fragen (lange offene Installationen)
    else registration?.update().catch(() => {})
  })

  return {
    onNeedRefresh() {
      pending = true
      applyIfHidden()
    },
    onRegistered(r) {
      registration = r
    },
  }
}
