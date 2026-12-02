import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router'
import { CATEGORIES, catVars } from '../games/categories'
import { getGame } from '../games'
import { ageLabel, type Game } from '../games/types'
import { gameNavState, useGameNav } from '../hooks/useGameNav'
import { useTimers } from '../hooks/useTimers'
import { useTouchGestures } from '../hooks/useTouchGestures'
import { useVisibleGames } from '../hooks/useVisibleGames'
import { useWakeLock } from '../hooks/useWakeLock'
import { stopSpeech } from '../lib/audio'
import { shareGame } from '../lib/share'
import { useProgress } from '../store/progress'
import { TOOLS } from '../tools/registry'
import Art from './Art'
import styles from './GameSheet.module.css'
import Scene from './Scene'
import { useToast } from './Toast'

const CLOSE_MS = 220
/** Zum Schliessen mindestens so weit ziehen (px) … */
const PULL_MIN = 180
/** … bzw. diesen Anteil der Dialoghöhe, je nachdem was grösser ist. */
const PULL_SHARE = 0.35
/** Ein schneller Wisch schliesst schon ab dieser Strecke (px) … */
const FLICK_MIN = 100
/** … wenn er mindestens so schnell ist (px/ms). */
const FLICK_SPEED = 0.9
/** Durchgeblätterte Spiele zählen erst nach dieser Zeit als angesehen (ms). */
export const RECENT_DWELL_MS = 3000

/** Abdunkelung hinter dem Dialog (1 = voll, 0 = weg). */
const backdrop = (strength: number) =>
  `rgba(42, 36, 83, ${(0.4 * Math.max(0, strength)).toFixed(3)})`

interface BodyProps {
  game: Game
  /** Zum vorherigen / nächsten Spiel der aktuellen Liste (Wischen, Pfeiltasten). */
  onStep?: (delta: 1 | -1) => void
  /** Durch Blättern erreicht statt direkt geöffnet. */
  stepped?: boolean
}

/** Pfeiltasten in Eingabefeldern gehören dem Feld, nicht dem Blättern. */
function isTextField(t: EventTarget | null): boolean {
  return (
    t instanceof HTMLElement &&
    (t.isContentEditable || Boolean(t.closest('input, textarea, select')))
  )
}

function SheetBody({ game, onStep, stepped = false }: BodyProps) {
  const { closeGame: navigateClose } = useGameNav()
  const timers = useTimers()
  const sheetRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const closing = useRef(false)

  /** Dialog nach unten hinausgleiten lassen, Hintergrund ausblenden, dann schliessen. */
  const closeGame = useCallback(() => {
    if (closing.current) return
    closing.current = true
    stopSpeech()
    const sheet = sheetRef.current
    const bg = bgRef.current
    const reduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (!sheet || !bg || reduced) {
      navigateClose()
      return
    }
    sheet.style.transition = `transform ${CLOSE_MS}ms cubic-bezier(0.4, 0, 1, 1)`
    sheet.style.transform = 'translateY(100%)'
    bg.style.transition = `background-color ${CLOSE_MS}ms ease-in`
    bg.style.backgroundColor = backdrop(0)
    timers.later(navigateClose, CLOSE_MS)
  }, [navigateClose, timers])

  const toast = useToast()
  const fav = useProgress((s) => Boolean(s.fav[game.id]))
  const cat = CATEGORIES[game.category]
  const Tool = game.tool ? TOOLS[game.tool] : undefined

  // Nach unten ziehen schliesst, seitlich wischen blättert zum nächsten Spiel.
  useTouchGestures(sheetRef, {
    onPull(dy) {
      const sheet = sheetRef.current
      const bg = bgRef.current
      if (!sheet || !bg) return
      // Dialog und Inhalt bewegen sich gemeinsam; nur das Abdunkeln wird schwächer.
      sheet.style.transition = 'none'
      sheet.style.transform = `translateY(${dy}px)`
      const h = sheet.offsetHeight || 600
      bg.style.transition = 'none'
      bg.style.backgroundColor = backdrop(1 - Math.min(1, dy / h))
    },
    onPullEnd(dy, velocity) {
      const sheet = sheetRef.current
      const bg = bgRef.current
      const h = sheet?.offsetHeight || 600
      const far = dy > Math.max(PULL_MIN, h * PULL_SHARE)
      const flick = dy > FLICK_MIN && velocity > FLICK_SPEED
      if (far || flick) {
        closeGame()
        return
      }
      if (sheet) {
        sheet.style.transition =
          'transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1)'
        sheet.style.transform = ''
      }
      if (bg) {
        bg.style.transition = 'background-color 0.25s ease-out'
        bg.style.backgroundColor = ''
      }
    },
    onSwipeLeft: () => onStep?.(1),
    onSwipeRight: () => onStep?.(-1),
  })

  // Layout-Effekt: Die Sperre fällt beim Schliessen im selben Commit wie der
  // Dialog weg, nicht erst danach (sonst bleibt das Scrollen kurz gesperrt).
  useLayoutEffect(() => {
    document.body.classList.add('lock')
    return () => document.body.classList.remove('lock')
  }, [])

  // Fokus in den Dialog, Seite und Menü dahinter unerreichbar (Tab, Screenreader).
  // Beim Schliessen zurück zum Element, das den Dialog geöffnet hat.
  useLayoutEffect(() => {
    const bg = bgRef.current
    const active = document.activeElement
    const opener =
      active instanceof HTMLElement && active !== document.body ? active : null
    const behind = Array.from(bg?.parentElement?.children ?? []).filter(
      (el) => el !== bg && el.matches('main, nav'),
    )
    for (const el of behind) el.setAttribute('inert', '')
    sheetRef.current?.focus({ preventScroll: true })
    return () => {
      for (const el of behind) el.removeAttribute('inert')
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return
      if (e.key === 'Escape') {
        closeGame()
        return
      }
      // Alt+Pfeil ist „Zurück“ im Browser
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (isTextField(e.target)) return
      if (e.key === 'ArrowRight') onStep?.(1)
      if (e.key === 'ArrowLeft') onStep?.(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [closeGame, onStep])

  useEffect(() => stopSpeech, [])

  // Für „Zuletzt angesehen“ merken. Beim Blättern nur, wenn man kurz
  // verweilt, sonst verdrängt schnelles Durchwischen die gespielten Spiele.
  useEffect(() => {
    const add = () => useProgress.getState().addRecent(game.id)
    if (!stepped) {
      add()
      return
    }
    const id = timers.later(add, RECENT_DWELL_MS)
    return () => timers.clear(id)
  }, [game.id, stepped, timers])

  const onShare = async () => {
    const r = await shareGame(game)
    if (r === 'copied') toast('🔗 Anleitung und Link kopiert')
    if (r === 'failed') toast('Teilen geht hier leider nicht')
  }

  const onFav = () => {
    const now = useProgress.getState().toggleFav(game.id)
    toast(now ? '❤️ Zu Favoriten hinzugefügt' : 'Aus Favoriten entfernt')
  }

  return (
    <div
      ref={bgRef}
      className={styles.bg}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeGame()
      }}
    >
      <div
        ref={sheetRef}
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        aria-labelledby="sheet-title"
        style={catVars(game.category)}
      >
        <div className={styles.art}>
          <Scene category={game.category} className={styles.scene} />
          <span className={styles.handle} aria-hidden="true" />
          <Art emoji={game.emoji} size={112} className={styles.emoji} />
          {onStep && (
            <>
              <button
                className={`${styles.ico} ${styles.prev}`}
                aria-label="Vorheriges Spiel"
                onClick={() => onStep(-1)}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  aria-hidden="true"
                >
                  <path
                    d="M15 5 L8 12 L15 19"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                className={`${styles.ico} ${styles.next}`}
                aria-label="Nächstes Spiel"
                onClick={() => onStep(1)}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  aria-hidden="true"
                >
                  <path
                    d="M9 5 L16 12 L9 19"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </>
          )}
          <div className={styles.icons}>
            <span className={styles.group}>
              <button
                className={styles.ico}
                aria-label="Teilen"
                onClick={() => void onShare()}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  aria-hidden="true"
                >
                  <path
                    d="M12 3 V15 M7 8 L12 3 L17 8 M5 12 V19 a2 2 0 0 0 2 2 H17 a2 2 0 0 0 2 -2 V12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                className={styles.ico}
                aria-label="Favorit"
                onClick={onFav}
              >
                {fav ? '❤️' : '🤍'}
              </button>
            </span>
            <button
              className={styles.ico}
              aria-label="Schliessen"
              onClick={closeGame}
            >
              ✕
            </button>
          </div>
        </div>
        <h2 id="sheet-title">{game.title}</h2>
        <div className="meta">
          {cat.emoji} {cat.name} · {ageLabel(game)} · ca. {game.minutes} Min.
          {game.tags.includes('allein') && ' · allein spielbar'}
          {game.tags.includes('gruppe') && ' · gut für Gruppen'}
        </div>
        <div className={styles.need}>
          {game.items.length ? (
            <>
              <b>Ihr braucht:</b>
              {game.items.map((i) => (
                <span key={i}>{i}</span>
              ))}
            </>
          ) : (
            <span>Kein Material nötig</span>
          )}
        </div>
        {game.adultNote && (
          <div className={`${styles.box} ${styles.hint}`}>
            👩‍👧 {game.adultNote}
          </div>
        )}
        {game.tool && (
          <div className={styles.tool}>
            {Tool && <Tool key={game.id} game={game} color={cat.color} />}
          </div>
        )}
        <ol className={styles.steps}>
          {game.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        {game.variants && (
          <div className={`${styles.box} ${styles.vary}`}>
            🔀 <b>Varianten:</b> {game.variants}
          </div>
        )}
        <div className={`${styles.box} ${styles.learn}`}>
          💡 <b>Das lernt ihr:</b> {game.learn}
        </div>
      </div>
    </div>
  )
}

export default function GameSheet() {
  const [params, setParams] = useSearchParams()
  const id = params.get('spiel')
  const game = id ? getGame(id) : undefined
  const navigate = useNavigate()
  const location = useLocation()
  // Bildschirm bleibt an, solange ein Spiel offen ist
  useWakeLock(Boolean(game))
  const navState = useMemo(() => gameNavState(location.state), [location.state])
  // Blätter-Reihenfolge: die Liste, aus der das Spiel geöffnet wurde,
  // sonst die Liste der aktuellen Seite (z. B. nach einem Deep-Link).
  const visible = useVisibleGames()
  const fromList = navState.list
  const list = useMemo(() => {
    if (!game || !fromList?.includes(game.id)) return visible
    return fromList.map(getGame).filter((g): g is Game => !!g)
  }, [fromList, game, visible])
  const index = game ? list.findIndex((g) => g.id === game.id) : -1
  const step = useCallback(
    (delta: 1 | -1) => {
      if (index < 0 || list.length < 2) return
      const next = list[(index + delta + list.length) % list.length]
      const params = new URLSearchParams(location.search)
      params.set('spiel', next.id)
      navigate(
        { search: '?' + params },
        { replace: true, state: { ...navState, stepped: true } },
      )
    },
    [index, list, navigate, navState, location.search],
  )

  useEffect(() => {
    if (id && !game) {
      setParams(
        (p) => {
          const next = new URLSearchParams(p)
          next.delete('spiel')
          return next
        },
        { replace: true },
      )
    }
  }, [id, game, setParams])

  return game ? (
    <SheetBody
      key={game.id}
      game={game}
      onStep={index >= 0 && list.length > 1 ? step : undefined}
      stepped={Boolean(navState.stepped)}
    />
  ) : null
}
