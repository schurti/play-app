import { defineGame } from '../types'

export default defineGame({
  id: 'seifenblasenbild',
  title: 'Seifenblasen-Bild',
  emoji: '🫧',
  category: 'malen',
  minAge: 4,
  minutes: 15,
  items: ['Becher', 'Spülmittel', 'Farbe', 'Strohhalme', 'Papier'],
  tags: ['allein'],
  order: 440,
  steps: [
    'Füllt einen Becher mit Wasser, etwas Spülmittel und viel Farbe.',
    'Das Kind bläst mit einem Strohhalm hinein, bis Schaum über den Rand quillt.',
    'Legt ein Blatt Papier sanft auf den Schaum.',
    'Die Bläschen hinterlassen ein feines Muster. Mit anderen Farben wiederholen!',
  ],
  learn: 'Atemkontrolle und zarte Muster entdecken.',
  adultNote: 'Üben, dass man nur hinausbläst und nie hineinsaugt.',
})
