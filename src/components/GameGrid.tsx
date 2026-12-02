import { useMemo, type ReactNode } from 'react'
import type { Game } from '../games/types'
import { useProgressive } from '../hooks/useProgressive'
import GameCard from './GameCard'
import styles from './GameGrid.module.css'
import MoreButton from './MoreButton'

export default function GameGrid({
  games,
  empty,
  paged = true,
  browse = games,
}: {
  games: readonly Game[]
  empty: ReactNode
  /** Lange Listen schrittweise anzeigen (aus, wenn der Aufrufer das schon tut) */
  paged?: boolean
  /** Durch diese Spiele blättert der geöffnete Dialog (Standard: `games`) */
  browse?: readonly Game[]
}) {
  const ids = useMemo(() => browse.map((g) => g.id), [browse])
  const p = useProgressive(games)
  const { shown, more, rest, showMore, sentinel } = paged
    ? p
    : { ...p, shown: games, more: false }
  return (
    <>
      <div className={styles.grid}>
        {games.length ? (
          shown.map((g) => <GameCard key={g.id} game={g} list={ids} />)
        ) : (
          <div className={styles.empty}>{empty}</div>
        )}
      </div>
      {more && <MoreButton rest={rest} onMore={showMore} sentinel={sentinel} />}
    </>
  )
}
