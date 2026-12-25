import { useState } from 'react'
import Art from '../../components/Art'
import { tone } from '../../lib/audio'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import s from './sudoku.module.css'
import {
  candidates,
  sees,
  sudokuKey,
  sudokuSay,
  sudokuTask,
  type SudokuTask,
} from './tasks'

/** Mini-Sudoku: jedes Bild in jeder Reihe und Spalte (und jedem Block) einmal. */
export default function SudokuTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 4,
    make: sudokuTask,
    taskKey: sudokuKey,
    // Ein Rätsel dauert länger; ein Fehlgriff gehört zum Ausprobieren dazu
    rules: { up: 2, down: 3 },
  })
  return (
    <PlayShell game={game} round={round} say={sudokuSay(round.task)}>
      <p className={p.question}>Was gehört in die leeren Felder?</p>
      <p className={p.sub}>
        {round.task.symbols[0] === '1' ? 'Jede Zahl' : 'Jedes Bild'} einmal pro{' '}
        {round.task.size === 4
          ? 'Reihe, Spalte und Viererblock.'
          : 'Reihe und Spalte.'}
      </p>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

function Symbol({ value, size }: { value: string; size: number }) {
  return /^\d$/.test(value) ? (
    <span className={s.number}>{value}</span>
  ) : (
    <Art emoji={value} size={size} />
  )
}

/** Wo der gleiche Wert schon steht: Reihe, Spalte oder Block */
function conflictText(
  grid: readonly number[],
  cell: number,
  value: number,
  task: SudokuTask,
): { text: string; at: number } | null {
  const { size } = task
  const at = grid.findIndex((v, i) => v === value && sees(cell, i, size))
  if (at < 0) return null
  const where =
    Math.floor(at / size) === Math.floor(cell / size)
      ? 'In dieser Reihe'
      : at % size === cell % size
        ? 'In dieser Spalte'
        : 'In diesem Block'
  return { text: `${where} gibt es das schon.`, at }
}

function Board({
  round,
  task,
}: {
  round: Round<SudokuTask>
  task: SudokuTask
}) {
  const { size, symbols, solution, holes } = task
  const [filled, setFilled] = useState<readonly number[]>([])
  const [selected, setSelected] = useState<number | null>(holes[0] ?? null)
  const [flash, setFlash] = useState<number | null>(null)
  const playing = round.phase === 'play'
  // Aktueller Stand: -1 = noch leer
  const grid = solution.map((v, i) =>
    holes.includes(i) && !filled.includes(i) ? -1 : v,
  )
  const allowed =
    round.help > 0 && selected !== null
      ? candidates(grid, selected, size)
      : null
  const cellPx = size === 4 ? 48 : 60

  const choose = (value: number) => {
    if (selected === null || !playing) return
    if (solution[selected] === value) {
      const now = [...filled, selected]
      setFilled(now)
      tone(620 + now.length * 50, 0.08)
      if (now.length === holes.length) {
        setSelected(null)
        round.solve()
        return
      }
      // Weiter zum nächsten leeren Feld
      const open = holes.filter((h) => !now.includes(h))
      setSelected(open.find((h) => h > selected) ?? open[0])
    } else {
      const conflict = conflictText(grid, selected, value, task)
      setFlash(conflict?.at ?? null)
      round.miss(
        conflict?.text ??
          'Das passt hier nicht. Schau, was in der Reihe und der Spalte noch fehlt.',
      )
    }
  }

  return (
    <>
      <div
        className={`${s.grid} ${size === 4 ? s.blocks : ''}`}
        style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
      >
        {grid.map((v, i) => {
          const r = Math.floor(i / size)
          const c = i % size
          const hole = holes.includes(i)
          return (
            <button
              key={i}
              className={[
                s.cell,
                hole ? s.hole : s.given,
                filled.includes(i) ? s.filled : '',
                selected === i ? s.selected : '',
                flash === i ? s.flash : '',
                size === 4 && c >= 2 ? s.shiftX : '',
                size === 4 && r >= 2 ? s.shiftY : '',
              ].join(' ')}
              aria-label={`Reihe ${r + 1}, Spalte ${c + 1}${v >= 0 ? `: ${symbols[v]}` : ', leer'}`}
              aria-pressed={selected === i}
              disabled={!playing || !hole || filled.includes(i)}
              onAnimationEnd={() => setFlash(null)}
              onClick={() => setSelected(i)}
            >
              {v >= 0 && <Symbol value={symbols[v]} size={cellPx} />}
            </button>
          )
        })}
      </div>
      <div className={s.palette}>
        {symbols.map((sym, v) => (
          <button
            key={sym}
            className={s.pick}
            aria-label={`${sym} einsetzen`}
            disabled={
              !playing ||
              selected === null ||
              (allowed !== null && !allowed.includes(v))
            }
            onClick={() => choose(v)}
          >
            <Symbol value={sym} size={44} />
          </button>
        ))}
      </div>
    </>
  )
}
