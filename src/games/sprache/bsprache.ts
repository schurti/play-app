import { defineGame } from '../types'

export default defineGame({
  id: 'bsprache',
  title: 'B-Sprache',
  emoji: '🤫',
  category: 'sprache',
  minAge: 6,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 240,
  steps: [
    'In der B-Sprache wird nach jedem Selbstlaut ein B und derselbe Selbstlaut eingefügt: Hallo wird „Haballoboo“.',
    'Übt zuerst mit Namen: Anna wird „Abannaba“.',
    'Sprecht kurze Sätze in B-Sprache. Wer versteht, was gemeint ist?',
    'Jetzt habt ihr eine Geheimsprache!',
  ],
  learn: 'Laute in Wörtern genau hören und umformen.',
  variants: 'Leichter: Nur ein Wort pro Satz in B-Sprache sagen.',
})
