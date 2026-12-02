import { defineGame } from '../types'

export default defineGame({
  id: 'erinnerungskiste',
  title: 'Erinnerungs-Kiste',
  emoji: '📦',
  category: 'gefuehle',
  minAge: 4,
  minutes: 30,
  items: ['Karton', 'Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 260,
  steps: [
    'Ein Mensch, ein Tier oder ein Ort fehlt – weil er weggezogen oder gestorben ist.',
    'Gestaltet zusammen eine Schachtel für diese Erinnerungen.',
    'Legt Fotos, Zeichnungen, kleine Gegenstände und aufgeschriebene Erinnerungen hinein.',
    'Öffnet die Kiste, wenn ihr euch erinnern möchtet, und erzählt euch Geschichten.',
  ],
  learn: 'Abschied, Trauer und schöne Erinnerungen zulassen.',
})
