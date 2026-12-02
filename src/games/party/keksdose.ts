import { defineGame } from '../types'

export default defineGame({
  id: 'keksdose',
  title: 'Wer hat den Keks aus der Dose geklaut?',
  emoji: '🍪',
  category: 'party',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 310,
  steps: [
    'Alle sitzen im Kreis und patschen im Takt auf die Knie.',
    'Alle: „Wer hat den Keks aus der Dose geklaut?“ Eine Person: „Lena hat den Keks aus der Dose geklaut!“',
    'Lena: „Wer, ich?“ Alle: „Ja, du!“ Lena: „Niemals!“ Alle: „Wer dann?“ Lena: „Tim hat den Keks …“',
    'Wer aus dem Takt kommt, ist der nächste Keks-Dieb.',
  ],
  learn: 'Rhythmus, Namen merken und Reaktion.',
})
