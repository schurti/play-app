import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router'

/** Was ein in der App geöffnetes Spiel im Verlaufseintrag mitträgt. */
export interface GameNavState {
  fromApp?: boolean
  /** IDs, durch die der Dialog blättert (die Liste, aus der geöffnet wurde). */
  list?: readonly string[]
  /** Durch Blättern erreicht, nicht direkt geöffnet. */
  stepped?: boolean
  /** Mal-Tafel im Vollbild (eigener Eintrag, die Zurück-Taste schliesst es). */
  drawFull?: boolean
}

export function gameNavState(state: unknown): GameNavState {
  return state && typeof state === 'object' ? (state as GameNavState) : {}
}

/** Ein offenes Spiel ist der Such-Parameter `?spiel=<id>` auf jeder Route. */
export function useGameNav(): {
  /** `list`: in dieser Reihenfolge blättert der Dialog (sonst die Liste der Seite). */
  openGame(id: string, list?: readonly string[]): void
  closeGame(): void
} {
  const navigate = useNavigate()
  const location = useLocation()
  const fromApp = Boolean(gameNavState(location.state).fromApp)

  // Andere Parameter (Suche, Filter) bleiben erhalten.
  const openGame = useCallback(
    (id: string, list?: readonly string[]) => {
      const params = new URLSearchParams(location.search)
      params.set('spiel', id)
      const state: GameNavState = { fromApp: true }
      if (list) state.list = [...list]
      navigate({ search: '?' + params }, { state })
    },
    [navigate, location.search],
  )

  const closeGame = useCallback(() => {
    if (fromApp) {
      navigate(-1)
      return
    }
    const params = new URLSearchParams(location.search)
    params.delete('spiel')
    const search = params.toString()
    navigate({ search: search ? '?' + search : '' }, { replace: true })
  }, [navigate, fromApp, location.search])

  return { openGame, closeGame }
}
