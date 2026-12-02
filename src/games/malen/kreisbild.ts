import { defineGame } from '../types'

export default defineGame({
  id: 'kreisbild',
  title: 'Kreise wie Kandinsky',
  emoji: '⭕',
  category: 'malen',
  minAge: 4,
  minutes: 20,
  items: ['Papier', 'Farbe', 'Pinsel', 'Becher'],
  tags: ['allein', 'leise'],
  order: 350,
  steps: [
    'Zeigt ein Bild von Wassily Kandinskys „Farbstudie Quadrate mit konzentrischen Ringen“.',
    'Teilt ein Blatt in Felder. In jedes Feld malt das Kind Kreise ineinander – jeder Ring in einer neuen Farbe.',
    'Zum Vorzeichnen eignen sich Becher und Deckel.',
    'Hängt das Kunstwerk auf. Welche Farben passen gut nebeneinander?',
  ],
  learn: 'Farbkombinationen und ein berühmtes Kunstwerk kennenlernen.',
})
