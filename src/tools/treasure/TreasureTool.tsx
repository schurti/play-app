import { useState } from 'react'
import { drawFresh } from '../../lib/session'
import t from '../tool.module.css'
import { TREASURE } from './riddles'

const draw = () => drawFresh('treasure', TREASURE, 5, (r) => r.hint)

export default function TreasureTool() {
  const [list, setList] = useState(draw)
  return (
    <>
      <div className={t.big} style={{ fontSize: 20 }}>
        🗺️ Eure 5 Hinweise
      </div>
      <ol className={t.riddles}>
        {list.map((r) => (
          <li key={r.hint}>
            {r.hint}
            <details>
              <summary>Lösung für Erwachsene</summary>
              {r.answer}
            </details>
          </li>
        ))}
      </ol>
      <div className={t.btns}>
        <button className={t.btn} onClick={() => setList(draw())}>
          🔄 Neue Hinweise
        </button>
      </div>
    </>
  )
}
