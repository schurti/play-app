import { useState, type CSSProperties } from 'react'
import { tone } from '../../lib/audio'
import t from '../tool.module.css'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useDrag } from '../play/useDrag'
import { useRound, type Round } from '../play/useRound'
import f from './figure.module.css'
import {
  figureKey,
  figureSay,
  figureTask,
  sameButTurned,
  sameShape,
  shapePath,
  turn,
  turnable,
  type FigureTask,
  type Shape,
} from './tasks'

const COLORS = [
  '#ff8a65',
  '#4fc3f7',
  '#ffd54f',
  '#81c784',
  '#ba68c8',
  '#f06292',
  '#4db6ac',
]

/** Formen-Legen: Formen in einen Umriss legen, bis ein Bild entsteht. */
export default function FigureTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 4,
    make: figureTask,
    taskKey: figureKey,
    // Falsch hinlegen gehört zum Ausprobieren
    rules: { up: 2, down: 3 },
  })
  return (
    <PlayShell game={game} round={round} say={figureSay(round.task)}>
      <p className={p.question}>Lege die Formen in den Umriss!</p>
      <p className={p.sub}>
        {round.task.turning
          ? `Es wird: ${round.task.figure.name}. Manche Formen musst du drehen.`
          : `Es wird: ${round.task.figure.name}.`}
      </p>
      <Board key={round.tick} round={round} task={round.task} />
    </PlayShell>
  )
}

/** Eine einzelne Form, oben links ausgerichtet */
function ShapeSvg({
  shape,
  unit,
  color,
}: {
  shape: Shape
  unit: number
  color: string
}) {
  return (
    <svg
      width={shape.w * unit}
      height={shape.h * unit}
      viewBox={`0 0 ${shape.w} ${shape.h}`}
      aria-hidden="true"
    >
      <path d={shapePath({ ...shape, x: 0, y: 0 })} fill={color} />
    </svg>
  )
}

function Board({
  round,
  task,
}: {
  round: Round<FigureTask>
  task: FigureTask
}) {
  const { figure } = task
  const [turns, setTurns] = useState(() => task.tray.map((x) => x.turns))
  // Platz → Teil, das dort liegt
  const [filled, setFilled] = useState<Record<number, number>>({})
  const [selected, setSelected] = useState<number | null>(null)
  const [shaking, setShaking] = useState<number | null>(null)
  const playing = round.phase === 'play'
  const lines = task.lines || round.help > 0
  // Raster so gross, dass das Bild in etwa 260 × 280 Pixel passt
  const unit = Math.min(260 / figure.w, 280 / figure.h)
  const trayUnit = unit * 0.75
  const used = Object.values(filled)

  /** Form eines Teils in der Ablage, so wie es gerade gedreht ist */
  const current = (i: number) =>
    turn(figure.pieces[task.tray[i].piece], turns[i])

  const place = (i: number, slot: number) => {
    setSelected(null)
    if (!playing || slot in filled || used.includes(i)) return
    const shape = current(i)
    const want = figure.pieces[slot]
    if (sameShape(shape, want)) {
      const now = { ...filled, [slot]: i }
      setFilled(now)
      tone(600 + Object.keys(now).length * 50, 0.08)
      if (Object.keys(now).length === figure.pieces.length) round.solve()
      return
    }
    setShaking(i)
    round.miss(
      task.turning && sameButTurned(shape, want)
        ? 'Fast! Dreh die Form zuerst.'
        : 'Diese Form passt hier nicht.',
    )
  }

  const { drag, bind, tapOk } = useDrag<number>(
    (i, target) => place(i, Number(target)),
    playing,
  )

  const rotate = (i: number) => {
    setTurns(turns.map((x, k) => (k === i ? x + 1 : x)))
    tone(700, 0.05)
  }

  // Tipp: wohin das gewählte Teil passt
  const fits =
    round.help > 0 && selected !== null
      ? figure.pieces
          .map((_, slot) => slot)
          .filter(
            (slot) =>
              !(slot in filled) &&
              (sameShape(current(selected), figure.pieces[slot]) ||
                sameButTurned(current(selected), figure.pieces[slot])),
          )
      : []
  // Drehen nur, wo Teile gedreht daliegen und es etwas ändert
  const canTurn =
    task.turning && selected !== null && turnable(current(selected))

  return (
    <>
      <svg
        className={`${f.board} ${lines ? f.lines : ''}`}
        width={figure.w * unit}
        height={figure.h * unit}
        viewBox={`-0.05 -0.05 ${figure.w + 0.1} ${figure.h + 0.1}`}
        role="group"
        aria-label={`Umriss: ${figure.name}`}
      >
        {figure.pieces.map((s, slot) => {
          const piece = filled[slot]
          return (
            <path
              key={slot}
              d={shapePath(s)}
              data-drop={slot}
              role="button"
              aria-label={`Platz ${slot + 1}`}
              className={[
                f.slot,
                piece !== undefined ? f.filled : '',
                selected !== null && piece === undefined ? f.ready : '',
                fits.includes(slot) ? f.fit : '',
              ].join(' ')}
              style={
                piece !== undefined
                  ? ({
                      '--fill': COLORS[task.tray[piece].piece % COLORS.length],
                    } as CSSProperties)
                  : undefined
              }
              onClick={() => selected !== null && place(selected, slot)}
            />
          )
        })}
      </svg>
      <div className={f.tray}>
        {task.tray.map((item, i) =>
          used.includes(i) ? null : (
            <button
              key={i}
              className={[
                f.piece,
                selected === i ? f.selected : '',
                drag?.id === i ? p.lifted : '',
                shaking === i ? f.shake : '',
              ].join(' ')}
              aria-label={`Form ${i + 1}`}
              aria-pressed={selected === i}
              disabled={!playing}
              {...bind(i)}
              onAnimationEnd={() => setShaking(null)}
              onClick={(e) => {
                if (!tapOk(e)) return
                setSelected(selected === i ? null : i)
                tone(520, 0.05)
              }}
            >
              <ShapeSvg
                shape={current(i)}
                unit={trayUnit}
                color={COLORS[item.piece % COLORS.length]}
              />
            </button>
          ),
        )}
      </div>
      {canTurn && (
        <div className={t.btns}>
          <button
            className={`${t.btn} ${t.alt}`}
            disabled={!playing}
            onClick={() => rotate(selected!)}
          >
            ↻ Drehen
          </button>
        </div>
      )}
      {drag && (
        <div
          className={p.floating}
          style={{ left: drag.x, top: drag.y }}
          aria-hidden="true"
        >
          <ShapeSvg
            shape={current(drag.id)}
            unit={unit}
            color={COLORS[task.tray[drag.id].piece % COLORS.length]}
          />
        </div>
      )}
    </>
  )
}
