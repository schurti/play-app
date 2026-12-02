import { defineGame } from '../types'

export default defineGame({
  id: 'marroni',
  title: 'Marroni rösten',
  emoji: '🌰',
  category: 'kochen',
  minAge: 5,
  minutes: 40,
  items: ['Teller'],
  tags: ['gruppe'],
  seasons: ['herbst', 'winter'],
  order: 330,
  steps: [
    'Ein Erwachsener schneidet die Marroni auf der runden Seite kreuzweise ein.',
    'Röstet sie im Ofen bei 200 Grad, bis die Schale aufplatzt.',
    'Lasst sie etwas abkühlen und wickelt sie in ein Tuch.',
    'Das Kind schält die warmen Marroni. Wer findet die grösste?',
  ],
  learn: 'Herbstliche Tradition und Fingerfertigkeit beim Schälen.',
  adultNote: 'Das Einschneiden ist nur für Erwachsene.',
})
