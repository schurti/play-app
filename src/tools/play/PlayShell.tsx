import { useEffect, useRef, type ReactNode } from 'react'
import { useInRouterContext } from 'react-router'
import { getGame } from '../../games'
import type { Game } from '../../games/types'
import { useGameNav } from '../../hooks/useGameNav'
import { speak, tone } from '../../lib/audio'
import LevelPicker from '../LevelPicker'
import t from '../tool.module.css'
import { STEPS } from './adaptive'
import { AGE_LABELS } from './ages'
import p from './play.module.css'
import type { Round } from './useRound'

interface Props {
  game: Game
  round: Round<unknown>
  /** Die Aufgabe zum Vorlesen (🔊; bis 4 Jahre automatisch bei jeder neuen Aufgabe) */
  say: string
  /** Gibt es für dieses Spiel eine Tipp-Schaltfläche? */
  canHelp?: boolean
  children: ReactNode
}

/**
 * Gemeinsamer Rahmen der Bildschirm-Spiele: Alterswahl mit Stufenanzeige,
 * Fortschritt der Runde, Vorlesen, Tipp, Lob und das Rundenende.
 */
export default function PlayShell({
  game,
  round,
  say,
  canHelp = true,
  children,
}: Props) {
  const sayRef = useRef(say)
  useEffect(() => {
    sayRef.current = say
  })

  // Kinder, die noch nicht lesen, hören jede neue Aufgabe (nicht schon beim Öffnen).
  const autoSpeak = round.age <= 4
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (autoSpeak) speak(sayRef.current)
  }, [round.tick, autoSpeak])

  return (
    <div className={p.play} data-no-swipe>
      {round.ages.length > 1 && (
        <LevelPicker
          labels={round.ages.map((a) => AGE_LABELS[a])}
          active={round.ages.indexOf(round.age)}
          note={`Stufe ${round.step + 1} von ${STEPS} · passt sich von selbst an`}
          onPick={(i) => round.setAge(round.ages[i])}
        />
      )}
      {round.phase === 'done' ? (
        <RoundEnd game={game} round={round} />
      ) : (
        <>
          <div className={p.bar}>
            <ol
              className={p.dots}
              aria-label={`Aufgabe ${round.index + 1} von ${round.length}`}
            >
              {Array.from({ length: round.length }, (_, i) => (
                <li
                  key={i}
                  className={
                    i < round.index ||
                    (i === round.index && round.phase === 'solved')
                      ? p.done
                      : i === round.index
                        ? p.now
                        : ''
                  }
                />
              ))}
            </ol>
            <button
              className={`${t.btn} ${t.sm} ${t.alt}`}
              aria-label="Vorlesen"
              onClick={() => speak(say)}
            >
              🔊
            </button>
            {canHelp && (
              <button
                className={`${t.btn} ${t.sm} ${t.alt}`}
                aria-label="Tipp"
                disabled={round.phase !== 'play'}
                onClick={() => {
                  tone(990, 0.06)
                  round.showHelp()
                }}
              >
                💡
              </button>
            )}
          </div>
          {children}
          <div className={p.feedback} role="status" aria-live="polite">
            {round.feedback && (
              <span
                key={round.feedback.id}
                className={round.feedback.kind === 'yay' ? p.yay : p.retry}
              >
                {round.feedback.text}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  )
}

function RoundEnd({ game, round }: { game: Game; round: Round<unknown> }) {
  const inRouter = useInRouterContext()
  const real = game.realGame ? getGame(game.realGame) : undefined
  return (
    <div className={p.end}>
      <div className={t.huge} aria-hidden="true">
        🎉
      </div>
      <div className={t.big}>Geschafft!</div>
      <div className={p.stars} aria-label={`${round.length} Sterne`}>
        {'⭐'.repeat(round.length)}
      </div>
      <p className={p.pause}>Zeit für eine Pause vom Bildschirm?</p>
      <div className={t.btns}>
        <button
          className={`${t.btn} ${real && inRouter ? t.alt : ''}`}
          onClick={() => {
            tone(880, 0.08)
            round.again()
          }}
        >
          🔄 Noch eine Runde
        </button>
        {real && inRouter && <RealGameButton game={real} />}
      </div>
    </div>
  )
}

function RealGameButton({ game }: { game: Game }) {
  const { openGame } = useGameNav()
  return (
    <button className={t.btn} onClick={() => openGame(game.id)}>
      {game.emoji} Jetzt in echt: {game.title}
    </button>
  )
}
