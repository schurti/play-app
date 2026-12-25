import { useState } from 'react'
import Art from '../../components/Art'
import { tone } from '../../lib/audio'
import { pickFresh } from '../../lib/session'
import NewButton from '../NewButton'
import t from '../tool.module.css'
import { MONSTER_PARTS, MONSTER_SYLLABLES } from './parts'

type Monster = { name: string; parts: Record<string, string> }

const drawName = () =>
  pickFresh('monster:first', MONSTER_SYLLABLES.first) +
  pickFresh('monster:second', MONSTER_SYLLABLES.second)

const drawPart = (p: (typeof MONSTER_PARTS)[number]) =>
  pickFresh(`monster:${p.key}`, p.options)

const drawMonster = (): Monster => ({
  name: drawName(),
  parts: Object.fromEntries(MONSTER_PARTS.map((p) => [p.key, drawPart(p)])),
})

export default function MonsterTool() {
  const [m, setMonster] = useState(drawMonster)

  const reroll = (key: string) => {
    const part = MONSTER_PARTS.find((p) => p.key === key)
    if (!part) return
    tone(660, 0.06)
    const value = drawPart(part)
    setMonster((prev) => ({
      ...prev,
      parts: { ...prev.parts, [key]: value },
    }))
  }

  return (
    <>
      <Art emoji="👾" size={72} />
      <div className={t.big}>{m.name}</div>
      <div className="meta">
        Tippe auf eine Zeile, um nur diesen Teil neu zu würfeln.
      </div>
      <ul className={t.monster}>
        {MONSTER_PARTS.map((p) => (
          <li key={p.key}>
            <button
              onClick={() => reroll(p.key)}
              aria-label={`${p.label}: ${m.parts[p.key]} – neu würfeln`}
            >
              <small>{p.label}</small>
              <span>{m.parts[p.key]}</span>
              <span aria-hidden="true">🔄</span>
            </button>
          </li>
        ))}
      </ul>
      <NewButton
        label="Neues Monster"
        onNew={() => setMonster(drawMonster())}
      />
    </>
  )
}
