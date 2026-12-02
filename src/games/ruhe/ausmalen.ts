import { defineGame } from '../types'

export default defineGame({
  id: 'ausmalen',
  title: 'Ausmal-Zeit',
  emoji: '🖍️',
  category: 'ruhe',
  minAge: 3,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 540,
  steps: [
    'Druckt ein Ausmalbild aus oder zeichnet grosse Formen vor.',
    'Legt ruhige Musik auf.',
    'Das Kind malt langsam und ohne Eile aus.',
    'Malt selbst mit – nebeneinander, ohne viel zu reden.',
  ],
  learn: 'Ruhige Konzentration und Feinmotorik.',
})
