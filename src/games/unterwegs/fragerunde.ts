import { defineGame } from '../types'

export default defineGame({
  id: 'fragerunde',
  title: 'Frage-Runde',
  emoji: '💬',
  category: 'unterwegs',
  minAge: 4,
  minutes: 15,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 310,
  steps: [
    'Abwechselnd stellt jeder eine Frage, die alle beantworten.',
    '„Was ist dein Lieblingstier und warum?“ „Wenn du zaubern könntest, was würdest du tun?“ „Was war heute lustig?“',
    'Hört gut zu – manchmal erfahrt ihr ganz Neues voneinander.',
    'Das Kind denkt sich die nächste Frage aus.',
  ],
  learn: 'Gespräche führen und einander kennenlernen.',
})
