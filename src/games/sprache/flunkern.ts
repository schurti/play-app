import { defineGame } from '../types'

export default defineGame({
  id: 'flunkern',
  title: 'Wahr oder geflunkert?',
  emoji: '😜',
  category: 'sprache',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 230,
  steps: [
    'Ihr erzählt einen Satz über euch: „Als Kind hatte ich einen Hasen.“ Oder: „Ich bin schon mal auf einem Elefanten geritten.“',
    'Die Kinder raten: Ist das wahr oder geflunkert?',
    'Auflösen und die echte Geschichte erzählen.',
    'Dann erzählen die Kinder – mal wahr, mal geflunkert.',
  ],
  learn: 'Zuhören, Erzählen und Wahrscheinlichkeiten abschätzen.',
})
