import { defineGame } from '../types'

export default defineGame({
  id: 'silbentrommel',
  title: 'Silben-Trommel',
  emoji: '🥁',
  category: 'sprache',
  minAge: 4,
  minutes: 5,
  items: [],
  tags: ['allein'],
  order: 510,
  steps: [
    'Wählt oben das Alter. Tippt auf das Bild, dann sagt die App das Wort.',
    'Sprecht das Wort langsam und trommelt für jede Silbe einmal: Ba–na–ne.',
    'Mit „Fertig“ prüft ihr. Der Tipp 💡 zeigt das Wort in Silben.',
    'Ab 6 Jahren vergleicht ihr: Welches Wort hat die meisten Silben?',
  ],
  learn: 'Wörter in Silben gliedern, eine wichtige Grundlage fürs Lesen.',
  variants:
    'Statt auf dem Bildschirm trommeln: bei jeder Silbe in die Hände klatschen.',
  adultNote:
    'Ein Spiel am Bildschirm: Sprecht die Wörter laut mit, dann klappt das Trommeln besser.',
  tool: 'syllable',
  realGame: 'silbenhuepfen',
})
