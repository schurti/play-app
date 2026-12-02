import { defineGame } from '../types'

export default defineGame({
  id: 'tetrapakportemonnaie',
  title: 'Tetrapak-Portemonnaie',
  emoji: '👜',
  category: 'basteln',
  minAge: 6,
  minutes: 30,
  items: ['Verpackungen', 'Klebeband'],
  tags: ['allein'],
  order: 700,
  steps: [
    'Spült einen leeren Milch- oder Saft-Tetrapak gut aus und schneidet oben und unten ab.',
    'Faltet ihn flach und schneidet eine Seite so zu, dass eine Klappe entsteht.',
    'Klebt die Seiten zu und macht einen Verschluss aus Klebeband oder einem Gummiband.',
    'Verziert das Portemonnaie – das Innere glänzt silbern!',
  ],
  learn: 'Aus Abfall etwas Nützliches basteln.',
})
