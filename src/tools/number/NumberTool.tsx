import { useState } from 'react'
import { pickFresh } from '../../lib/session'
import NewButton from '../NewButton'
import t from '../tool.module.css'
import { PROPS } from './props'

const COUNTS = [1, 2, 3, 4, 5, 6, 7, 8]

const draw = () => ({
  count: pickFresh('number:count', COUNTS),
  prop: pickFresh('number:prop', PROPS),
})

export default function NumberTool() {
  const [{ count, prop }, setTask] = useState(draw)
  return (
    <>
      <div className={t.big}>
        Finde <span style={{ fontSize: 46 }}>{count}</span> Dinge, die {prop}{' '}
        sind!
      </div>
      <NewButton label="Neue Aufgabe" onNew={() => setTask(draw())} />
    </>
  )
}
