import { useState, type CSSProperties } from 'react'
import Art from '../../components/Art'
import { tone } from '../../lib/audio'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useDrag } from '../play/useDrag'
import { useRound, type Round } from '../play/useRound'
import h from './houses.module.css'
import {
  clueText,
  holds,
  houseKey,
  houseSay,
  houseTask,
  type Clue,
  type HouseTask,
} from './tasks'

/** Wer wohnt wo? Tiere nach Hinweisen in die Häuser setzen. */
export default function HouseTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 4,
    make: houseTask,
    taskKey: houseKey,
    rules: { up: 2, down: 2 },
  })
  return (
    <PlayShell game={game} round={round} say={houseSay(round.task)}>
      <p className={p.question}>Wer wohnt wo?</p>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

const animalName = (nom: string) => nom.split(' ')[1]

/** Ein Hinweis in Bildern: Tier, Zeichen, Haus oder Tier */
function ClueIcons({ task, clue }: { task: HouseTask; clue: Clue }) {
  const a = <Art emoji={task.animals[clue.a].emoji} size={30} />
  const house = (i: number) => (
    <span
      className={h.mini}
      style={{ '--house': task.houses[i].css } as CSSProperties}
    />
  )
  switch (clue.type) {
    case 'in':
      return (
        <>
          {a}
          <b>➜</b>
          {house(clue.house)}
        </>
      )
    case 'notIn':
      return (
        <>
          {a}
          <b className={h.no}>✕</b>
          {house(clue.house)}
        </>
      )
    case 'end':
      return clue.side === 0 ? (
        <>
          <b>⬅</b>
          {a}
        </>
      ) : (
        <>
          {a}
          <b>➡</b>
        </>
      )
    case 'nextTo':
      return (
        <>
          {a}
          <b>↔</b>
          <Art emoji={task.animals[clue.b].emoji} size={30} />
        </>
      )
    case 'leftOf':
      return (
        <>
          {a}
          <b>…</b>
          <Art emoji={task.animals[clue.b].emoji} size={30} />
        </>
      )
  }
}

type From = number | 'pool'

function Board({ round, task }: { round: Round<HouseTask>; task: HouseTask }) {
  const n = task.animals.length
  // Haus jedes Tiers, `null` = noch nicht eingezogen
  const [at, setAt] = useState<(number | null)[]>(() => Array(n).fill(null))
  const [selected, setSelected] = useState<number | null>(null)
  const [wrong, setWrong] = useState<number | null>(null)
  const playing = round.phase === 'play'
  const inHouse = (house: number) => at.findIndex((x) => x === house)

  /** Tier `a` in ein Haus setzen (oder zurück in die Wiese) */
  const move = (a: number, to: number | 'pool') => {
    setSelected(null)
    if (!playing) return
    const next = [...at]
    if (to === 'pool') next[a] = null
    else {
      // Wer schon dort wohnt, tauscht mit dem Tier
      const other = next.findIndex((x) => x === to)
      if (other >= 0 && other !== a) next[other] = next[a]
      next[a] = to
    }
    setAt(next)
    setWrong(null)
    tone(560, 0.06)
    if (next.every((x) => x !== null)) {
      const placed = next as number[]
      const broken = task.clues.findIndex((c) => !holds(c, placed, n))
      if (broken < 0) round.solve()
      else {
        setWrong(broken)
        round.miss(`Noch nicht: ${clueText(task, task.clues[broken])}`)
      }
    }
  }

  const { drag, bind, tapOk } = useDrag<number>(
    (a, target) => move(a, target === 'pool' ? 'pool' : Number(target)),
    playing,
  )

  const pick = (a: number, e: { timeStamp: number }) => {
    if (!tapOk(e) || !playing) return
    setSelected(selected === a ? null : a)
    tone(520, 0.05)
  }

  const tapHouse = (house: number, e: { timeStamp: number }) => {
    if (!tapOk(e) || !playing) return
    if (selected !== null) move(selected, house)
    else {
      const a = inHouse(house)
      if (a >= 0) pick(a, e)
    }
  }

  // Tipp: zeigt bei so vielen Häusern blass, wer dort wohnt
  const shown = task.solution
    .map((house, a) => ({ house, a }))
    .filter(({ a }) => at[a] !== task.solution[a])
    .slice(0, round.help)

  const animalButton = (a: number, from: From) => (
    <button
      key={a}
      className={[
        h.animal,
        selected === a ? h.selected : '',
        drag?.id === a ? p.lifted : '',
      ].join(' ')}
      aria-label={animalName(task.animals[a].nom)}
      aria-pressed={selected === a}
      disabled={!playing}
      {...bind(a)}
      onClick={(e) => {
        e.stopPropagation()
        if (from !== 'pool' && selected !== null && selected !== a)
          tapHouse(from, e)
        else pick(a, e)
      }}
    >
      <Art emoji={task.animals[a].emoji} size={52} />
    </button>
  )

  return (
    <>
      <ul className={h.clues}>
        {task.clues.map((c, i) => (
          <li key={i} className={wrong === i ? h.broken : ''}>
            <span className={h.icons} aria-hidden="true">
              <ClueIcons task={task} clue={c} />
            </span>
            <span>{clueText(task, c)}</span>
          </li>
        ))}
      </ul>
      <div className={h.street} style={{ '--n': n } as CSSProperties}>
        {task.houses.map((house, i) => {
          const a = inHouse(i)
          const ghost = shown.find((s) => s.house === i)
          return (
            <div
              key={house.id}
              className={`${h.house} ${selected !== null ? h.ready : ''}`}
              style={{ '--house': house.css } as CSSProperties}
              data-drop={i}
              role="button"
              aria-label={house.name}
              onClick={(e) => tapHouse(i, e)}
            >
              <span className={h.roof} />
              <span className={h.wall}>
                {a >= 0 ? (
                  animalButton(a, i)
                ) : ghost ? (
                  <span className={h.ghost}>
                    <Art emoji={task.animals[ghost.a].emoji} size={44} />
                  </span>
                ) : null}
              </span>
            </div>
          )
        })}
      </div>
      <div
        className={h.meadow}
        data-drop="pool"
        onClick={() =>
          selected !== null && at[selected] !== null && move(selected, 'pool')
        }
      >
        {task.animals.map((_, a) =>
          at[a] === null ? animalButton(a, 'pool') : null,
        )}
        {at.every((x) => x !== null) && (
          <span className={h.empty}>Alle sind eingezogen.</span>
        )}
      </div>
      {drag && (
        <div
          className={p.floating}
          style={{ left: drag.x, top: drag.y }}
          aria-hidden="true"
        >
          <Art emoji={task.animals[drag.id].emoji} size={56} />
        </div>
      )}
    </>
  )
}
