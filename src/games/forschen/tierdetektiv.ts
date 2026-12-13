import { defineGame } from '../types'

export default defineGame({
  id: 'tierdetektiv',
  title: 'Tier-Detektiv',
  emoji: '🕵️',
  category: 'forschen',
  minAge: 4,
  minutes: 15,
  items: [],
  tags: ['gruppe', 'leise'],
  place: 'beides',
  order: 760,
  steps: [
    'Eine Person liest den ersten Hinweis vor (oder tippt auf «Vorlesen»). Die anderen raten, welches Tier gemeint ist.',
    'Weiss es noch niemand, gibt es den nächsten Hinweis. Die Hinweise werden immer einfacher.',
    'Wer das Tier errät, bekommt die angezeigten Sterne: früh geraten gibt mehr Punkte.',
    'Nach dem Auflösen alle Fakten nochmals anschauen und staunen. Dann ist die nächste Person Detektiv.',
  ],
  learn: 'Genau zuhören, kombinieren und Erstaunliches über Tiere erfahren.',
  variants:
    'Für Kleine «Bekannte Tiere» wählen, für Grosse und Erwachsene «Für Profis». Schwieriger: Wer falsch rät, muss eine Runde aussetzen.',
  tool: 'animalfacts',
})
