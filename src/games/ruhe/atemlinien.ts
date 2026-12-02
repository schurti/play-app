import { defineGame } from '../types'

export default defineGame({
  id: 'atemlinien',
  title: 'Atem-Linien',
  emoji: '🌊',
  category: 'ruhe',
  minAge: 4,
  minutes: 5,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 550,
  steps: [
    'Das Kind legt den Stift links auf das Blatt.',
    'Beim Einatmen zeichnet es eine Linie schräg nach oben, beim Ausatmen schräg nach unten.',
    'So entstehen Berge und Täler. Werden sie mit der Zeit länger und gleichmässiger?',
    'Probiert auch Wellen oder Kreise im Atemrhythmus.',
  ],
  learn: 'Den eigenen Atem sichtbar machen und beruhigen.',
})
