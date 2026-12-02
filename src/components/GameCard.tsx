import { catVars } from '../games/categories'
import { ageLabel, type Game } from '../games/types'
import { useGameNav } from '../hooks/useGameNav'
import { useProgress } from '../store/progress'
import Art from './Art'
import styles from './GameCard.module.css'
import Scene from './Scene'

export default function GameCard({
  game,
  list,
}: {
  game: Game
  /** IDs, durch die der geöffnete Dialog blättert */
  list?: readonly string[]
}) {
  const { openGame } = useGameNav()
  const fav = useProgress((s) => s.fav[game.id])
  const items = game.items.slice(0, 2).join(', ')
  const more = game.items.length > 2 ? ` +${game.items.length - 2}` : ''
  return (
    <button
      className={styles.card}
      style={catVars(game.category)}
      onClick={() => openGame(game.id, list)}
    >
      <span className={styles.art}>
        <Scene category={game.category} className={styles.scene} />
        <Art emoji={game.emoji} size={64} className={styles.e} />
        {fav && <span className={styles.badges}>❤️</span>}
      </span>
      <span className={styles.body}>
        <b>{game.title}</b>
        <span className="meta">
          {ageLabel(game)} · {game.minutes} Min.
        </span>
        <span className={styles.need}>
          {game.items.length ? items + more : 'nichts nötig'}
        </span>
      </span>
    </button>
  )
}
