import { defineGame } from '../types'

export default defineGame({
  id: 'fischerfischer',
  title: 'Fischer, Fischer, wie tief ist das Wasser?',
  emoji: '🎣',
  category: 'draussen',
  minAge: 4,
  minutes: 15,
  items: [],
  tags: ['gruppe'],
  order: 370,
  steps: [
    'Der Fischer steht auf der einen Seite, alle Fische auf der anderen.',
    'Die Fische rufen: „Fischer, Fischer, wie tief ist das Wasser?“ Der Fischer antwortet: „Zehn Meter tief!“',
    '„Und wie kommen wir hinüber?“ – „Hüpfend!“ oder „Rückwärts!“ oder „Wie Frösche!“',
    'Alle laufen auf diese Art hinüber, der Fischer versucht, sie zu fangen. Gefangene werden Fischer.',
  ],
  learn: 'Rennen, Reaktion und verschiedene Bewegungsarten.',
})
