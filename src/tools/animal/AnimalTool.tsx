import { useState } from 'react'
import { pickFresh } from '../../lib/session'
import NewButton from '../NewButton'
import t from '../tool.module.css'
import { ANIMALS } from './animals'
import Art from '../../components/Art'

const draw = () => pickFresh('animal', ANIMALS, (a) => a.name)

export default function AnimalTool() {
  const [a, setAnimal] = useState(draw)
  return (
    <>
      <div className={t.huge}>
        <Art emoji={a.emoji} size={96} />
      </div>
      <div className={t.big}>
        Bewegt euch wie {a.article} {a.name}!
      </div>
      <div className="meta">{a.move}</div>
      <NewButton label="Neues Tier" onNew={() => setAnimal(draw())} />
    </>
  )
}
