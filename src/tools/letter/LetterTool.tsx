import { useState } from 'react'
import { pickFresh } from '../../lib/session'
import NewButton from '../NewButton'
import t from '../tool.module.css'
import { LETTERS } from './letters'

const draw = () => pickFresh('letter', LETTERS)

export default function LetterTool() {
  const [letter, setLetter] = useState(draw)
  return (
    <>
      <div className={t.big}>Finde etwas mit</div>
      <div className={t.huge} style={{ fontWeight: 800 }}>
        {letter}
      </div>
      <NewButton label="Neue Aufgabe" onNew={() => setLetter(draw())} />
    </>
  )
}
