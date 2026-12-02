import { useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import Art from '../components/Art'
import CategoryChips from '../components/CategoryChips'
import FilterPills from '../components/FilterPills'
import FilterSheet from '../components/FilterSheet'
import GameGrid from '../components/GameGrid'
import QuickFilters from '../components/QuickFilters'
import Scene from '../components/Scene'
import { GAMES } from '../games'
import { CATEGORIES, catVars, isCategoryId, worldOf } from '../games/categories'
import { useFilterParams } from '../hooks/useFilterParams'
import { useTouchGestures } from '../hooks/useTouchGestures'
import {
  activeFilterCount,
  EMPTY_FILTERS,
  searchGames,
  writeFilters,
} from '../lib/filter'
import styles from './CategoryPage.module.css'
import page from './pages.module.css'

export default function CategoryPage() {
  const { cat } = useParams()
  const navigate = useNavigate()
  const listRef = useRef<HTMLDivElement>(null)
  const { filters: f, setFilters } = useFilterParams()
  const [sheetOpen, setSheetOpen] = useState(false)
  // Beim Wechsel der Kategorie bleiben die Filter erhalten (ohne offenes Spiel).
  const keep = writeFilters(f).toString()
  const search = keep ? '?' + keep : ''
  const all = useMemo(() => GAMES.filter((g) => g.category === cat), [cat])
  const games = useMemo(() => searchGames(all, f), [all, f])
  const n = activeFilterCount(f)

  // Seitlich über die Liste wischen: nächste Kategorie derselben Welt.
  const step = (delta: 1 | -1) => {
    if (!isCategoryId(cat)) return
    const cats = worldOf(cat).cats
    const i = cats.indexOf(cat)
    const next = cats[(i + delta + cats.length) % cats.length]
    navigate({ pathname: '/k/' + next, search }, { replace: true })
  }
  useTouchGestures(listRef, {
    onSwipeLeft: () => step(1),
    onSwipeRight: () => step(-1),
  })

  if (!isCategoryId(cat)) return <Navigate to="/" replace />
  const c = CATEGORIES[cat]
  const world = worldOf(cat)
  const reset = () => setFilters({ ...EMPTY_FILTERS, sort: f.sort })

  return (
    <>
      <div className={`${page.bar} ${styles.bar}`}>
        <Link to="/" className={styles.back} aria-label="Zurück zu Entdecken">
          ‹
        </Link>
        <CategoryChips current={cat} search={search} />
      </div>
      <div ref={listRef} data-testid="spiele-liste">
        <header className={styles.head} style={catVars(cat)}>
          <Scene category={cat} className={styles.scene} />
          <Art emoji={c.emoji} size={72} className={styles.icon} />
          <div className={styles.text}>
            <small>
              {world.emoji} {world.name}
            </small>
            <h2>{c.name}</h2>
            <span className="meta" aria-live="polite">
              {n
                ? `${games.length} von ${all.length} Spielen`
                : `${all.length} Spiele`}
            </span>
          </div>
        </header>
        <div className={styles.tools}>
          <div className={styles.filters} data-no-swipe>
            <button
              type="button"
              className={n > 0 ? `${page.fbtn} ${page.act}` : page.fbtn}
              aria-haspopup="dialog"
              onClick={() => setSheetOpen(true)}
            >
              ⚙️ Filter{n ? ` (${n})` : ''}
            </button>
            <QuickFilters filters={f} onChange={(p) => setFilters(p)} />
          </div>
          <FilterPills filters={f} onChange={(next) => setFilters(next)} />
        </div>
        <GameGrid
          games={games}
          empty={
            n ? (
              <>
                Keine Spiele passen zu den Filtern.
                <br />
                <button className={styles.reset} onClick={reset}>
                  Filter zurücksetzen
                </button>
              </>
            ) : (
              'Noch keine Spiele.'
            )
          }
        />
      </div>
      {sheetOpen && (
        <FilterSheet
          filters={f}
          onChange={(p) => setFilters(p)}
          count={games.length}
          onClose={() => setSheetOpen(false)}
        />
      )}
    </>
  )
}
