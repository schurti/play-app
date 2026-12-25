import { useState } from 'react'
import { pickFresh } from '../../lib/session'
import NewButton from '../NewButton'
import t from '../tool.module.css'
import { COLORS } from './colors'

const draw = () => pickFresh('color', COLORS, ([name]) => name)

export default function ColorTool() {
  const [[name, hex], setColor] = useState(draw)
  return (
    <>
      <div className={t.sw} style={{ background: hex }} />
      <div className={t.big}>Finde etwas in {name}!</div>
      <NewButton label="Neue Aufgabe" onNew={() => setColor(draw())} />
    </>
  )
}
