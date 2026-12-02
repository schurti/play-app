import { defineGame } from '../types'

export default defineGame({
  id: 'koenigbettler',
  title: 'König und Bettler',
  emoji: '🤴',
  category: 'karten',
  minAge: 6,
  minutes: 20,
  items: ['Spielkarten'],
  tags: ['gruppe'],
  order: 290,
  steps: [
    'Verteilt alle Karten. Wer beginnt, legt eine oder mehrere gleiche Karten, zum Beispiel zwei Fünfer.',
    'Der Nächste muss gleich viele, aber höhere Karten legen – oder passen.',
    'Passen alle, beginnt der Letzte eine neue Runde.',
    'Wer zuerst keine Karten mehr hat, ist König. Wer zuletzt übrig bleibt, ist Bettler und muss in der nächsten Runde seine beste Karte abgeben.',
  ],
  learn: 'Taktik, Vergleichen und gutes Verlieren.',
})
