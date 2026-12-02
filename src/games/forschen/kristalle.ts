import { defineGame } from '../types'

export default defineGame({
  id: 'kristalle',
  title: 'Salz-Kristalle züchten',
  emoji: '💎',
  category: 'forschen',
  minAge: 5,
  minutes: 20,
  items: ['Salz', 'Gläser', 'Wasser', 'Schnur'],
  tags: ['allein'],
  order: 460,
  steps: [
    'Löst in warmem Wasser so viel Salz auf, bis sich nichts mehr auflöst.',
    'Hängt eine Schnur an einem Stift über dem Glas ins Salzwasser.',
    'Stellt das Glas an einen ruhigen Ort.',
    'Schaut jeden Tag nach: An der Schnur wachsen glitzernde Kristalle!',
  ],
  learn: 'Auflösen, Verdunsten und Kristallbildung beobachten.',
})
