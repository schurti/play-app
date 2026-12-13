import { useRef, useState, type PointerEvent } from 'react'

/** Ab so vielen Pixeln Bewegung ist ein Antippen ein Ziehen */
export const DRAG_PX = 8
/** So lange nach dem Loslassen zählt ein Antippen nicht (ms) */
export const QUIET_MS = 300

export interface Drag<K> {
  id: K
  x: number
  y: number
}

interface Pressed<K> extends Drag<K> {
  startX: number
  startY: number
  moved: boolean
}

/**
 * Ziehen mit dem Finger: Teil anfassen, über ein Ziel mit `data-drop="…"`
 * ziehen und loslassen. `onDrop` bekommt den Wert von `data-drop`.
 * Antippen geht daneben weiter; `tapOk(e)` sagt, ob ein Klick zählt
 * (direkt nach einem Ziehen meldet der Browser noch einen).
 */
export function useDrag<K>(
  onDrop: (id: K, target: string) => void,
  enabled = true,
) {
  const [pressed, setPressed] = useState<Pressed<K> | null>(null)
  // Neuester Stand für schnelle Ereignisse, ohne aufs Rendern zu warten
  const ref = useRef<Pressed<K> | null>(null)
  const quietUntil = useRef(0)
  const set = (p: Pressed<K> | null) => {
    ref.current = p
    setPressed(p)
  }

  const bind = (id: K) => ({
    onPointerDown(e: PointerEvent<Element>) {
      if (!enabled) return
      try {
        // Hält den Finger beim Teil, auch wenn er darüber hinaus zieht
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        // Kein aktiver Zeiger (z. B. schon losgelassen): ziehen geht trotzdem
      }
      set({
        id,
        x: e.clientX,
        y: e.clientY,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      })
    },
    onPointerMove(e: PointerEvent<Element>) {
      const p = ref.current
      if (!p) return
      const moved =
        p.moved ||
        Math.hypot(e.clientX - p.startX, e.clientY - p.startY) > DRAG_PX
      set({ ...p, x: e.clientX, y: e.clientY, moved })
    },
    onPointerUp(e: PointerEvent<Element>) {
      const p = ref.current
      set(null)
      if (!p?.moved) return
      quietUntil.current = e.timeStamp + QUIET_MS
      const target = document
        .elementFromPoint(e.clientX, e.clientY)
        ?.closest('[data-drop]')
        ?.getAttribute('data-drop')
      if (target != null) onDrop(p.id, target)
    },
    onPointerCancel() {
      set(null)
    },
  })

  return {
    /** Das Teil, das gerade gezogen wird, mit Fingerposition */
    drag: pressed?.moved ? (pressed as Drag<K>) : null,
    bind,
    tapOk: (e: { timeStamp: number }) => e.timeStamp >= quietUntil.current,
  }
}
