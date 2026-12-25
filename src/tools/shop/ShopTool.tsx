import { useState, type CSSProperties } from 'react'
import Art from '../../components/Art'
import { speak, tone } from '../../lib/audio'
import t from '../tool.module.css'
import type { ToolProps } from '../ToolProps'
import { agesFor } from '../play/ages'
import PlayShell from '../play/PlayShell'
import p from '../play/play.module.css'
import { useRound, type Round } from '../play/useRound'
import s from './shop.module.css'
import {
  COIN_NAMES,
  money,
  NOTE,
  shopKey,
  shopQuestion,
  shopSay,
  shopTask,
  type Coin,
  type Product,
  type ShopTask,
} from './tasks'

/** Durchmesser wie bei den echten Münzen (mm × 2) */
const SIZE: Record<Coin, number> = {
  5: 34,
  10: 38,
  20: 42,
  50: 36,
  100: 46,
  200: 54,
  500: 62,
}

/** Was auf der Münze steht */
const FACE: Record<Coin, string> = {
  5: '5',
  10: '10',
  20: '20',
  50: '½',
  100: '1',
  200: '2',
  500: '5',
}

/** Höchstens so viele Münzen auf dem Ladentisch */
const MAX_ON_COUNTER = 12

/** Chäsladen: Münzen erkennen, passend bezahlen, Rückgeld rechnen. */
export default function ShopTool({ game }: ToolProps) {
  const round = useRound({
    id: game.id,
    ages: agesFor(game.minAge),
    length: 6,
    make: shopTask,
    taskKey: shopKey,
  })
  const task = round.task
  return (
    <PlayShell game={game} round={round} say={shopSay(task)}>
      <p className={p.question}>{shopQuestion(task)}</p>
      <Board key={round.tick} round={round} task={task} />
    </PlayShell>
  )
}

interface BoardProps<K extends ShopTask['kind']> {
  round: Round<ShopTask>
  task: Extract<ShopTask, { kind: K }>
}

function Board({ round, task }: { round: Round<ShopTask>; task: ShopTask }) {
  switch (task.kind) {
    case 'sort':
      return <SortBoard round={round} task={task} />
    case 'pay':
      return <PayBoard round={round} task={task} />
    case 'change':
      return <ChangeBoard round={round} task={task} />
  }
}

export function CoinFace({
  value,
  scale = 1,
}: {
  value: Coin
  scale?: number
}) {
  return (
    <span
      className={`${s.coin} ${value === 5 ? s.gold : ''}`}
      style={{ '--d': `${SIZE[value] * scale}px` } as CSSProperties}
      aria-hidden="true"
    >
      {FACE[value]}
      {value >= 50 && <small>Fr.</small>}
    </span>
  )
}

function Note() {
  return (
    <span className={s.note} aria-hidden="true">
      10<small>Franken</small>
    </span>
  )
}

/** Ware mit Preisschild */
function Goods({ product, price }: { product: Product; price: number }) {
  return (
    <div className={s.goods}>
      <Art emoji={product.emoji} size={72} />
      <span className={s.tag}>{money(price)}</span>
    </div>
  )
}

function SortBoard({ round, task }: BoardProps<'sort'>) {
  const [found, setFound] = useState<readonly number[]>([])
  const [shaking, setShaking] = useState<number | null>(null)
  const need = task.pile.filter((c) => c.value === task.target)
  const next = need.find((c) => !found.includes(c.id))

  const take = (id: number, value: Coin) => {
    if (value === task.target) {
      const now = [...found, id]
      setFound(now)
      tone(700 + now.length * 60, 0.08)
      if (now.length === need.length) round.solve()
    } else {
      setShaking(id)
      const text = `Das ist ein ${COIN_NAMES[value]}.`
      speak(text)
      round.miss(text)
    }
  }

  return (
    <>
      <div className={s.target}>
        <CoinFace value={task.target} scale={1.3} />
      </div>
      <div className={s.pile}>
        {task.pile.map((c) => (
          <button
            key={c.id}
            className={[
              s.piece,
              found.includes(c.id) ? s.found : '',
              shaking === c.id ? s.shake : '',
              round.help > 0 && c === next ? s.hint : '',
            ].join(' ')}
            aria-label={COIN_NAMES[c.value]}
            disabled={found.includes(c.id) || round.phase !== 'play'}
            onAnimationEnd={() => setShaking(null)}
            onClick={() => take(c.id, c.value)}
          >
            <CoinFace value={c.value} />
          </button>
        ))}
      </div>
      <p className={p.sub}>
        {found.length} von {need.length} gefunden
      </p>
    </>
  )
}

function PayBoard({ round, task }: BoardProps<'pay'>) {
  // Münzen auf dem Ladentisch, in der Reihenfolge des Hinlegens
  const [counter, setCounter] = useState<readonly Coin[]>([])
  const sum = counter.reduce((a, c) => a + c, 0)
  const playing = round.phase === 'play'

  const pay = () => {
    if (sum === task.price) round.solve()
    else if (sum < task.price)
      round.miss('Das ist zu wenig. Leg noch Geld dazu!')
    else round.miss('Das ist zu viel. Nimm eine Münze zurück!')
  }

  return (
    <>
      <Goods product={task.product} price={task.price} />
      <div className={s.counter} aria-label="Ladentisch">
        {counter.length === 0 && (
          <span className={s.empty}>Leg hier das Geld hin</span>
        )}
        {counter.map((c, i) => (
          <button
            key={i}
            className={s.piece}
            aria-label={`${COIN_NAMES[c]} zurücknehmen`}
            disabled={!playing}
            onClick={() => {
              setCounter((cur) => cur.filter((_, j) => j !== i))
              tone(440, 0.06)
            }}
          >
            <CoinFace value={c} scale={0.85} />
          </button>
        ))}
        {round.help > 0 && <b className={s.sum}>{money(sum)}</b>}
      </div>
      <div className={s.wallet} aria-label="Portemonnaie">
        {task.wallet.map((c) => (
          <button
            key={c}
            className={s.piece}
            aria-label={`${COIN_NAMES[c]} hinlegen`}
            disabled={!playing || counter.length >= MAX_ON_COUNTER}
            onClick={() => {
              setCounter((cur) =>
                cur.length < MAX_ON_COUNTER ? [...cur, c] : cur,
              )
              tone(660, 0.06)
            }}
          >
            <CoinFace value={c} />
          </button>
        ))}
      </div>
      <div className={t.btns}>
        <button
          className={t.btn}
          disabled={!playing || sum === 0}
          onClick={pay}
        >
          ✅ Bezahlen
        </button>
      </div>
    </>
  )
}

function ChangeBoard({ round, task }: BoardProps<'change'>) {
  const [wrong, setWrong] = useState<readonly number[]>([])
  return (
    <>
      <div className={s.deal}>
        <Goods product={task.product} price={task.price} />
        <div className={s.paid}>
          <span className={p.sub}>Du bezahlst mit</span>
          {task.paid === NOTE ? <Note /> : <CoinFace value={500} />}
        </div>
      </div>
      {round.help > 0 && (
        <p className={p.sub}>
          Zähle von {money(task.price)} weiter bis {money(task.paid)}.
        </p>
      )}
      <div className={p.options}>
        {task.options.map((n) => (
          <button
            key={n}
            className={`${t.btn} ${t.alt} ${p.option} ${s.amount}`}
            disabled={wrong.includes(n) || round.phase !== 'play'}
            onClick={() => {
              if (n === task.answer) round.solve()
              else {
                setWrong([...wrong, n])
                round.miss()
              }
            }}
          >
            {money(n)}
          </button>
        ))}
      </div>
    </>
  )
}
